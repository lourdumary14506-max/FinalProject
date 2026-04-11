import React, { useState, useEffect } from 'react';
import { 
    Users, BookOpen, MessageSquare, ShieldCheck, 
    Trash2, Plus, Edit3, MapPin, Package, 
    LogOut, ExternalLink, Phone, BarChart3, X
} from 'lucide-react';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('stats');
    const [stats, setStats] = useState({ userCount: 0, courseCount: 0, vendorCount: 0, feedbackCount: 0 });
    const [users, setUsers] = useState([]);
    const [vendors, setVendors] = useState([]);
    const [feedback, setFeedback] = useState([]);
    
    // Modal States
    const [showAddVendor, setShowAddVendor] = useState(false);
    const [editingVendor, setEditingVendor] = useState(null);
    const [viewingVendor, setViewingVendor] = useState(null);
    const [newVendor, setNewVendor] = useState({ 
        name: '', 
        email: '', 
        skill_category: 'Home Cooking', 
        location: '', 
        phone: '',
        products_offered: '' 
    });

    const adminEmail = localStorage.getItem('userEmail');

    // 1. Data Fetching Logic
    const fetchData = async () => {
        if (!adminEmail) return;
        const headers = { 'admin-email': adminEmail };
        try {
            const endpoints = [
                'http://localhost:5000/api/admin/stats',
                'http://localhost:5000/api/users',
                'http://localhost:5000/api/admin/vendors',
                'http://localhost:5000/api/admin/feedback'
            ];
            const responses = await Promise.all(endpoints.map(url => fetch(url, { headers })));
            
            for (const res of responses) { 
                if (!res.ok) throw new Error(`Fetch failed: ${res.status}`); 
            }
            
            const [s, u, v, f] = await Promise.all(responses.map(res => res.json()));
            setStats(s || {}); 
            setUsers(u || []); 
            setVendors(v || []); 
            setFeedback(f || []);
        } catch (err) { 
            console.error("Critical Load Error:", err.message); 
        }
    };

    useEffect(() => { fetchData(); }, []);

    // FIXED: Added alert feedback and error checking
    const handleAddVendor = async (e) => {
        e.preventDefault();
        if (newVendor.phone.length !== 10) {
            alert("Phone number must be exactly 10 digits.");
            return;
        }
        try {
            const res = await fetch('http://localhost:5000/api/admin/add-vendor', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json', 
                    'admin-email': adminEmail 
                },
                body: JSON.stringify(newVendor)
            });

            if (res.ok) { 
                setShowAddVendor(false); 
                await fetchData(); 
                setNewVendor({ name: '', email: '', skill_category: 'Home Cooking', location: '', phone: '', products_offered: '' });
                alert("Vendor added successfully!");
            } else {
                const errorData = await res.json();
                alert(`Error: ${errorData.error || 'Failed to add vendor'}`);
            }
        } catch (err) { 
            console.error("Add Vendor Error:", err); 
            alert("Server connection failed. Please check if the backend is running.");
        }
    };

    const handleUpdateVendor = async (e) => {
        e.preventDefault();
        if (editingVendor.phone.length !== 10) {
            alert("Phone number must be exactly 10 digits.");
            return;
        }
        try {
            const res = await fetch(`http://localhost:5000/api/admin/vendors/${editingVendor.id}`, {
                method: 'PUT',
                headers: { 
                    'Content-Type': 'application/json', 
                    'admin-email': adminEmail 
                },
                body: JSON.stringify(editingVendor)
            });
            if (res.ok) { 
                setEditingVendor(null); 
                await fetchData(); 
                alert("Vendor updated!");
            } else {
                alert("Update failed.");
            }
        } catch (err) { 
            console.error("Update Vendor Error:", err); 
        }
    };

    const handleDelete = async (type, id) => {
        if (!window.confirm("Are you sure? This action cannot be undone.")) return;
        const endpoint = type === 'user' ? `users/${id}` : (type === 'vendor' ? `admin/vendors/${id}` : `admin/feedback/${id}`);
        try {
            const res = await fetch(`http://localhost:5000/api/${endpoint}`, { 
                method: 'DELETE', 
                headers: { 'admin-email': adminEmail } 
            });
            if (res.ok) await fetchData();
        } catch (err) { 
            console.error("Delete Error:", err); 
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex font-sans">
            {/* Sidebar */}
            <div className="w-72 bg-slate-900 p-8 flex flex-col text-white sticky top-0 h-screen shadow-2xl">
                <div className="mb-12">
                    <h2 className="text-2xl font-black text-orange-500 flex items-center gap-2">
                        <ShieldCheck size={28} /> AdminHub
                    </h2>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1 italic">Enterprise Control</p>
                </div>

                <nav className="flex-1 space-y-3">
                    {[
                        { id: 'stats', label: 'Overview', icon: BarChart3 },
                        { id: 'users', label: 'Learners', icon: Users },
                        { id: 'vendors', label: 'Vendors', icon: Package },
                        { id: 'feedback', label: 'Support', icon: MessageSquare },
                    ].map((item) => (
                        <button 
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center gap-3 p-4 rounded-2xl font-bold transition-all duration-300 ${activeTab === item.id ? 'bg-orange-600 text-white shadow-lg scale-105' : 'text-slate-400 hover:bg-slate-800'}`}
                        >
                            <item.icon size={20}/> {item.label}
                        </button>
                    ))}
                </nav>

                <button onClick={() => {localStorage.clear(); window.location.href='/login'}} className="mt-auto flex items-center gap-3 p-4 text-red-400 font-bold hover:bg-red-500/10 rounded-2xl transition-all">
                    <LogOut size={20}/> Sign Out
                </button>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-12 overflow-y-auto">
                <header className="flex justify-between items-center mb-12">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 capitalize">{activeTab} Dashboard</h1>
                        <p className="text-slate-500 font-medium">Monitoring SkillLaunch Ecosystem</p>
                    </div>
                    <div className="bg-white border p-3 px-6 rounded-2xl font-bold shadow-sm flex items-center gap-3">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-slate-700">{adminEmail}</span>
                    </div>
                </header>

                {activeTab === 'stats' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-4">
                        {[
                            { label: 'Total Users', val: stats.userCount, color: 'bg-blue-600', icon: Users },
                            { label: 'Courses Live', val: stats.courseCount, color: 'bg-emerald-600', icon: BookOpen },
                            { label: 'Partner Vendors', val: stats.vendorCount, color: 'bg-orange-600', icon: Package },
                            { label: 'Feedbacks', val: stats.feedbackCount, color: 'bg-purple-600', icon: MessageSquare },
                        ].map((s, i) => (
                            <div key={i} className={`${s.color} p-8 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden group`}>
                                <s.icon size={80} className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform" />
                                <h3 className="text-5xl font-black mb-2">{s.val || 0}</h3>
                                <p className="font-bold opacity-80 uppercase text-xs tracking-widest">{s.label}</p>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'users' && (
                    <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden animate-in fade-in">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 text-slate-400 uppercase text-[10px] font-black tracking-widest">
                                <tr>
                                    <th className="px-8 py-5">Full Name</th>
                                    <th className="px-8 py-5">Email Address</th>
                                    <th className="px-8 py-5">Joined Date</th>
                                    <th className="px-8 py-5">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {users.map(u => (
                                    <tr key={u.id} className="hover:bg-slate-50 transition">
                                        <td className="px-8 py-5 font-bold text-slate-900">{u.name}</td>
                                        <td className="px-8 py-5 font-medium text-slate-600">{u.email}</td>
                                        <td className="px-8 py-5 text-slate-500 italic">{new Date(u.createdAt).toLocaleDateString()}</td>
                                        <td className="px-8 py-5">
                                            <button onClick={() => handleDelete('user', u.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-xl transition">
                                                <Trash2 size={18}/>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {activeTab === 'vendors' && (
                    <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden animate-in fade-in">
                        <div className="p-8 border-b flex justify-between items-center bg-slate-50/50">
                            <h3 className="text-xl font-black">Authorized Supply Partners</h3>
                            <button onClick={() => setShowAddVendor(true)} className="bg-orange-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-orange-700 transition transform hover:scale-105 active:scale-95">
                                <Plus size={18}/> Add Partner
                            </button>
                        </div>
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 text-slate-400 uppercase text-[10px] font-black tracking-widest">
                                <tr>
                                    <th className="px-8 py-5">Vendor</th>
                                    <th className="px-8 py-5">Category</th>
                                    <th className="px-8 py-5">Location</th>
                                    <th className="px-8 py-5">Clicks</th>
                                    <th className="px-8 py-5">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {vendors.map(v => (
                                    <tr key={v.id} className="hover:bg-slate-50 transition">
                                        <td className="px-8 py-5 font-bold text-slate-900">{v.name}</td>
                                        <td className="px-8 py-5"><span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-[10px] font-black uppercase">{v.skill_category}</span></td>
                                        <td className="px-8 py-5 text-slate-500 font-medium">{v.location}</td>
                                        <td className="px-8 py-5 font-black text-slate-700">{v.order_clicks}</td>
                                        <td className="px-6 py-4 flex gap-2">
                                            <button onClick={() => setViewingVendor(v)} className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg font-bold text-sm">View</button>
                                            <button onClick={() => setEditingVendor(v)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg font-bold text-sm">Edit</button>
                                            <button onClick={() => handleDelete('vendor', v.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 size={16}/></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {activeTab === 'feedback' && (
                    <div className="space-y-4 animate-in fade-in">
                        {feedback.map(f => (
                            <div key={f.id} className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm flex justify-between items-start group">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${f.type === 'Bug Report' ? 'bg-red-100 text-red-600' : 'bg-purple-100 text-purple-600'}`}>{f.type}</span>
                                        <span className="text-yellow-500 font-black flex items-center">{'★'.repeat(f.rating)}</span>
                                        <span className="text-slate-400 text-xs font-medium">{new Date(f.createdAt).toLocaleString()}</span>
                                    </div>
                                    <p className="text-slate-900 font-bold mb-1">{f.user_email}</p>
                                    <p className="text-slate-600 font-medium leading-relaxed italic">"{f.comment}"</p>
                                </div>
                                <button onClick={() => handleDelete('feedback', f.id)} className="opacity-0 group-hover:opacity-100 p-3 text-red-400 hover:text-red-600 transition"><Trash2 size={20}/></button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* --- MODAL: VIEW VENDOR PROFILE --- */}
            {viewingVendor && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[101] flex items-center justify-center p-4">
                    <div className="bg-white rounded-[3rem] max-w-2xl w-full shadow-2xl overflow-hidden animate-in zoom-in duration-200">
                        <div className="bg-orange-600 p-8 text-white flex justify-between items-center">
                            <div className="flex items-center gap-4">
                                <div className="bg-white/20 p-3 rounded-2xl"><Package size={32} /></div>
                                <div>
                                    <h2 className="text-2xl font-black">{viewingVendor.name}</h2>
                                    <p className="text-orange-100 font-bold uppercase tracking-widest text-xs">Official Partner Details</p>
                                </div>
                            </div>
                            <button onClick={() => setViewingVendor(null)} className="p-2 hover:bg-black/10 rounded-xl"><X size={24} /></button>
                        </div>
                        <div className="p-10 space-y-6">
                            <div className="grid grid-cols-2 gap-8">
                                <div><p className="text-[10px] font-black text-slate-400 uppercase mb-1">Skill Set</p><p className="text-lg font-bold text-slate-800">{viewingVendor.skill_category}</p></div>
                                <div><p className="text-[10px] font-black text-slate-400 uppercase mb-1">City Hub</p><p className="text-lg font-bold text-slate-800 flex items-center gap-2"><MapPin size={18} className="text-orange-500" /> {viewingVendor.location}</p></div>
                            </div>
                            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex items-center justify-between">
                                <div><p className="text-[10px] font-black text-slate-400 uppercase mb-1">Market Clicks</p><p className="text-3xl font-black text-slate-900">{viewingVendor.order_clicks}</p></div>
                                <div className="text-right"><p className="text-[10px] font-black text-slate-400 uppercase mb-1">Phone</p><p className="text-lg font-black text-blue-600">{viewingVendor.phone || 'Not provided'}</p></div>
                            </div>
                            <div>
                                <h4 className="text-xs font-black text-slate-400 uppercase mb-3">Inventory Pricing</h4>
                                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 max-h-40 overflow-y-auto">
                                    <pre className="whitespace-pre-wrap font-medium text-slate-600 font-sans text-sm">{viewingVendor.products_offered || "No items listed."}</pre>
                                </div>
                            </div>
                            <button onClick={() => setViewingVendor(null)} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black hover:bg-slate-800 transition">Close View</button>
                        </div>
                    </div>
                </div>
            )}

            {/* --- MODAL: EDIT VENDOR --- */}
            {editingVendor && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[101] flex items-center justify-center p-4">
                    <form onSubmit={handleUpdateVendor} className="bg-white p-10 rounded-[3rem] w-[500px] shadow-2xl animate-in zoom-in duration-200">
                        <h2 className="text-3xl font-black mb-6 text-slate-900">Modify Partner</h2>
                        <div className="space-y-4 overflow-y-auto max-h-[60vh] pr-2">
                            <div className="space-y-1">
                                <label className="text-xs font-black text-slate-400 uppercase ml-2">Display Name</label>
                                <input className="w-full p-4 bg-slate-50 rounded-2xl outline-none border focus:border-blue-500 font-bold" value={editingVendor.name} onChange={e => setEditingVendor({...editingVendor, name: e.target.value})} />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-black text-slate-400 uppercase ml-2">Phone Contact</label>
                                <input 
                                    className="w-full p-4 bg-slate-50 rounded-2xl outline-none border focus:border-blue-500 font-bold" 
                                    maxLength="10"
                                    placeholder="10-digit number"
                                    value={editingVendor.phone || ""} 
                                    onChange={e => {
                                        const val = e.target.value.replace(/\D/g, '');
                                        if (val.length <= 10) setEditingVendor({...editingVendor, phone: val});
                                    }} 
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-black text-slate-400 uppercase ml-2">Category</label>
                                <select className="w-full p-4 bg-slate-50 rounded-2xl outline-none border focus:border-blue-500 font-bold" value={editingVendor.skill_category} onChange={e => setEditingVendor({...editingVendor, skill_category: e.target.value})}>
                                    {['Home Cooking', 'Baking', 'Urban Gardening', 'Soap Making', 'Candle Making', 'Embroidery', 'Jewellery Making'].map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                </select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-black text-slate-400 uppercase ml-2">Inventory Details</label>
                                <textarea 
                                    className="w-full p-4 bg-slate-50 rounded-2xl outline-none border focus:border-blue-500 font-medium" 
                                    value={editingVendor.products_offered || ""} 
                                    rows="3"
                                    placeholder="Products and pricing..."
                                    onChange={e => setEditingVendor({...editingVendor, products_offered: e.target.value})} 
                                />
                            </div>
                        </div>
                        <div className="flex gap-4 mt-8">
                            <button type="button" onClick={() => setEditingVendor(null)} className="flex-1 p-4 font-bold text-slate-500">Discard</button>
                            <button type="submit" className="flex-1 p-4 bg-blue-600 text-white rounded-2xl font-black shadow-lg shadow-blue-200">Save Changes</button>
                        </div>
                    </form>
                </div>
            )}

            {/* --- MODAL: ADD VENDOR --- */}
            {showAddVendor && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[101] flex items-center justify-center p-4">
                    <form onSubmit={handleAddVendor} className="bg-white p-10 rounded-[3rem] w-[500px] shadow-2xl animate-in zoom-in duration-200">
                        <h2 className="text-3xl font-black mb-6 text-slate-900">New Registration</h2>
                        <div className="space-y-4 overflow-y-auto max-h-[60vh] pr-2">
                            <input className="w-full p-4 bg-slate-50 rounded-2xl outline-none border focus:border-orange-500 font-bold" placeholder="Vendor Business Name" required value={newVendor.name} onChange={e => setNewVendor({...newVendor, name: e.target.value})} />
                            <input className="w-full p-4 bg-slate-50 rounded-2xl outline-none border focus:border-orange-500 font-bold" placeholder="Email ID" required type="email" value={newVendor.email} onChange={e => setNewVendor({...newVendor, email: e.target.value})} />
                            <select className="w-full p-4 bg-slate-50 rounded-2xl outline-none border focus:border-orange-500 font-bold" value={newVendor.skill_category} onChange={e => setNewVendor({...newVendor, skill_category: e.target.value})}>
                                {['Home Cooking', 'Baking', 'Urban Gardening', 'Soap Making', 'Candle Making', 'Embroidery', 'Jewellery Making'].map(cat => <option key={cat} value={cat}>{cat}</option>)}
                            </select>
                            <input className="w-full p-4 bg-slate-50 rounded-2xl outline-none border focus:border-orange-500 font-bold" placeholder="City Location" value={newVendor.location} onChange={e => setNewVendor({...newVendor, location: e.target.value})} />
                            <input 
                                className="w-full p-4 bg-slate-50 rounded-2xl outline-none border focus:border-orange-500 font-bold" 
                                placeholder="10-digit number" 
                                maxLength="10"
                                value={newVendor.phone} 
                                onChange={e => {
                                    const val = e.target.value.replace(/\D/g, '');
                                    if (val.length <= 10) setNewVendor({...newVendor, phone: val});
                                }} 
                            />
                            <textarea 
                                className="w-full p-4 bg-slate-50 rounded-2xl outline-none border focus:border-orange-500 font-medium" 
                                placeholder="Inventory Details (e.g. Organic Flour - $10, Yeast - $2)" 
                                rows="3"
                                value={newVendor.products_offered} 
                                onChange={e => setNewVendor({...newVendor, products_offered: e.target.value})} 
                            />
                        </div>
                        <div className="flex gap-4 mt-8">
                            <button type="button" onClick={() => setShowAddVendor(false)} className="flex-1 p-4 font-bold text-slate-500">Cancel</button>
                            <button type="submit" className="flex-1 p-4 bg-orange-600 text-white rounded-2xl font-black shadow-lg shadow-orange-200">Confirm Partner</button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;