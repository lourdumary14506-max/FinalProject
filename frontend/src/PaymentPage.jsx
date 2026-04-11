import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle, ShieldCheck, Zap, ArrowRight, ArrowLeft } from 'lucide-react';

const PaymentPage = () => {
  const { skillName } = useParams();
  const navigate = useNavigate();

  // Function to simulate payment and redirect
  const handlePayment = () => {
    // In a real app, this would integrate with Razorpay, Stripe, or PayU
    const isSuccess = window.confirm("Proceed with demo payment of ₹499?");
    
    if (isSuccess) {
      alert("Payment Successful! Unlocking your Premium Pro Tools...");
      // Navigates to the Skills Hub page after successful payment
      navigate(`/skills-paid/${skillName}`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 font-sans">
      
      {/* Back Button */}
      <button 
        onClick={() => navigate(-1)}
        className="mb-8 flex items-center gap-2 text-slate-500 font-bold hover:text-black transition-colors"
      >
        <ArrowLeft size={20} /> Cancel and Go Back
      </button>

      <div className="max-w-4xl w-full bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-slate-100">
        
        {/* Left Side: Benefits Panel */}
        <div className="md:w-1/2 bg-slate-900 p-10 text-white flex flex-col justify-center">
          <span className="bg-green-500 text-black text-[10px] font-black px-3 py-1 rounded-full uppercase w-fit">
            Premium Access
          </span>
          <h1 className="text-4xl font-black mt-4 mb-8 leading-tight">
            Unlock Your <br/> <span className="text-green-400">Pro AI Tools</span>
          </h1>
          
          <ul className="space-y-5">
            {[
              "AI Poster Studio (Edit & Download)",
              "AI Custom Budget Architect",
              "Suppliers & Wholesale Contacts",
              "Profit Projection Calculator",
              "Premium Marketing Strategy"
            ].map((item, i) => (
              <li key={i} className="flex gap-3 items-start font-bold text-slate-300">
                <CheckCircle className="text-green-400 flex-shrink-0" size={22} />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Right Side: Checkout Panel */}
        <div className="md:w-1/2 p-10 md:p-16 flex flex-col justify-center bg-white">
          <div className="text-center mb-10">
            <h2 className="text-slate-400 font-black uppercase tracking-widest text-xs mb-2">
              One-time Investment
            </h2>
            <div className="flex items-center justify-center gap-3">
              <span className="text-6xl font-black text-slate-900 tracking-tighter">₹499</span>
              <span className="text-slate-300 line-through font-bold text-xl">₹1,999</span>
            </div>
            <p className="text-green-600 font-black text-sm mt-2 uppercase">75% OFF - LIMITED TIME</p>
          </div>

          <button 
            onClick={handlePayment}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-black py-6 rounded-[1.5rem] text-xl shadow-2xl shadow-green-200 transition-all flex items-center justify-center gap-3 group active:scale-95"
          >
            Pay Now & Unlock
            <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </button>

          {/* Security & Trust Badges */}
          <div className="mt-10 flex items-center justify-center gap-8 text-slate-400 border-t border-slate-100 pt-8">
            <div className="flex flex-col items-center gap-2">
              <ShieldCheck size={28} className="text-slate-300" />
              <span className="text-[10px] font-black uppercase tracking-tighter">Secure SSL</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Zap size={28} className="text-slate-300" />
              <span className="text-[10px] font-black uppercase tracking-tighter">Instant Access</span>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-8 text-slate-400 text-xs font-bold uppercase tracking-widest">
        Payments secured via StartupIndia Gateway
      </p>
    </div>
  );
};

export default PaymentPage;