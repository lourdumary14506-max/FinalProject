import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageCircle, ArrowLeft, Star, Send, Smile, Info } from 'lucide-react';

const Support = () => {
  const navigate = useNavigate();
  
  // Feedback State matches your Backend Model
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [type, setType] = useState('Suggestion'); // Matches ENUM: Suggestion, Bug Report, Compliment, Other
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Retrieve the email exactly how it's stored in your Login/Navbar
    const userEmail = localStorage.getItem('userEmail') || 'Guest';
    
    try {
      const response = await fetch('http://localhost:5000/api/feedback', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json' 
        },
        body: JSON.stringify({ 
          email: userEmail, // Mapped to user_email in backend
          rating: rating,
          comment: comment,
          type: type 
        })
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitted(true);
      } else {
        alert(data.error || "Submission failed");
      }
    } catch (err) {
      console.error("Connection Error:", err);
      alert("Could not connect to server. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-20">
      {/* Header Section */}
      <div className="bg-slate-900 text-white pt-16 pb-32 px-6">
        <div className="max-w-6xl mx-auto text-center md:text-left">
          <button 
            onClick={() => navigate(-1)} 
            className="mb-8 flex items-center gap-2 text-slate-400 hover:text-white transition font-bold mx-auto md:mx-0"
          >
            <ArrowLeft size={20} /> Back
          </button>
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter mb-4">
            Support & <span className="text-blue-500">Feedback</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl">
            Have a question or want to report a bug? We're here to help you build your startup.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 -mt-20">
        <div className="grid lg:grid-cols-5 gap-8">
          
          {/* LEFT: Contact Information */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100">
              <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
                <Info className="text-blue-600" /> Contact Info
              </h2>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-black text-gray-400 uppercase tracking-widest">Email</p>
                    <a href="mailto:support@skilllaunch.com" className="text-lg font-bold hover:text-blue-600 transition">
                      support@skilllaunch.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center shrink-0">
                    <MessageCircle size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-black text-gray-400 uppercase tracking-widest">WhatsApp</p>
                    <a href="https://wa.me/919876543210" className="text-lg font-bold hover:text-green-600 transition">
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-black text-gray-400 uppercase tracking-widest">Headquarters</p>
                    <p className="text-lg font-bold text-gray-700">
                      SkillLaunch Hub, T-Nagar<br/>Chennai, TN 600017
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Feedback Form */}
          <div className="lg:col-span-3">
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100 min-h-full">
              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center py-20">
                  <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                    <Smile size={60} />
                  </div>
                  <h2 className="text-4xl font-black mb-4">Success!</h2>
                  <p className="text-xl text-gray-500 max-w-sm mx-auto">
                    Your feedback has been saved to our database. Thanks for helping us improve!
                  </p>
                  <button onClick={() => setSubmitted(false)} className="mt-8 text-blue-600 font-black hover:underline">
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-3xl font-black mb-2 text-slate-900">Send us Feedback</h2>
                  <p className="text-gray-500 mb-8 font-medium">Help us craft a better learning experience for all.</p>

                  <form onSubmit={handleFeedbackSubmit} className="space-y-6">
                    {/* Rating Stars */}
                    <div className="bg-gray-50 p-6 rounded-3xl flex flex-col items-center gap-4">
                      <p className="font-black text-gray-400 uppercase text-xs tracking-widest">Rate your experience</p>
                      <div className="flex gap-3">
                        {[1, 2, 3, 4, 5].map((num) => (
                          <button 
                            key={num} 
                            type="button" 
                            onClick={() => setRating(num)}
                            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                              rating >= num ? 'bg-yellow-400 text-white shadow-lg' : 'bg-white text-gray-300'
                            }`}
                          >
                            <Star fill={rating >= num ? "white" : "none"} size={24} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-black text-gray-400 uppercase mb-2 ml-2">Category</label>
                        <select 
                          value={type} 
                          onChange={(e) => setType(e.target.value)}
                          className="w-full p-4 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-blue-500 outline-none font-bold"
                        >
                          <option value="Suggestion">Suggestion</option>
                          <option value="Bug Report">Bug Report</option>
                          <option value="Compliment">Compliment</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-black text-gray-400 uppercase mb-2 ml-2">User Email</label>
                        <div className="p-4 bg-gray-100 rounded-2xl text-gray-500 font-bold truncate">
                          {localStorage.getItem('userEmail') || 'Guest User'}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-black text-gray-400 uppercase mb-2 ml-2">Message</label>
                      <textarea 
                        required 
                        rows="5" 
                        value={comment} 
                        onChange={(e) => setComment(e.target.value)}
                        className="w-full p-5 bg-gray-50 rounded-3xl border-2 border-transparent focus:border-blue-500 outline-none transition-all font-medium"
                        placeholder="Tell us what's on your mind..."
                      ></textarea>
                    </div>

                    <button 
                      type="submit" 
                      disabled={loading}
                      className="w-full py-5 bg-slate-900 text-white rounded-[1.5rem] font-black text-xl hover:bg-blue-600 shadow-xl transition-all active:scale-95 flex items-center justify-center gap-3 disabled:bg-gray-400"
                    >
                      {loading ? "Saving..." : <><Send size={24} /> Submit Feedback</>}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;