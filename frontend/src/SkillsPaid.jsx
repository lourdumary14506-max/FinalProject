import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Image, Calculator, ArrowRight, Sparkles, ArrowLeft, 
  MapPin, MessageCircle, Info, X, Navigation, Store 
} from 'lucide-react';

const SkillsPaid = () => {
  const { skillName } = useParams();
  const navigate = useNavigate();
  
  // State for Functions 3 & 4
  const [vendors, setVendors] = useState([]);
  const [selectedVendor, setSelectedVendor] = useState(null); 
  const userCity = localStorage.getItem('userCity') || 'Chennai';

  const safeSkillName = skillName || "startup";
  const formattedName = safeSkillName.replace(/-/g, " ");

  // Fetch Vendors on Load (AI Matcher Logic)
  useEffect(() => {
    fetch(`http://localhost:5000/api/vendors/match/${safeSkillName}?city=${userCity}`)
      .then(res => res.json())
      .then(data => setVendors(data))
      .catch(err => console.error("Vendor fetch error:", err));
  }, [safeSkillName, userCity]);

  // --- UPDATED FUNCTION 4: GOOGLE MAPS SEARCH ---
  const openInMaps = (location) => {
    // Encodes the city/area name for a safe URL search
    const query = encodeURIComponent(`${location}, India`);
    // Standard Google Maps search URL structure
    const url = `https://www.google.com/maps/search/?api=1&query=${query}`;
    window.open(url, '_blank');
  };

  const handleOrderClick = async (vendor) => {
    try {
      await fetch(`http://localhost:5000/api/vendor/track-click/${vendor.id}`, { method: 'POST' });
    } catch (e) { /* silent track */ }
    const message = `Hello ${vendor.name}, I found you on SkillLaunch. I'm starting a ${formattedName} business and need supplies.`;
    window.open(`https://wa.me/${vendor.phone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const tools = [
    {
      name: "Poster Making",
      desc: "Create AI-powered marketing posters & social media ads tailored for your brand.",
      icon: <Image size={40} className="text-purple-600" />,
      path: `/poster-making/${safeSkillName}`,
      color: "hover:border-purple-400 shadow-purple-200/50",
      bgIcon: "bg-purple-50"
    },
    {
      name: "Budget Plan",
      desc: "AI-generated financial breakdown based on your specific capital and goals.",
      icon: <Calculator size={40} className="text-blue-600" />,
      path: `/budget-plan/${safeSkillName}`,
      color: "hover:border-blue-400 shadow-blue-200/50",
      bgIcon: "bg-blue-50"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-6 md:p-12 font-sans relative">
      
      {/* Navigation Header */}
      <button 
        onClick={() => navigate(`/startup/${safeSkillName}`)}
        className="mb-8 flex items-center gap-2 text-slate-400 font-bold hover:text-slate-900 transition-all"
      >
        <ArrowLeft size={20} /> Back to Dashboard
      </button>

      {/* Hero Section */}
      <div className="text-center mb-16 max-w-4xl mx-auto">
        <div className="flex justify-center mb-6 text-green-600">
          <Sparkles size={56} className="animate-bounce" />
        </div>
        <h1 className="text-5xl md:text-7xl font-black capitalize tracking-tighter mb-4 text-slate-900">
          {formattedName} <span className="text-green-600">Pro Tools</span>
        </h1>
        <p className="text-slate-500 text-xl font-medium">
          Premium Access Active. Use these tools to scale your business.
        </p>
      </div>

      {/* TOOLS SECTION (Function 1 & 2) */}
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto w-full mb-24">
        {tools.map((tool, i) => (
          <div 
            key={i}
            onClick={() => navigate(tool.path)}
            className={`bg-white border-2 border-slate-100 p-10 rounded-[3rem] cursor-pointer transition-all transform hover:-translate-y-3 hover:shadow-2xl shadow-xl ${tool.color} group`}
          >
            <div className={`mb-8 ${tool.bgIcon} w-fit p-5 rounded-2xl group-hover:scale-110 transition-transform`}>
              {tool.icon}
            </div>
            <h2 className="text-3xl font-black mb-3 text-slate-900">{tool.name}</h2>
            <p className="text-slate-500 font-medium mb-10 text-lg leading-relaxed">
              {tool.desc}
            </p>
            <div className="flex items-center gap-3 text-slate-900 font-black text-lg group-hover:gap-5 transition-all">
              Open Tool <ArrowRight size={24} className="text-green-600" />
            </div>
          </div>
        ))}
      </div>

      <hr className="border-slate-200 mb-24 max-w-5xl mx-auto" />

      {/* VENDOR MARKETPLACE (Function 3 & 4) */}
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-4xl font-black text-slate-900">Local Resource Network</h2>
            <p className="text-slate-500 font-bold">AI matched suppliers in {userCity} for {formattedName}</p>
          </div>
          <div className="bg-blue-50 text-blue-700 px-6 py-3 rounded-2xl font-black text-sm border border-blue-100 flex items-center gap-2">
            <Store size={18} /> Verified Vendors Only
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {vendors.map(vendor => (
            <div key={vendor.id} 
                 className={`group bg-white rounded-[2.5rem] p-8 border-2 transition-all hover:shadow-2xl ${vendor.isLocal ? 'border-blue-500 ring-4 ring-blue-50' : 'border-slate-100'}`}>
                
                <div className="flex justify-between items-start mb-6">
                    <div className="bg-blue-600 text-white p-3 rounded-2xl shadow-lg shadow-blue-100">
                        <MapPin size={24}/>
                    </div>
                    {vendor.isLocal && (
                        <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Local Match</span>
                    )}
                </div>

                <h3 className="text-2xl font-black text-slate-800 mb-1">{vendor.name}</h3>
                
                {/* Function 4 Trigger: AI Location / Maps */}
                <button 
                    onClick={() => openInMaps(vendor.location)}
                    className="flex items-center gap-1 text-blue-600 font-bold text-sm mb-8 hover:underline text-left"
                >
                    <Navigation size={14}/> {vendor.location} (Open in Maps)
                </button>

                <div className="space-y-3">
                    {/* Function 3 Trigger: Vendor Details Display */}
                    <button 
                        onClick={() => setSelectedVendor(vendor)}
                        className="w-full bg-slate-100 text-slate-700 py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-slate-200 transition"
                    >
                        <Info size={18}/> View Full Details
                    </button>

                    <button 
                        onClick={() => handleOrderClick(vendor)}
                        className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-green-600 transition"
                    >
                        <MessageCircle size={18}/> Contact Vendor
                    </button>
                </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- VENDOR DETAILS MODAL (Function 3 Popup) --- */}
      {selectedVendor && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div className="bg-white w-full max-w-lg rounded-[3rem] overflow-hidden shadow-2xl relative animate-in fade-in zoom-in duration-200">
                  <button 
                      onClick={() => setSelectedVendor(null)}
                      className="absolute top-6 right-6 p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition"
                  >
                      <X size={20}/>
                  </button>

                  <div className="bg-blue-600 p-10 text-white">
                      <p className="text-blue-200 font-black uppercase text-xs tracking-widest mb-2">Verified Supplier</p>
                      <h2 className="text-3xl font-black">{selectedVendor.name}</h2>
                      <p className="flex items-center gap-1 opacity-80 font-bold mt-2">
                          <MapPin size={16}/> {selectedVendor.location}
                      </p>
                  </div>

                  <div className="p-10 space-y-6">
                      <div>
                          <label className="text-xs font-black text-slate-400 uppercase">Inventory & Price List</label>
                          <div className="mt-3 bg-slate-50 p-6 rounded-3xl border border-slate-100">
                              <p className="text-slate-700 font-medium whitespace-pre-line leading-relaxed italic">
                                  "{selectedVendor.products_offered || "Contact for specific item availability and current pricing."}"
                              </p>
                          </div>
                      </div>

                      <div className="flex gap-4">
                          <div className="flex-1 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Direct Phone</p>
                              <p className="font-bold text-slate-800">{selectedVendor.phone}</p>
                          </div>
                          <div className="flex-1 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Business Type</p>
                              <p className="font-bold text-slate-800">{selectedVendor.skill_category}</p>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      )}

      {/* Footer Support */}
      <div className="mt-32 text-center text-slate-400 font-bold uppercase tracking-widest text-xs">
        SkillLaunch Pro • Global Entrepreneurship Network
      </div>
    </div>
  );
};

export default SkillsPaid;