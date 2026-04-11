import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toPng } from 'html-to-image';
import { 
  Download, Sparkles, RefreshCw, ArrowLeft, 
  Upload, Palette, Type, Edit3, Layers, Image as ImageIcon, Phone
} from 'lucide-react';

const Postermaking = () => {
  const { skillName } = useParams();
  const navigate = useNavigate();
  const posterRef = useRef(null);
  
  const displaySkill = skillName ? skillName.replace(/-/g, " ") : "Expert Service";

  const fontStyles = {
    modern: "font-sans font-black uppercase tracking-tighter",
    retro: "font-serif font-bold capitalize tracking-normal",
    luxury: "font-light uppercase tracking-[0.4em]",
    brutalist: "font-mono font-black uppercase tracking-tight"
  };

  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState('modern');
  const [bgImage, setBgImage] = useState("https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop");
  const [logoImage, setLogoImage] = useState(null); 
  
  const [posterData, setPosterData] = useState({
    businessName: displaySkill.toUpperCase(),
    tagline: "Quality You Can Trust",
    contact: "+1 (555) 000-1234", // New: Contact initial state
    website: "www.yourbusiness.com", // New: Website initial state
    themeColor: "#3b82f6",
    textColor: "#ffffff",
    textSize: 48,
    taglineSize: 24,
    overlayOpacity: 0.5, 
    blurAmount: 0 
  });

  const generateAiTagline = () => {
    setIsGenerating(true);
    const taglines = [
      `Elevating ${displaySkill} to the Next Level`,
      `Your Vision for ${displaySkill}, Perfected`,
      `The Future of ${displaySkill} is Here`,
      `Excellence in every ${displaySkill} detail`,
      `Where ${displaySkill} meets innovation`
    ];
    setTimeout(() => {
      setPosterData(prev => ({ ...prev, tagline: taglines[Math.floor(Math.random() * taglines.length)] }));
      setIsGenerating(false);
    }, 800);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setBgImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setLogoImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const downloadPoster = () => {
    if (!posterRef.current) return;
    toPng(posterRef.current, { cacheBust: true, pixelRatio: 3 })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = `${posterData.businessName}-Poster.png`;
        link.href = dataUrl;
        link.click();
      });
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8 font-sans text-slate-900">
      
      <div className="max-w-7xl mx-auto mb-8 flex justify-between items-center">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 font-bold hover:text-black transition-colors">
          <ArrowLeft size={20} /> Back
        </button>
        <div className="bg-white px-4 py-2 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Poster Editor v2.3</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10">
        
        {/* LEFT: CONTROLS */}
        <div className="lg:col-span-4 space-y-6 overflow-y-auto max-h-[85vh] pr-2 custom-scrollbar">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-white space-y-8">
            
            {/* 1. CONTENT EDITOR */}
            <section className="space-y-4">
              <h2 className="text-[10px] font-black uppercase tracking-widest text-blue-600 flex items-center gap-2">
                <Edit3 size={14} /> Content Editor
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="text-[9px] font-bold text-slate-400 uppercase">Business Name</label>
                  <input 
                    className="w-full p-3 bg-slate-50 rounded-xl font-bold outline-none ring-1 ring-slate-100 focus:ring-2 focus:ring-blue-500 mt-1"
                    value={posterData.businessName}
                    onChange={(e) => setPosterData({...posterData, businessName: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="text-[9px] font-bold text-slate-400 uppercase">Tagline</label>
                  <div className="relative mt-1">
                    <textarea 
                      className="w-full p-3 bg-slate-50 rounded-xl font-medium outline-none ring-1 ring-slate-100 focus:ring-2 focus:ring-blue-500 pr-12 resize-none h-20"
                      value={posterData.tagline}
                      onChange={(e) => setPosterData({...posterData, tagline: e.target.value})}
                    />
                    <button 
                      onClick={generateAiTagline}
                      className="absolute right-2 bottom-2 p-2 bg-slate-900 text-white rounded-lg hover:bg-blue-600 transition-colors"
                    >
                      {isGenerating ? <RefreshCw size={16} className="animate-spin" /> : <Sparkles size={16} />}
                    </button>
                  </div>
                </div>

                {/* NEW: CONTACT DETAILS INPUTS */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[9px] font-bold text-slate-400 uppercase">Phone / Contact</label>
                    <input 
                      className="w-full p-3 bg-slate-50 rounded-xl font-medium text-sm outline-none ring-1 ring-slate-100 focus:ring-2 focus:ring-blue-500 mt-1"
                      placeholder="+1 234..."
                      value={posterData.contact}
                      onChange={(e) => setPosterData({...posterData, contact: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-bold text-slate-400 uppercase">Website</label>
                    <input 
                      className="w-full p-3 bg-slate-50 rounded-xl font-medium text-sm outline-none ring-1 ring-slate-100 focus:ring-2 focus:ring-blue-500 mt-1"
                      placeholder="www.site.com"
                      value={posterData.website}
                      onChange={(e) => setPosterData({...posterData, website: e.target.value})}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* 2. TYPOGRAPHY */}
            <section className="space-y-4">
              <h2 className="text-[10px] font-black uppercase tracking-widest text-blue-600 flex items-center gap-2">
                <Type size={14} /> Typography
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[9px] font-bold text-slate-400 uppercase block mb-2">Text Color</label>
                  <input 
                    type="color" 
                    value={posterData.textColor} 
                    onChange={(e) => setPosterData({...posterData, textColor: e.target.value})}
                    className="w-full h-10 rounded-lg cursor-pointer bg-transparent"
                  />
                </div>
                <div>
                  <label className="text-[9px] font-bold text-slate-400 uppercase block mb-2">Heading Size</label>
                  <input 
                    type="range" min="20" max="100" 
                    value={posterData.textSize}
                    onChange={(e) => setPosterData({...posterData, textSize: parseInt(e.target.value)})}
                    className="w-full accent-blue-600 mt-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {Object.keys(fontStyles).map((s) => (
                  <button 
                    key={s}
                    onClick={() => setSelectedStyle(s)}
                    className={`py-2 rounded-lg text-[10px] font-black uppercase border transition-all ${selectedStyle === s ? 'bg-slate-900 text-white border-slate-900 shadow-md' : 'bg-white text-slate-400 border-slate-200 hover:bg-slate-50'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </section>

            {/* 3. EFFECTS */}
            <section className="space-y-4 p-4 bg-slate-50 rounded-2xl">
              <h2 className="text-[10px] font-black uppercase tracking-widest text-blue-600 flex items-center gap-2">
                <Layers size={14} /> Visual Effects
              </h2>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <label className="text-[9px] font-bold text-slate-400 uppercase">Darkness</label>
                    <span className="text-[9px] font-bold text-blue-600">{Math.round(posterData.overlayOpacity * 100)}%</span>
                  </div>
                  <input type="range" min="0" max="1" step="0.1" value={posterData.overlayOpacity} onChange={(e) => setPosterData({...posterData, overlayOpacity: parseFloat(e.target.value)})} className="w-full accent-blue-600" />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <label className="text-[9px] font-bold text-slate-400 uppercase">Blur</label>
                    <span className="text-[9px] font-bold text-blue-600">{posterData.blurAmount}px</span>
                  </div>
                  <input type="range" min="0" max="20" step="1" value={posterData.blurAmount} onChange={(e) => setPosterData({...posterData, blurAmount: parseInt(e.target.value)})} className="w-full accent-blue-600" />
                </div>
              </div>
            </section>

            {/* 4. MEDIA & COLOR */}
            <section className="space-y-4">
              <h2 className="text-[10px] font-black uppercase tracking-widest text-blue-600 flex items-center gap-2">
                <Palette size={14} /> Assets
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col items-center justify-center gap-2 p-3 border-2 border-dashed border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-all">
                  <ImageIcon size={18} className="text-slate-400" />
                  <span className="text-[8px] font-black uppercase text-slate-500 text-center">Change Background</span>
                  <input type="file" className="hidden" onChange={handleImageUpload} accept="image/*" />
                </label>
                <label className="flex flex-col items-center justify-center gap-2 p-3 border-2 border-dashed border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-all">
                  <Upload size={18} className="text-slate-400" />
                  <span className="text-[8px] font-black uppercase text-slate-500 text-center">Add Logo</span>
                  <input type="file" className="hidden" onChange={handleLogoUpload} accept="image/*" />
                </label>
              </div>
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                <span className="text-[9px] font-bold text-slate-400 uppercase">Accent Color</span>
                <input 
                  type="color" 
                  value={posterData.themeColor} 
                  onChange={(e) => setPosterData({...posterData, themeColor: e.target.value})}
                  className="flex-1 h-6 rounded cursor-pointer bg-transparent"
                />
              </div>
            </section>

            <button 
              onClick={downloadPoster}
              className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-blue-700 transition-all shadow-lg active:scale-95"
            >
              <Download size={20} /> Download PNG
            </button>
          </div>
        </div>

        {/* RIGHT: PREVIEW */}
        <div className="lg:col-span-8 flex items-center justify-center bg-slate-200 rounded-[3rem] p-6 md:p-12 border-4 border-white shadow-inner">
          <div 
            ref={posterRef}
            className="w-full max-w-md aspect-[1/1.41] relative overflow-hidden bg-black shadow-2xl flex flex-col"
          >
            {/* BG Image Layer */}
            <div className="absolute inset-0">
              <img 
                src={bgImage} 
                className="w-full h-full object-cover" 
                style={{ filter: `blur(${posterData.blurAmount}px)` }}
                alt="background" 
              />
              <div className="absolute inset-0 bg-black" style={{ opacity: posterData.overlayOpacity }} />
            </div>

            {/* Content Layer */}
            <div className="relative z-10 h-full flex flex-col items-center justify-between p-10 text-center">
              
              {/* Top Section */}
              <div className="w-full flex flex-col items-center flex-1 justify-start">
                {logoImage ? (
                  <img src={logoImage} alt="Logo" className="h-16 w-auto mb-6 object-contain" />
                ) : (
                  <div className="w-12 h-1 rounded-full mb-8 shrink-0" style={{ backgroundColor: posterData.themeColor }} />
                )}
                
                <div className="max-h-[35%] flex items-center justify-center overflow-hidden w-full">
                   <h1 
                    className={`${fontStyles[selectedStyle]} leading-[0.9] break-words w-full`}
                    style={{ 
                      color: posterData.textColor, 
                      fontSize: `${posterData.textSize}px`,
                      wordWrap: 'break-word',
                      textShadow: posterData.overlayOpacity < 0.3 ? '0 2px 10px rgba(0,0,0,0.5)' : 'none'
                    }}
                  >
                    {posterData.businessName}
                  </h1>
                </div>
                <p className="text-[10px] font-black tracking-[0.4em] uppercase text-white/40 mt-4 shrink-0">
                  Certified {displaySkill} Partner
                </p>
              </div>

              {/* Bottom Section */}
              <div className="w-full flex flex-col items-center flex-1 justify-end">
                <div className="max-h-[100px] overflow-hidden flex items-center justify-center px-4 mb-8">
                  <p className="text-2xl font-serif italic text-white/90 leading-snug">
                    "{posterData.tagline}"
                  </p>
                </div>
                
                <div className="mb-10 shrink-0">
                  <div 
                    className="inline-block py-4 px-10 rounded-full font-black text-[10px] uppercase tracking-widest text-white shadow-xl"
                    style={{ backgroundColor: posterData.themeColor }}
                  >
                    Get Started
                  </div>
                </div>

                {/* NEW: PREVIEW CONTACT DETAILS */}
                <div className="w-full pt-6 border-t border-white/10 flex flex-col gap-1 items-center">
                   <div className="flex items-center gap-2 text-white/80">
                      <Phone size={10} style={{ color: posterData.themeColor }} />
                      <span className="text-[11px] font-bold tracking-wider">{posterData.contact}</span>
                   </div>
                   <span className="text-[9px] font-medium text-white/40 tracking-[0.2em] uppercase">
                     {posterData.website}
                   </span>
                </div>
              </div>
            </div>

            <div className="absolute bottom-0 left-0 w-full h-2 shrink-0 z-20" style={{ backgroundColor: posterData.themeColor }} />
          </div>
        </div>
      </div>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
      `}</style>
    </div>
  );
};

export default Postermaking;