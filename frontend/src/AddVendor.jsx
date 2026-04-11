import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Store, MapPin, Phone, Package, ArrowLeft, Save } from 'lucide-react';

const AddVendor = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  const categories = [
    "Home Cooking", 
    "Baking", 
    "Urban Gardening", 
    "Soap Making", 
    "Candle Making", 
    "Embroidery", 
    "Jewellery Making"
  ];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    skill_category: categories[0],
    location: '',
    phone: '',
    products_offered: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate phone number length (must be exactly 10 digits)
    if (formData.phone.length !== 10 || !/^\d+$/.test(formData.phone)) {
      alert("Please enter a valid 10-digit contact number.");
      return;
    }

    setLoading(true);
    const adminEmail = localStorage.getItem('userEmail') || 'admin@gmail.com';

    try {
      const response = await fetch('http://localhost:5000/api/admin/add-vendor', {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'admin-email': adminEmail 
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert("Vendor added successfully to the supplier network!");
        navigate('/admin-dashboard');
      } else {
        const data = await response.json();
        alert(data.error || "Failed to add vendor. Ensure the email is unique.");
      }
    } catch (err) {
      alert("Server error. Please check if the backend is running on port 5000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12 font-sans">
      <div className="max-w-3xl mx-auto bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-gray-100">
        
        <div className="bg-slate-900 p-8 text-white flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black italic tracking-tighter">SKILL<span className="text-blue-500">LAUNCH</span> VENDORS</h1>
            <p className="text-slate-400 font-medium">Register a supplier for the AI matching ecosystem</p>
          </div>
          <button 
            onClick={() => navigate(-1)} 
            className="p-3 bg-white/10 rounded-2xl hover:bg-white/20 transition active:scale-90"
          >
            <ArrowLeft size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-black text-gray-400 uppercase mb-2 tracking-widest">Business Name</label>
              <div className="relative">
                <Store className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" required
                  className="w-full pl-12 pr-5 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all font-bold"
                  placeholder="e.g. Organic Seeds Co."
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-black text-gray-400 uppercase mb-2 tracking-widest">Contact Email</label>
              <input 
                type="email" required
                className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all font-bold"
                placeholder="Email ID"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-black text-gray-400 uppercase mb-2 tracking-widest">Skill Category</label>
              <div className="relative">
                <Package className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <select 
                  className="w-full pl-12 pr-5 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all font-black text-gray-700 appearance-none"
                  value={formData.skill_category}
                  onChange={(e) => setFormData({...formData, skill_category: e.target.value})}
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-black text-gray-400 uppercase mb-2 tracking-widest">Location (City)</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" required
                  className="w-full pl-12 pr-5 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all font-bold"
                  placeholder="e.g. Chennai"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-black text-gray-400 uppercase mb-2 tracking-widest">WhatsApp Number</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" required
                maxLength="10"
                className="w-full pl-12 pr-5 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all font-bold"
                placeholder="10-digit number"
                value={formData.phone}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, ''); // Allow only numbers
                  if (val.length <= 10) setFormData({...formData, phone: val});
                }}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-black text-gray-400 uppercase mb-2 tracking-widest">Inventory Details</label>
            <textarea 
              rows="4" required
              className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-blue-500 focus:bg-white outline-none transition-all font-medium"
              placeholder="Flour, eggs, etc."
              value={formData.products_offered}
              onChange={(e) => setFormData({...formData, products_offered: e.target.value})}
            ></textarea>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-[1.5rem] font-black text-xl shadow-xl shadow-blue-200 transition active:scale-95 flex items-center justify-center gap-3 disabled:bg-gray-400"
          >
            {loading ? "Registering..." : <><Save /> Add to Supplier Network</>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddVendor;