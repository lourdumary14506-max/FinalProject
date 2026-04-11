import React, { useState, useEffect } from 'react';
import { ShoppingCart, Package, MapPin, Save, LogOut, TrendingUp } from 'lucide-react';

const VendorDashboard = () => {
    const [vendor, setVendor] = useState(null);
    const vendorEmail = localStorage.getItem('userEmail');

    useEffect(() => {
        fetch('http://localhost:5000/api/vendor/profile', {
            headers: { 'user-email': vendorEmail }
        })
        .then(res => res.json())
        .then(data => setVendor(data))
        .catch(err => console.error("Profile load error"));
    }, [vendorEmail]);

    const handleUpdate = async () => {
        const res = await fetch('http://localhost:5000/api/vendor/update', {
            method: 'PUT',
            headers: { 
                'Content-Type': 'application/json',
                'user-email': vendorEmail 
            },
            body: JSON.stringify({ products_offered: vendor.products_offered })
        });

        if (res.ok) alert("✅ Price List Updated!");
    };

    const handleLogout = () => {
        localStorage.clear();
        window.location.href = '/login';
    };

    if (!vendor) return <div className="p-20 text-center font-black animate-pulse">Loading Workspace...</div>;

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar */}
            <div className="w-72 bg-white border-r border-slate-200 p-8 hidden lg:flex flex-col">
                <div className="mb-12">
                    <h2 className="text-2xl font-black text-blue-600">VendorHub</h2>
                    <p className="text-xs font-bold text-slate-400">Official Partner</p>
                </div>
                
                <nav className="flex-1 space-y-2">
                    <div className="flex items-center gap-3 p-4 bg-blue-50 text-blue-600 rounded-2xl font-bold">
                        <TrendingUp size={20}/> Overview
                    </div>
                </nav>

                <button onClick={handleLogout} className="flex items-center gap-3 p-4 text-red-500 font-bold hover:bg-red-50 rounded-2xl transition-all">
                    <LogOut size={20}/> Sign Out
                </button>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-6 md:p-12 overflow-y-auto">
                <header className="flex justify-between items-start mb-12">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900">Welcome, {vendor.name}</h1>
                        <p className="text-slate-500 font-bold mt-1 flex items-center gap-2">
                            <MapPin size={16}/> {vendor.location} — {vendor.skill_category}
                        </p>
                    </div>
                    <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm px-4 py-2 text-sm font-black">
                        Partner ID: #{vendor.id}
                    </div>
                </header>

                {/* Analytics Section */}
                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-blue-600 rounded-[2.5rem] p-10 text-white shadow-xl shadow-blue-200">
                        <ShoppingCart size={40} className="mb-6 opacity-50" />
                        <h3 className="text-6xl font-black mb-2">{vendor.order_clicks}</h3>
                        <p className="text-xl font-bold opacity-80">Total Order Clicks</p>
                        <p className="mt-4 text-xs font-medium bg-blue-500/30 inline-block px-3 py-1 rounded-full">
                            From local students near {vendor.location}
                        </p>
                    </div>

                    <div className="bg-white rounded-[2.5rem] p-10 border border-slate-200">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-black text-slate-800">Inventory Status</h3>
                            <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-bold uppercase">Active</span>
                        </div>
                        <p className="text-slate-500 font-medium mb-6">
                            Update your stock and prices below to show up in the student's marketplace.
                        </p>
                    </div>
                </div>

                {/* Editor Section */}
                <div className="bg-white rounded-[2.5rem] p-8 md:p-10 border border-slate-200 shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-black text-slate-800 flex items-center gap-2">
                            <Package className="text-blue-500"/> Current Stock & Price List
                        </h3>
                        <button onClick={handleUpdate} className="bg-slate-900 text-white px-8 py-3 rounded-2xl font-black flex items-center gap-2 hover:bg-slate-800 transition-all">
                            <Save size={18}/> Save Updates
                        </button>
                    </div>
                    <textarea 
                        className="w-full h-80 p-6 bg-slate-50 border-none rounded-[1.5rem] outline-none focus:ring-2 focus:ring-blue-500 font-medium text-slate-700 leading-relaxed"
                        placeholder="e.g. 
- Raw Materials Kit: ₹499
- Professional Tools: ₹1200
- Weekly Stock Supply: ₹2000"
                        value={vendor.products_offered || ""}
                        onChange={(e) => setVendor({...vendor, products_offered: e.target.value})}
                    />
                </div>
            </div>
        </div>
    );
};

export default VendorDashboard;