import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Calculator, 
  TrendingUp, 
  CheckCircle2, 
  ArrowLeft, 
  Target, 
  Wallet,
  Zap,
  PieChart,
  ShieldCheck,
  ArrowUpRight
} from 'lucide-react';

const Budgetplan = () => {
  const { skillName } = useParams();
  const navigate = useNavigate();
  
  const [capital, setCapital] = useState(15000);
  const displaySkill = skillName ? skillName.replace(/-/g, " ") : "Startup";

  const getAIAdvice = (amt) => {
    const value = Number(amt);
    if (value < 5000) return "Lean Startup Mode: Focus 80% on raw materials, use free WhatsApp marketing only.";
    if (value < 20000) return "Growth Mode: Invest in professional packaging and small Meta ads.";
    return "Expansion Mode: Rent a dedicated space and invest in bulk inventory for higher margins.";
  };

  const categories = [
    { name: "Equipment & Tools", weight: 0.35, icon: "🛠️", color: "bg-orange-100 text-orange-600 border-orange-200" },
    { name: "Initial Raw Materials", weight: 0.30, icon: "🧪", color: "bg-green-100 text-green-600 border-green-200" },
    { name: "Branding & Packaging", weight: 0.15, icon: "📦", color: "bg-purple-100 text-purple-600 border-purple-200" },
    { name: "Digital Marketing", weight: 0.10, icon: "📱", color: "bg-blue-100 text-blue-600 border-blue-200" },
    { name: "Emergency Buffer", weight: 0.10, icon: "🛡️", color: "bg-slate-100 text-slate-600 border-slate-200" },
  ];

  const projectedMonthlyProfit = useMemo(() => {
    return Math.floor(Number(capital) * 0.45);
  }, [capital]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div className="space-y-1">
            <button 
              onClick={() => navigate(-1)}
              className="group mb-2 flex items-center gap-2 text-slate-400 font-bold hover:text-blue-600 transition-all text-sm uppercase tracking-widest"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Workspace
            </button>
            <h1 className="text-4xl font-black tracking-tight text-slate-900">
              Financial <span className="text-blue-600">Architect</span>
            </h1>
            <p className="text-slate-500 font-medium flex items-center gap-2">
              <Zap size={16} className="text-amber-500 fill-amber-500" /> 
              Smart budget allocation for <span className="text-slate-900 font-bold underline decoration-blue-500/30">{displaySkill}</span>
            </p>
          </div>

          {/* Capital Input Card */}
          <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-200 w-full md:w-80">
            <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">
              Total Investment Capital
            </label>
            <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-100 focus-within:border-blue-500 transition-colors">
              <span className="text-2xl font-black text-slate-400">₹</span>
              <input 
                type="number" 
                className="bg-transparent text-2xl font-black outline-none w-full text-slate-900"
                value={capital}
                onChange={(e) => setCapital(e.target.value)}
                placeholder="0"
              />
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* LEFT SIDEBAR: AI INSIGHTS */}
          <div className="lg:col-span-4 space-y-6">
            {/* Strategy Card */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-blue-600 rounded-2xl text-white">
                    <Target size={24} />
                  </div>
                  <h3 className="text-xl font-black text-slate-900">AI Strategy</h3>
                </div>
                <p className="font-bold text-slate-600 leading-relaxed text-lg italic bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  "{getAIAdvice(capital)}"
                </p>
              </div>
              <div className="absolute top-[-20%] right-[-10%] text-slate-50 opacity-50 pointer-events-none">
                <TrendingUp size={200} />
              </div>
            </div>

            {/* Profit Metrics */}
            <div className="bg-blue-600 p-8 rounded-[2.5rem] shadow-xl shadow-blue-200 text-white group cursor-default">
              <div className="flex justify-between items-start mb-4">
                <h4 className="font-black uppercase text-[10px] tracking-[0.2em] opacity-80">
                  Monthly Revenue Goal
                </h4>
                <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-black italic">₹{projectedMonthlyProfit.toLocaleString()}</span>
                <span className="font-bold opacity-70">/mo</span>
              </div>
              <p className="text-xs font-bold mt-4 p-2 bg-white/10 rounded-lg inline-block">
                ~45% Estimated ROI
              </p>
            </div>

            {/* Risk Factors */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
              <h4 className="font-black text-slate-400 uppercase text-[10px] mb-6 tracking-widest flex items-center gap-2">
                <ShieldCheck size={14} className="text-green-500" /> Health Indicators
              </h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-sm font-bold text-slate-600">Overhead Risk</span>
                  <span className="text-xs font-black px-2 py-1 bg-green-100 text-green-700 rounded-md uppercase">Low</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-sm font-bold text-slate-600">Scalability</span>
                  <span className="text-xs font-black px-2 py-1 bg-blue-100 text-blue-700 rounded-md uppercase">High</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT: ORGANIZED BREAKDOWN */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white p-2 rounded-[3rem] border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-8 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <PieChart className="text-blue-600" />
                  <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Allocation Breakdown</h3>
                </div>
                <span className="text-xs font-bold text-slate-400">Updated Real-time</span>
              </div>

              <div className="grid md:grid-cols-2 gap-[1px] bg-slate-100">
                {categories.map((cat, i) => (
                  <div key={i} className="bg-white p-8 hover:bg-slate-50 transition-colors group">
                    <div className="flex justify-between items-center mb-4">
                       <span className={`text-3xl p-3 rounded-2xl border ${cat.color}`}>{cat.icon}</span>
                       <span className="font-black text-slate-300 group-hover:text-blue-500 transition-colors">
                         {cat.weight * 100}%
                       </span>
                    </div>
                    <h3 className="text-slate-400 font-bold text-[10px] uppercase tracking-widest mb-1">{cat.name}</h3>
                    <p className="text-4xl font-black text-slate-900 tracking-tighter">
                      ₹{(Number(capital) * cat.weight).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </p>
                    <div className="mt-6 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-600 rounded-full transition-all duration-1000" 
                        style={{ width: `${cat.weight * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Disclaimer */}
            <div className="flex items-center justify-center gap-4 p-6 bg-slate-200/30 rounded-3xl border border-slate-200 border-dashed">
                <Calculator size={16} className="text-slate-400" />
                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em]">
                  Financial AI Engine v3.1 • Optimize your margins for {displaySkill}
                </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Budgetplan;