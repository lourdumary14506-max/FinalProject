import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Wallet, ClipboardList, Lightbulb } from 'lucide-react';

// --- IMPORT LOCAL ASSETS ---
import cookingImg from './assets/Cooking.jpg';
import bakingImg from './assets/Baking.jpeg';
import candleImg from './assets/Candle_making.jpg';
import soapImg from './assets/Soap_making.jpeg';
import embroideryImg from './assets/Embroidery.jpg';
import jewelryImg from './assets/Jewelry_making.jpg';
import gardenImg from './assets/Garden.jpeg';

const FreePlan = () => {
  const { skillName } = useParams();

  const bgImages = {
    "home-cooking": cookingImg,
    "baking": bakingImg,
    "candle-making": candleImg,
    "soap-making": soapImg,
    "embroidery": embroideryImg,
    "jewelry-making": jewelryImg,
    "urban-gardening": gardenImg
  };

  const backgroundImage = bgImages[skillName] || cookingImg;
  const formattedName = skillName ? skillName.replace("-", " ") : "Skill";

  const businessData = {
    "home-cooking": {
      summary: "Start a home-based 'Healthy Tiffin Service' catering to office employees and students. You will focus on high-quality, hygiene-first meals that taste like home. The goal is to secure 5-10 daily subscribers to ensure steady cash flow.",
      steps: [
        "Create a weekly menu (Mon-Sat) with a balance of Veg and Non-Veg options.",
        "Secure 10 sets of high-grade stainless steel tiffins or eco-friendly meal boxes.",
        "Market your service through WhatsApp status and by placing small cards at local PG hostels."
      ],
      budget: [
        { item: "Initial Raw Materials", cost: "₹2,500" },
        { item: "Steel Tiffins (10 sets)", cost: "₹1,800" },
        { item: "Marketing Cards", cost: "₹500" },
        { total: "₹4,800" }
      ]
    },
    "baking": {
      summary: "Establish a 'Cloud Bakery' specializing in fresh tea-time cakes and custom Birthday cakes. By operating on a pre-order basis, you eliminate food waste and ensure maximum freshness.",
      steps: [
        "Pick 3 signature recipes to perfect and use for sampling.",
        "Set up a professional Instagram profile to showcase your bakes.",
        "Collaborate with local Kirana stores for display samples."
      ],
      budget: [
        { item: "Oven / OTG", cost: "₹3,500" },
        { item: "Ingredients (Bulk)", cost: "₹1,000" },
        { item: "Branding Stickers", cost: "₹400" },
        { total: "₹4,900" }
      ]
    },
    "embroidery": {
      summary: "Launch a 'Custom Design Studio' focused on hand-embroidery for bridal blouses and ethnic wear. Hand-crafted work commands a premium price in the market.",
      steps: [
        "Design a physical lookbook of 10 embroidery patterns.",
        "Source silk threads and beads from wholesale markets.",
        "Tie up with local boutiques for client referrals."
      ],
      budget: [
        { item: "Embroidery Stand & Hoops", cost: "₹800" },
        { item: "Silk Threads & Zari", cost: "₹1,200" },
        { item: "Beads & Stones", cost: "₹600" },
        { total: "₹2,600" }
      ]
    },
    "jewelry-making": {
      summary: "Create a 'Boutique Jewelry Brand' using Terracotta or high-quality beads. Target festive seasons and weddings with unique, lightweight designs.",
      steps: [
        "Select a specific style (Terracotta or Resin).",
        "Create 5 unique 'Master Sets' for photography.",
        "Set up stalls at local community Melas or college fests."
      ],
      budget: [
        { item: "Jewelry Tool Kit", cost: "₹700" },
        { item: "Raw Materials (Clay/Beads)", cost: "₹1,500" },
        { item: "Display Boxes", cost: "₹500" },
        { total: "₹2,700" }
      ]
    },
    "urban-gardening": {
      summary: "Start a 'Green Space Consultancy' helping apartment residents set up balcony gardens with organic herbs and air-purifying plants.",
      steps: [
        "Procure low-maintenance saplings from wholesale nurseries.",
        "Develop a simple 'Plant Care' guide for customers.",
        "Offer 'Garden Maintenance' visits to local residents."
      ],
      budget: [
        { item: "Inventory (20 Saplings)", cost: "₹1,200" },
        { item: "Pots & Organic Soil", cost: "₹1,800" },
        { item: "Tools & Fertilizer", cost: "₹500" },
        { total: "₹3,500" }
      ]
    },
    "soap-making": {
      summary: "Create an 'Organic Skincare Line' focusing on handmade, chemical-free herbal soaps. High demand exists for natural alternatives like Neem and Aloe Vera.",
      steps: [
        "Choose a high-quality base (Glycerin or Goat Milk).",
        "Create 'Gift Hampers' for festive gifting.",
        "Approach local organic stores for shelf space."
      ],
      budget: [
        { item: "Soap Base (5kg)", cost: "₹1,500" },
        { item: "Essential Oils", cost: "₹1,200" },
        { item: "Molds & Wraps", cost: "₹800" },
        { total: "₹3,500" }
      ]
    },
    "candle-making": {
      summary: "Launch a 'Home Fragrance Brand' specializing in scented soy candles. Ideal for home decor and gifting during Diwali and Christmas.",
      steps: [
        "Scent-test 3 oils for long-lasting fragrance.",
        "Design minimalist luxury labels for your jars.",
        "Partner with gift shops for display arrangements."
      ],
      budget: [
        { item: "Organic Soy Wax (3kg)", cost: "₹1,200" },
        { item: "Fragrance Oils", cost: "₹1,000" },
        { item: "Glass Jars & Wicks", cost: "₹1,300" },
        { total: "₹3,500" }
      ]
    }
  };

  const data = businessData[skillName] || businessData["home-cooking"];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen relative font-sans text-slate-950">
      {/* BACKGROUND IMAGE - Increased visibility by reducing overlay alpha */}
      <div 
        className="fixed inset-0 z-0"
        style={{ 
          backgroundImage: `linear-gradient(rgba(255,255,255,0.4), rgba(255,255,255,0.6)), url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="relative z-10 p-6 md:p-12 max-w-6xl mx-auto">
        {/* Back Button */}
        <Link 
          to={`/startup/${skillName}`} 
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/90 backdrop-blur-md text-slate-900 rounded-xl hover:bg-slate-900 hover:text-white transition-all shadow-xl mb-10 border border-white/50"
        >
          <ArrowLeft size={18} />
          <span className="font-bold text-sm tracking-wide">Back to Dashboard</span>
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content Card */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white/80 backdrop-blur-lg p-8 md:p-10 rounded-[2.5rem] border border-white shadow-2xl">
              <header className="mb-8">
                <span className="text-green-700 font-black tracking-widest uppercase text-xs bg-green-100 px-3 py-1 rounded-full">Level 01: Free Startup</span>
                <h1 
                  className="text-5xl md:text-7xl font-black text-slate-900 capitalize mt-4 leading-[1.1]"
                  style={{ textShadow: '2px 2px 0px white, 4px 4px 15px rgba(0,0,0,0.1)' }}
                >
                  {formattedName} <br/>
                  <span className="text-green-600">Plan</span>
                </h1>
              </header>

              <section className="mb-10 bg-blue-50/50 p-6 rounded-3xl border border-blue-100">
                <div className="flex items-center gap-3 text-blue-700 mb-4">
                  <Lightbulb size={32} strokeWidth={2.5} />
                  <h2 className="text-3xl font-extrabold tracking-tight">The Strategy</h2>
                </div>
                <p className="text-xl text-slate-900 leading-relaxed font-bold">
                  {data.summary}
                </p>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-8 text-green-700">
                  <ClipboardList size={32} strokeWidth={2.5} />
                  <h2 className="text-3xl font-extrabold tracking-tight">Your Action Steps</h2>
                </div>
                <div className="grid gap-4">
                  {data.steps.map((step, i) => (
                    <div key={i} className="flex gap-5 items-center p-6 bg-white/60 rounded-2xl border border-slate-200 hover:border-green-400 transition-all group shadow-sm">
                      <span className="flex-shrink-0 w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center text-xl font-black group-hover:scale-110 transition-transform shadow-lg">
                        {i + 1}
                      </span>
                      <p className="text-lg font-black text-slate-800 leading-snug">{step}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>

          {/* Budget Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-slate-900/95 backdrop-blur-xl text-white p-8 md:p-10 rounded-[3rem] shadow-2xl sticky top-12 border-2 border-white/20">
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-10">
                  <div className="p-3 bg-green-500 rounded-2xl shadow-lg shadow-green-500/30">
                    <Wallet className="text-white" size={28} />
                  </div>
                  <h2 className="text-3xl font-black tracking-tight italic">Low Budget</h2>
                </div>

                <div className="space-y-6">
                  {data.budget.map((item, i) => (
                    <div 
                      key={i} 
                      className={`flex justify-between items-center ${
                        item.total 
                        ? 'pt-8 border-t-2 border-green-500/50 mt-8' 
                        : 'pb-4 border-b border-slate-800'
                      }`}
                    >
                      <span className={`${item.total ? 'text-xl font-black text-green-400' : 'text-slate-300 font-bold text-lg'}`}>
                        {item.total ? 'Total Cost' : item.item}
                      </span>
                      <span className={`font-mono tracking-tighter ${item.total ? 'text-4xl font-black text-green-400' : 'text-white text-xl font-bold'}`}>
                        {item.total || item.cost}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-10 p-4 bg-white/5 rounded-2xl border border-white/10">
                  <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] text-center">
                    Start Small • Scale Fast • Dream Big
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FreePlan;