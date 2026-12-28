import React, { useState, useEffect } from 'react';
import { authFetch } from './api';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, CreditCard, ShieldCheck, CheckCircle2, Loader2, ArrowRight, Smartphone, QrCode } from 'lucide-react';

const ProPayment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // 1. STATE MANAGEMENT
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');

  // 2. DATA PERSISTENCE (Handles Page Refresh)
  // Check location state first, otherwise fall back to sessionStorage
  const [course, setCourse] = useState(() => {
    if (location.state?.course) {
      return location.state.course;
    }
    const saved = sessionStorage.getItem('pendingCourse');
    return saved ? JSON.parse(saved) : { title: "Pro Mastery Course", price: "₹299.00", id: null };
  });

  useEffect(() => {
    // If we arrived with new state, update the session storage
    if (location.state?.course) {
      sessionStorage.setItem('pendingCourse', JSON.stringify(location.state.course));
      setCourse(location.state.course);
    }
  }, [location.state]);

  // 3. SECURITY CHECK
  useEffect(() => {
    const userEmail = localStorage.getItem('userEmail');
    if (userEmail === 'courseadder@gmail.com') {
      alert("System Message: Course Adders have administrative bypass for all payments.");
      navigate('/learn');
    }
  }, [navigate]);

  const displayPrice = course.price ? course.price.replace('$', '₹') : "₹299.00";

  // 4. PAYMENT & ENROLLMENT LOGIC
  const handlePayment = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate Payment Gateway Delay
    setTimeout(async () => {
      try {
        const userEmail = localStorage.getItem('userEmail');
        
        // TRIGGER BACKEND ENROLLMENT ONLY AFTER PAYMENT SUCCESS
        const response = await authFetch(`http://localhost:5000/api/enroll`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            userEmail: userEmail, 
            courseId: course.id 
          })
        });

        if (response.ok) {
          setIsProcessing(false);
          setShowSuccess(true);
          sessionStorage.removeItem('pendingCourse'); // Cleanup storage on success
        } else {
          throw new Error("Enrollment failed");
        }
      } catch (err) {
        console.error("Payment enrollment failed", err);
        alert("Payment processed, but enrollment failed. Please contact support.");
        setIsProcessing(false);
      }
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 font-sans relative">
      
      {/* SUCCESS MODAL */}
      {showSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/90 backdrop-blur-md">
          <div className="bg-white w-full max-w-md rounded-[40px] p-10 text-center shadow-2xl animate-in zoom-in duration-300">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={40} className="text-green-600 animate-pulse" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 mb-2">Success!</h2>
            <p className="text-slate-500 mb-8 font-medium leading-relaxed">
              Your payment for <span className="font-bold text-slate-800">{course.title}</span> was successful.
            </p>
            <button 
              onClick={() => navigate('/player', { state: { course } })}
              className="w-full py-4 bg-green-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-green-700 transition-all shadow-lg"
            >
              Enter Course <ArrowRight size={20}/>
            </button>
          </div>
        </div>
      )}

      <div className="w-full max-w-md">
        <button onClick={() => navigate('/learn')} className="flex items-center gap-2 text-slate-500 hover:text-slate-900 mb-6 font-bold group">
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform"/> Back
        </button>

        <div className="bg-white rounded-[40px] shadow-2xl border border-slate-100 overflow-hidden">
          <div className="p-8 md:p-10">
            <h2 className="text-2xl font-black text-slate-900 mb-6">Checkout</h2>

            {/* TABS */}
            <div className="flex p-1 bg-slate-100 rounded-2xl mb-8">
              <button 
                onClick={() => setPaymentMethod('card')} 
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all ${paymentMethod === 'card' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500'}`}
              >
                <CreditCard size={18} /> Card
              </button>
              <button 
                onClick={() => setPaymentMethod('upi')} 
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all ${paymentMethod === 'upi' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500'}`}
              >
                <Smartphone size={18} /> UPI
              </button>
            </div>

            <form onSubmit={handlePayment} className="space-y-5">
              {paymentMethod === 'card' ? (
                <div className="space-y-4 animate-in fade-in duration-500">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Cardholder Name</label>
                    <input required type="text" placeholder="John Doe" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Card Number</label>
                    <div className="relative">
                      <input required type="text" placeholder="0000 0000 0000 0000" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 outline-none" />
                      <CreditCard className="absolute right-4 top-3 text-slate-300" size={20} />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input required type="text" placeholder="MM/YY" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 outline-none" />
                    <input required type="password" placeholder="CVC" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 outline-none" />
                  </div>
                </div>
              ) : (
                <div className="space-y-6 animate-in fade-in duration-500">
                  <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50">
                    <QrCode size={120} className="text-slate-800 mb-2" />
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Scan with any UPI App</p>
                  </div>
                  <input required type="text" placeholder="username@okaxis" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
              )}

              <div className="pt-6 border-t border-slate-50">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-slate-500 font-medium">Payable:</span>
                  <span className="text-2xl font-black text-slate-900">{displayPrice}</span>
                </div>
                <button 
                  type="submit" 
                  disabled={isProcessing} 
                  className={`w-full py-5 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-3 ${isProcessing ? 'bg-slate-100 text-slate-400' : 'bg-slate-900 text-white shadow-xl hover:bg-black'}`}
                >
                  {isProcessing ? <><Loader2 className="animate-spin" size={20} /> Processing...</> : `Pay Now`}
                </button>
              </div>
            </form>

            <p className="flex items-center justify-center gap-2 text-[10px] text-slate-400 mt-6 uppercase font-bold tracking-widest">
              <ShieldCheck size={14} className="text-green-500" /> Secure Payment Gateway
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProPayment;