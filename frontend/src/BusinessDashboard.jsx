import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Unlock, Info } from 'lucide-react';

// --- IMPORT LOCAL ASSETS ---
// Make sure these images exist in your src/assets folder!
import cookingImg from './assets/Cooking.jpg';
import bakingImg from './assets/Baking.jpeg';
import candleImg from './assets/Candle_making.jpg';
import soapImg from './assets/Soap_making.jpeg';
import embroideryImg from './assets/Embroidery.jpg';
import jewelryImg from './assets/Jewelry_making.jpg';
import gardenImg from './assets/Garden.jpeg';

const BusinessDashboard = () => {
  const { skillName } = useParams();
  const navigate = useNavigate();

  // Format the skill name for display (e.g., home-cooking -> Home Cooking)
  const formattedName = skillName 
    ? skillName.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
    : "Your";

  // Map background images to specific skills
  const bgImages = {
    "home-cooking": cookingImg,
    "cooking": cookingImg,
    "baking": bakingImg,
    "candle-making": candleImg,
    "soap-making": soapImg,
    "embroidery": embroideryImg,
    "jewelry-making": jewelryImg,
    "urban-gardening": gardenImg
  };

  const backgroundImage = bgImages[skillName] || cookingImg;

  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center relative text-white font-sans bg-black"
      style={{ 
        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Back Button */}
      <Link 
        to="/startup" 
        className="absolute top-8 left-8 flex items-center gap-2 bg-black/40 hover:bg-black/60 backdrop-blur-md px-5 py-2 rounded-full transition-all border border-white/20 z-10"
      >
        <ArrowLeft size={20} /> Back
      </Link>

      {/* --- BUSINESS NAME --- */}
      <div className="text-center mb-12 px-6 relative z-10">
        <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tight drop-shadow-2xl">
          Welcome to <span className="text-green-400">{formattedName}</span> Business
        </h1>
        <p className="text-xl md:text-2xl font-semibold opacity-90 max-w-2xl mx-auto drop-shadow-md">
          Choose your path to start your micro-entrepreneurship journey today.
        </p>
      </div>

      {/* --- ACTION BUTTONS --- */}
      <div className="flex flex-col md:flex-row gap-6 w-full max-w-2xl px-6 relative z-10">
        
        {/* FREE BUTTON */}
        <button 
          onClick={() => navigate(`/free-plan/${skillName}`)}
          className="flex-1 group flex flex-col items-center gap-4 bg-black/40 backdrop-blur-xl border border-white/30 p-8 rounded-[32px] hover:bg-black/60 hover:scale-[1.02] transition-all"
        >
          <div className="bg-white/20 p-4 rounded-2xl group-hover:scale-110 transition-transform">
            <Info size={32} className="text-white" />
          </div>
          <div className="text-center">
            <span className="text-2xl font-bold block">Free Plan</span>
            <span className="text-sm opacity-80 font-medium">Basic Summary & Budget</span>
          </div>
        </button>

        {/* PAID BUTTON */}
        <button 
          onClick={() => navigate(`/payment/${skillName}`)}
          className="flex-1 group flex flex-col items-center gap-4 bg-green-600/90 p-8 rounded-[32px] hover:bg-green-500 hover:scale-[1.02] transition-all shadow-2xl border border-green-400/30"
        >
          <div className="bg-white/20 p-4 rounded-2xl group-hover:scale-110 transition-transform">
            <Unlock size={32} className="text-white" />
          </div>
          <div className="text-center">
            <span className="text-2xl font-bold block">Paid Plan</span>
            <span className="text-sm text-green-50 font-medium">Full AI Startup Roadmap</span>
          </div>
        </button>

      </div>

      {/* Subtle Hint */}
      <p className="mt-12 text-white/60 text-sm font-bold uppercase tracking-widest drop-shadow-md relative z-10">
        Step up from poverty with SkillLaunch
      </p>
    </div>
  );
};

export default BusinessDashboard;