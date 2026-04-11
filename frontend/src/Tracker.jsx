import React, { useState, useMemo, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  Calendar as CalendarIcon, 
  ArrowUpRight, 
  ArrowDownRight, 
  X, 
  LayoutGrid,
  TrendingUp,
  ChevronRight
} from 'lucide-react';

const Tracker = () => {
  // --- 1. STRICT DATE CONSTRAINT ---
  // Using 'en-CA' ensures YYYY-MM-DD format based on local time
  const today = new Date().toLocaleDateString('en-CA');

  // --- 2. PERSISTENCE LOGIC ---
  const [entries, setEntries] = useState(() => {
    const savedEntries = localStorage.getItem('tracker_entries');
    return savedEntries ? JSON.parse(savedEntries) : [];
  });

  const [selectedMonth, setSelectedMonth] = useState(null);
  const [formData, setFormData] = useState({ 
    type: 'Income', 
    amount: '', 
    note: '', 
    date: today 
  });

  useEffect(() => {
    localStorage.setItem('tracker_entries', JSON.stringify(entries));
  }, [entries]);

  // --- 3. CORE LOGIC: GROUPING AND TOTALS ---
  const { groupedData, totalLifetimeProfit } = useMemo(() => {
    const groups = {};
    let lifetimeProfit = 0;

    entries.forEach(entry => {
      const date = new Date(entry.date);
      const year = date.getFullYear();
      const month = date.toLocaleString('default', { month: 'long' });
      const amt = Number(entry.amount);

      if (!groups[year]) groups[year] = {};
      if (!groups[year][month]) {
        groups[year][month] = { income: 0, expense: 0, transactions: [] };
      }

      if (entry.type === 'Income') {
        groups[year][month].income += amt;
        lifetimeProfit += amt;
      } else {
        groups[year][month].expense += amt;
        lifetimeProfit -= amt;
      }
      groups[year][month].transactions.push(entry);
    });

    return { groupedData: groups, totalLifetimeProfit: lifetimeProfit };
  }, [entries]);

  // Auto-close sidebar if month becomes empty
  useEffect(() => {
    if (selectedMonth) {
      const { year, month } = selectedMonth;
      if (!groupedData[year] || !groupedData[year][month]) {
        setSelectedMonth(null);
      }
    }
  }, [groupedData, selectedMonth]);

  // --- 4. ACTIONS & VALIDATION ---
  const handleDateChange = (e) => {
    const selectedDate = e.target.value;
    // Hard check: if manually typed or bypassed, reset to today
    if (selectedDate > today) {
      alert("Future dates are not allowed!");
      setFormData({ ...formData, date: today });
    } else {
      setFormData({ ...formData, date: selectedDate });
    }
  };

  const addEntry = (e) => {
    e.preventDefault();
    
    // Safety: Final block before adding to state
    if (!formData.amount || !formData.note || formData.date > today) {
        return;
    }

    setEntries([{ ...formData, id: Date.now() }, ...entries]);
    
    // Reset form but keep the date as today
    setFormData({ 
        type: 'Income', 
        amount: '', 
        note: '', 
        date: today 
    });
  };

  const deleteEntry = (id) => {
    setEntries(prevEntries => prevEntries.filter(e => e.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] font-sans text-slate-900">
      <div className="max-w-7xl mx-auto p-4 md:p-10">
        
        {/* Top Header: Lifetime Profit */}
        <header className="flex flex-col md:flex-row justify-between items-center mb-10 bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200">
          <div>
            <p className="text-slate-400 text-xs font-black uppercase tracking-[0.2em] mb-1">Lifetime Net Earnings</p>
            <h1 className="text-5xl font-black text-slate-900 flex items-center gap-3">
              ₹{totalLifetimeProfit.toLocaleString('en-IN')}
              <TrendingUp className="text-indigo-600" size={32} />
            </h1>
          </div>
          <div className="mt-6 md:mt-0 flex gap-4">
            <div className="text-right">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Total Entries</p>
              <p className="font-black text-xl">{entries.length}</p>
            </div>
            <div className="h-10 w-[1px] bg-slate-200 mx-2"></div>
            <div className="text-right text-indigo-600">
              <p className="text-[10px] font-bold uppercase">Status</p>
              <p className="font-black text-xl">Active</p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* 1. Add Entry Form */}
          <div className="lg:col-span-4">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/50 sticky top-10 border border-white">
              <h3 className="text-xl font-black mb-6 flex items-center gap-2">
                <Plus className="text-indigo-600" size={20}/> Quick Entry
              </h3>
              <form onSubmit={addEntry} className="space-y-4">
                <div className="flex p-1 bg-slate-100 rounded-2xl">
                  {['Income', 'Expense'].map(t => (
                    <button key={t} type="button" onClick={() => setFormData({...formData, type: t})}
                      className={`flex-1 py-3 rounded-xl font-bold text-xs transition-all ${formData.type === t ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-400'}`}>
                      {t}
                    </button>
                  ))}
                </div>
                <input type="text" placeholder="Transaction Note" required className="w-full p-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-indigo-500/20 outline-none" value={formData.note} onChange={(e) => setFormData({...formData, note: e.target.value})} />
                <input type="number" placeholder="Amount (₹)" required className="w-full p-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-indigo-500/20 outline-none" value={formData.amount} onChange={(e) => setFormData({...formData, amount: e.target.value})} />
                
                {/* Updated Date Input with HARD MAX CONSTRAINT */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-2">Date (Current or Past Only)</label>
                  <input 
                    type="date" 
                    max={today}
                    className={`w-full p-4 rounded-2xl bg-slate-50 border-none ring-1 transition-all outline-none ${formData.date > today ? 'ring-rose-500 bg-rose-50' : 'ring-slate-200 focus:ring-2 focus:ring-indigo-500/20'}`} 
                    value={formData.date} 
                    onChange={handleDateChange} 
                  />
                </div>
                
                <button 
                  type="submit" 
                  disabled={formData.date > today}
                  className={`w-full py-4 rounded-2xl font-black transition-all shadow-lg active:scale-95 ${formData.date > today ? 'bg-slate-300 cursor-not-allowed text-slate-500' : 'bg-slate-900 text-white hover:bg-indigo-600'}`}
                >
                  Post Record
                </button>
              </form>
            </div>
          </div>

          {/* 2. Calendar Archive View */}
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 mb-6 px-2">
              <LayoutGrid className="text-indigo-600" size={24} />
              <h3 className="text-2xl font-black text-slate-800">Monthly Archives</h3>
            </div>

            {entries.length === 0 ? (
              <div className="bg-white rounded-[2.5rem] p-20 text-center border-2 border-dashed border-slate-200">
                <CalendarIcon size={48} className="mx-auto mb-4 text-slate-200" />
                <p className="text-slate-400 font-bold">No records found. Post a transaction to begin.</p>
              </div>
            ) : (
              Object.keys(groupedData).sort((a, b) => b - a).map(year => (
                <div key={year} className="mb-10">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="h-[2px] flex-1 bg-slate-200"></span>
                    <span className="px-6 py-2 bg-slate-900 text-white rounded-full font-black text-sm tracking-widest">{year}</span>
                    <span className="h-[2px] flex-1 bg-slate-200"></span>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {Object.keys(groupedData[year]).map(month => {
                      const data = groupedData[year][month];
                      const profit = data.income - data.expense;
                      return (
                        <button 
                          key={month}
                          onClick={() => setSelectedMonth({ year, month })}
                          className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all text-left group relative overflow-hidden"
                        >
                          <div className="flex justify-between items-start mb-4">
                            <h4 className="font-black text-xl text-slate-800">{month}</h4>
                            <ChevronRight size={18} className="text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
                          </div>
                          
                          <div className="space-y-1 mb-4">
                            <div className="flex justify-between text-[10px] font-black uppercase tracking-tighter">
                              <span className="text-emerald-500">Income</span>
                              <span className="text-rose-400">Expense</span>
                            </div>
                            <div className="flex justify-between font-bold text-xs">
                              <span>₹{data.income.toLocaleString('en-IN')}</span>
                              <span>₹{data.expense.toLocaleString('en-IN')}</span>
                            </div>
                          </div>

                          <div className={`pt-3 border-t border-slate-50 flex flex-col`}>
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Monthly Profit</span>
                            <span className={`text-lg font-black ${profit >= 0 ? 'text-indigo-600' : 'text-rose-500'}`}>
                              ₹{profit.toLocaleString('en-IN')}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* 3. Sliding Detail Drawer */}
      {selectedMonth && groupedData[selectedMonth.year]?.[selectedMonth.month] && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="w-full max-w-md bg-white h-full shadow-2xl animate-in slide-in-from-right duration-500 flex flex-col">
            
            <div className="p-8 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-black">{selectedMonth.month} {selectedMonth.year}</h3>
                <p className="text-slate-400 text-sm font-medium">Transaction History</p>
              </div>
              <button onClick={() => setSelectedMonth(null)} className="p-3 bg-slate-100 rounded-full hover:bg-rose-50 hover:text-rose-500 transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {groupedData[selectedMonth.year][selectedMonth.month].transactions.map(t => (
                <div key={t.id} className="flex items-center justify-between p-5 rounded-3xl bg-slate-50 border border-slate-100 group">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-2xl ${t.type === 'Income' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                      {t.type === 'Income' ? <ArrowUpRight size={20}/> : <ArrowDownRight size={20}/>}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">{t.note}</p>
                      <p className="text-[10px] font-black text-slate-400">{t.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`font-black ${t.type === 'Income' ? 'text-emerald-600' : 'text-rose-500'}`}>
                      ₹{Number(t.amount).toLocaleString('en-IN')}
                    </span>
                    <button onClick={() => deleteEntry(t.id)} className="text-slate-300 hover:text-rose-500 transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-8 bg-slate-50 border-t border-slate-200">
               <div className="flex justify-between items-center text-lg font-black">
                 <span>Net For {selectedMonth.month}</span>
                 <span className={(groupedData[selectedMonth.year][selectedMonth.month].income - groupedData[selectedMonth.year][selectedMonth.month].expense) >= 0 ? 'text-indigo-600' : 'text-rose-500'}>
                   ₹{(groupedData[selectedMonth.year][selectedMonth.month].income - groupedData[selectedMonth.year][selectedMonth.month].expense).toLocaleString('en-IN')}
                 </span>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tracker;