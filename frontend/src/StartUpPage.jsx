import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Rocket, ChevronRight, Briefcase } from 'lucide-react';

const StartUpPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  // --- AUTHENTICATION CHECK ---
  const isAuthenticated = localStorage.getItem('userName');

  // --- UPDATED STARTUP SKILLS LIST ---
  const skills = [
    { id: 1, name: "Home Cooking", icon: "🍳" },
    { id: 2, name: "Baking", icon: "🍰" },
    { id: 3, name: "Embroidery", icon: "🪡" },
    { id: 4, name: "Jewelry Making", icon: "📿" },
    { id: 5, name: "Urban Gardening", icon: "🪴" },
    { id: 6, name: "Soap Making", icon: "🧼" },
    { id: 7, name: "Candle Making", icon: "🕯️" },
  ];

  // Filtering the list based on search input
  const filteredSkills = skills.filter(skill =>
    skill.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // --- ACTION LOGIC ---
  const handleSelectSkill = (skillName) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    // Navigates to a URL like /startup/home-cooking
    navigate(`/startup/${skillName.toLowerCase().replace(" ", "-")}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 font-sans">
      
      {/* --- ICON & TITLE --- */}
      <div className="mb-8 text-center">
        <div className="bg-green-600 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-200">
          <Rocket className="text-white" size={40} />
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
          Start Your Business
        </h1>
        <p className="text-gray-500 text-lg">
          Select the skill you have mastered to generate your business plan.
        </p>
      </div>

      {/* --- SEARCH BAR / SELECTION BOX --- */}
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl border border-gray-100 p-2">
        <div className="relative flex items-center">
          <Search className="absolute left-5 text-gray-400" size={24} />
          <input
            type="text"
            placeholder="Search your skill (e.g. Embroidery)..."
            className="w-full pl-14 pr-6 py-5 rounded-2xl outline-none text-xl text-gray-700"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* --- DROPDOWN / RESULTS LIST --- */}
        <div className="max-h-80 overflow-y-auto p-2">
          {filteredSkills.length > 0 ? (
            filteredSkills.map((skill) => (
              <button
                key={skill.id}
                onClick={() => handleSelectSkill(skill.name)}
                className="w-full flex items-center justify-between p-4 hover:bg-green-50 rounded-2xl transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl" role="img" aria-label={skill.name}>{skill.icon}</span>
                  <span className="text-xl font-semibold text-gray-700 group-hover:text-green-700">
                    {skill.name} Business
                  </span>
                </div>
                <ChevronRight className="text-gray-300 group-hover:text-green-600 transition-transform group-hover:translate-x-1" />
              </button>
            ))
          ) : (
            <div className="p-8 text-center text-gray-400 italic">
              No matching skills found. Try "Baking" or "Gardening".
            </div>
          )}
        </div>
      </div>

      {/* --- FOOTER HINT --- */}
      <div className="mt-12 flex items-center gap-2 text-gray-400">
        <Briefcase size={18} />
        <p className="text-sm">We help you with budget, vendors, and marketing.</p>
      </div>
    </div>
  );
};

export default StartUpPage;