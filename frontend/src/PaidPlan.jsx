import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, Sparkles, Calculator, Download, 
  Edit3, Palette, X, Type, Phone, MapPin, Check 
} from 'lucide-react';
import { PRO_DATA } from './businessData';

const PaidPlan = () => {
  const { skillName } = useParams();
  const [userBudget, setUserBudget] = useState(5000);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  
  // Poster State
  const [posterText, setPosterText] = useState({
    title: "",
    phone: "98765 43210",
    location: "Your City, India",
    color: "#000000"
  });

  const skillInfo = PRO_DATA[skillName] || PRO_DATA["home-cooking"];
  const formattedName = skillName ? skillName.replace("-", " ") : "Skill";

  useEffect(() => {
    setPosterText(prev => ({ ...prev, title: `${formattedName} Service` }));
    window.scrollTo(0, 0);
  }, [formattedName]);

  const budgetItems = [
    { label: "Inventory", key: "inventory", icon: "📦" },
    { label: "Marketing", key: "marketing", icon: "📢" },
    { label: "Branding", key: "branding", icon: "🏷️" },
    { label: "Buffer", key: "buffer", icon: "🛡️" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-20 font-sans">
      {/* Header */}
      <nav className="bg-white border-b border-slate-200 p-6 sticky top-0 z-40 flex justify-between items-center shadow-sm">
        <Link to={`/startup/${skillName}`} className="flex items-center gap-2 font-bold text-slate-600 hover:text-slate-900 transition-colors">
          <ArrowLeft size={20} /> Back to Dashboard
        </Link>
        <div className="flex items-center gap-2 bg-purple-50 px-4 py-2 rounded-full border border-purple-100">
          <Sparkles className="text-purple-600" size={18} />
          <span className="font-black text-purple-900 uppercase text-xs tracking-widest">Pro Member Access</span>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-10 space-y-12">
        
        {/* 1. Dynamic Budget Tool */}
        <section className="bg-white rounded-[3rem] p-10 shadow-xl shadow-slate-200/50 border border-white">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
              <h2 className="text-4xl font-black text-slate-900 flex items-center gap-3">
                <Calculator className="text-blue-600" /> AI Budget Architect
              </h2>
              <p className="text-slate-500 font-bold mt-1">Personalized spending plan for {formattedName}</p>
            </div>
            <div className="bg-slate-100 p-2 rounded-3xl flex items-center border-2 border-slate-200">
              <span className="pl-4 font-black text-slate-400 italic">CAPITAL: ₹</span>
              <input 
                type="number" 
                value={userBudget}
                onChange={(e) => setUserBudget(e.target.value)}
                className="bg-transparent border-none outline-none text-3xl font-black w-40 text-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {budgetItems.map((item) => (
              <div key={item.key} className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 relative group overflow-hidden transition-all hover:bg-white hover:shadow-lg">
                <span className="text-4xl block mb-4 transition-transform group-hover:scale-125">{item.icon}</span>
                <p className="text-slate-400 font-black text-[10px] uppercase tracking-widest mb-1">{item.label}</p>
                <p className="text-3xl font-black text-slate-900 tracking-tighter">
                  ₹{(userBudget * skillInfo.distribution[item.key]).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Poster Section */}
        <section className="space-y-8">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-4xl font-black text-slate-900 flex items-center gap-3">
                <Palette className="text-purple-600" /> AI Poster Studio
              </h2>
              <p className="text-slate-500 font-bold">Launch your business with professional marketing posters.</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Generate Card */}
            <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden flex flex-col justify-between">
              <div className="relative z-10">
                <Sparkles size={40} className="text-purple-400 mb-6" />
                <h3 className="text-2xl font-black leading-tight">Create Custom <br/>Ad with AI</h3>
                <p className="text-slate-400 font-medium mt-4 text-sm leading-relaxed">AI will use these keywords: <br/>
                  <span className="text-purple-300 italic">"{skillInfo.suggestions}"</span>
                </p>
              </div>
              <button className="mt-10 bg-purple-600 hover:bg-purple-500 py-5 rounded-2xl font-black text-xl shadow-xl transition-all active:scale-95">
                Generate Design
              </button>
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/20 blur-[60px] rounded-full" />
            </div>

            {/* Template Preview (Repeats for all) */}
            {[1, 2].map((i) => (
              <div key={i} className="bg-white rounded-[3rem] p-6 shadow-lg border border-slate-100 group relative">
                <div 
                  className="aspect-[4/5] rounded-[2rem] bg-slate-200 mb-6 overflow-hidden flex flex-col items-center justify-center p-8 text-center relative"
                  style={{ backgroundColor: skillInfo.colors[i-1] + '20' }}
                >
                  <div className="border-4 border-dashed border-slate-300 w-full h-full rounded-xl flex items-center justify-center">
                    <p className="text-slate-400 font-black uppercase tracking-tighter opacity-50">Template {i}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsEditorOpen(true)}
                  className="w-full bg-slate-100 hover:bg-slate-900 hover:text-white py-4 rounded-2xl font-black transition-all flex items-center justify-center gap-2"
                >
                  <Edit3 size={18} /> Edit This Template
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* --- LIVE POSTER EDITOR MODAL --- */}
      {isEditorOpen && (
        <div className="fixed inset-0 z-[100] bg-slate-900/90 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-5xl rounded-[3.5rem] overflow-hidden flex flex-col md:flex-row shadow-2xl h-[90vh]">
            
            {/* Live Preview Area */}
            <div className="md:w-1/2 bg-slate-200 p-8 flex items-center justify-center relative overflow-hidden">
               {/* THE LIVE POSTER */}
               <div 
                className="w-full aspect-[4/5] bg-white shadow-2xl rounded-xl p-10 flex flex-col justify-between transition-all"
                style={{ borderTop: `20px solid ${posterText.color}` }}
               >
                  <h4 className="text-4xl font-black leading-tight uppercase tracking-tighter" style={{ color: posterText.color }}>
                    {posterText.title}
                  </h4>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 font-black text-lg">
                      <Phone size={24} fill={posterText.color} stroke="none" /> {posterText.phone}
                    </div>
                    <div className="flex items-center gap-3 font-black text-lg">
                      <MapPin size={24} fill={posterText.color} stroke="none" /> {posterText.location}
                    </div>
                  </div>
                  <div className="pt-6 border-t border-slate-100 text-[10px] font-black tracking-widest text-slate-400">
                    POWERED BY STARTUP AI • 2026
                  </div>
               </div>
            </div>

            {/* Controls Area */}
            <div className="md:w-1/2 p-10 overflow-y-auto">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-black">Live Customizer</h3>
                <button onClick={() => setIsEditorOpen(false)} className="p-2 bg-slate-100 rounded-full hover:bg-slate-200">
                  <X />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="text-xs font-black uppercase text-slate-400 flex items-center gap-2 mb-2"><Type size={14}/> Business Name</label>
                  <input 
                    type="text" 
                    value={posterText.title}
                    onChange={(e) => setPosterText({...posterText, title: e.target.value})}
                    className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-bold focus:border-purple-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-black uppercase text-slate-400 mb-2 block"><Phone size={14}/> Phone</label>
                    <input 
                      type="text" 
                      value={posterText.phone}
                      onChange={(e) => setPosterText({...posterText, phone: e.target.value})}
                      className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-black uppercase text-slate-400 mb-2 block"><Palette size={14}/> Theme Color</label>
                    <div className="flex gap-2">
                      {skillInfo.colors.map(c => (
                        <button 
                          key={c} 
                          onClick={() => setPosterText({...posterText, color: c})}
                          className={`w-10 h-10 rounded-full border-2 ${posterText.color === c ? 'border-black scale-110' : 'border-transparent'}`}
                          style={{ backgroundColor: c }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-black uppercase text-slate-400 mb-2 block"><MapPin size={14}/> Address / Location</label>
                  <input 
                    type="text" 
                    value={posterText.location}
                    onChange={(e) => setPosterText({...posterText, location: e.target.value})}
                    className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl font-bold"
                  />
                </div>

                <button 
                  onClick={() => { alert("Poster Saved & Downloaded!"); setIsEditorOpen(false); }}
                  className="w-full bg-slate-900 text-white font-black py-5 rounded-3xl text-xl mt-8 flex items-center justify-center gap-3 hover:bg-black transition-all shadow-xl"
                >
                  <Download /> Download Poster
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default PaidPlan;