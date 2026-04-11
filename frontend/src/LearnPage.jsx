import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, ChevronRight, BookOpen, Plus, Trash2, Edit, 
  AlertCircle, CheckCircle, X, Crown 
} from 'lucide-react';

const API_BASE = "http://localhost:5000";

const LearnPage = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]); 
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeLevel, setActiveLevel] = useState('All'); 
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modals
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCourseForPro, setSelectedCourseForPro] = useState(null); 
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [courseToDelete, setCourseToDelete] = useState(null);
  const [isDeleted, setIsDeleted] = useState(false);

  // --- 1. STRICT AUTHENTICATION & ROLE CHECK ---
  // This ensures "null" or "undefined" strings in localStorage are treated as logged out
  const rawUserName = localStorage.getItem('userName');
  const isAuthenticated = rawUserName && rawUserName !== "null" && rawUserName !== "undefined";
  
  const userEmail = localStorage.getItem('userEmail') || "";
  const isAdmin = userEmail === 'admin@gmail.com';
  const isTutor = /^tutor([1-9]|[1-4][0-9]|50)@gmail\.com$/.test(userEmail) || userEmail === 'courseadder@gmail.com';
  const displayName = isAuthenticated ? rawUserName : "Learner";

  // FETCH COURSES
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/courses`);
        const data = await response.json();
        setCourses(data);
      } catch (error) {
        console.error("Fetch error:", error);
      }
    };
    fetchCourses();
  }, []);

  // --- 2. THE TRIGGER LOGIC ---
  const handleCourseClick = async (course) => {
    // A. FORCE LOGIN IF NOT AUTHENTICATED
    if (!isAuthenticated) {
      console.log("Blocking action: Redirecting guest to login.");
      navigate('/login');
      return; 
    }
    
    // B. ROLE-BASED ACCESS (Admins & Owners)
    const isOwner = userEmail === course.authorEmail;
    if (isAdmin || isOwner) {
      navigate('/player', { state: { course } });
      return;
    }
    
    // C. PAID COURSE LOGIC
    if (course.price === "Paid") {
      setSelectedCourseForPro(course);
      setIsModalOpen(true); 
    } 
    // D. FREE COURSE ENROLLMENT
    else {
      try {
        await fetch(`${API_BASE}/api/enroll`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userEmail: userEmail, courseId: course.id })
        });
        navigate('/player', { state: { course } });
      } catch (err) {
        // Fallback to player even if enrollment logging fails
        navigate('/player', { state: { course } });
      }
    }
  };

  const confirmDelete = async () => {
    if (!courseToDelete) return;
    try {
      const response = await fetch(`${API_BASE}/api/courses/${courseToDelete.id}`, { 
        method: 'DELETE',
        headers: { 'user-email': userEmail } 
      });
      if (response.ok) {
        setIsDeleted(true);
        setTimeout(() => {
          setCourses(courses.filter(c => c.id !== courseToDelete.id));
          setShowDeleteModal(false);
          setCourseToDelete(null);
          setIsDeleted(false);
        }, 1200);
      }
    } catch (err) {
      alert("Delete failed");
    }
  };

  // --- 3. FILTERING LOGIC ---
  const filteredCourses = courses.filter((course) => {
    const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
    const targetPrice = activeLevel === 'Pro' ? 'Paid' : activeLevel;
    const matchesLevel = activeLevel === 'All' || course.price === targetPrice;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesLevel && matchesSearch;
  });

  return (
    <div className="h-screen bg-gray-50 flex font-sans overflow-hidden relative">
      
      {/* DELETE MODAL */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-[5000] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => !isDeleted && setShowDeleteModal(false)}></div>
          <div className="relative bg-white w-full max-w-sm rounded-[32px] shadow-2xl p-8 text-center animate-in zoom-in duration-200">
            {!isDeleted ? (
              <>
                <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4"><AlertCircle size={32} /></div>
                <h3 className="text-xl font-black text-slate-900 mb-2">Are you sure?</h3>
                <p className="text-slate-500 text-sm mb-6">Delete <span className="font-bold text-slate-800">"{courseToDelete?.title}"</span>?</p>
                <div className="flex gap-3">
                  <button onClick={() => setShowDeleteModal(false)} className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all">Cancel</button>
                  <button onClick={confirmDelete} className="flex-1 py-3 bg-red-500 text-white rounded-2xl font-bold hover:bg-red-600 shadow-lg shadow-red-200 transition-all">Delete</button>
                </div>
              </>
            ) : (
              <div className="py-4 flex flex-col items-center">
                <div className="w-16 h-16 bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-4"><CheckCircle size={32} /></div>
                <h3 className="text-xl font-black text-slate-900">Deleted!</h3>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PRO MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[4500] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-md rounded-[40px] shadow-2xl p-10 flex flex-col items-center text-center animate-in zoom-in duration-300">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 text-gray-400 hover:text-black"><X size={24}/></button>
            <div className="bg-amber-100 p-5 rounded-[2rem] mb-6"><Crown size={48} className="text-amber-500 fill-amber-500"/></div>
            <h3 className="text-3xl font-black mb-2 text-slate-900">Unlock Pro</h3>
            <p className="text-slate-500 mb-8 font-medium">Get unlimited access to <span className="font-bold text-slate-800">{selectedCourseForPro?.title}</span> and earn your certification.</p>
            <button 
              onClick={() => navigate('/pro-payment', { state: { course: selectedCourseForPro } })} 
              className="w-full py-4 bg-green-600 text-white rounded-2xl font-black shadow-lg hover:bg-green-700 transition-all"
            >
              Get Pro Access
            </button>
          </div>
        </div>
      )}

      {/* SIDEBAR */}
      <aside className="w-72 bg-white border-r border-gray-200 hidden lg:flex flex-col h-full shrink-0">
        <div className="p-6 flex-1 overflow-y-auto">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><BookOpen size={24} className="text-green-600" />Categories</h2>
          <nav className="space-y-1">
            {["All", "Culinary Arts", "Handicrafts", "Home Services"].map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(cat)} className={`w-full text-left px-4 py-3 rounded-xl transition-all flex items-center justify-between ${activeCategory === cat ? "bg-green-600 text-white shadow-lg" : "text-gray-600 hover:bg-green-50"}`}>
                {cat}<ChevronRight size={16} />
              </button>
            ))}
          </nav>
        </div>
      </aside>

      <main className="flex-1 h-full overflow-y-auto p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center mb-10 gap-6">
            <div>
              <h1 className="text-4xl font-black text-slate-900">Explore Skills</h1>
              <p className="text-gray-500 font-medium">Welcome back, {displayName}.</p>
            </div>
            <div className="relative">
              <Search className="absolute left-4 top-4 text-gray-400" size={20} />
              <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search lessons..." className="w-full md:w-96 pl-12 pr-4 py-4 rounded-2xl border bg-white outline-none focus:ring-2 focus:ring-green-500/20 shadow-sm" />
            </div>
          </div>

          {/* LEVEL TABS */}
          <div className="flex items-center gap-3 mb-8 overflow-x-auto pb-2 scrollbar-hide">
            {["All", "Free", "Pro"].map((level) => (
              <button key={level} onClick={() => setActiveLevel(level)} className={`px-6 py-2 rounded-full text-sm font-bold border transition-all ${activeLevel === level ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-600 border-slate-200"}`}>
                {level}
              </button>
            ))}
          </div>

          {/* COURSE GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 pb-24">
            {filteredCourses.map((course) => {
              const isOwner = userEmail === course.authorEmail;
              const canEdit = isAdmin || isOwner;

              return (
                <div key={course.id} className="bg-white rounded-[32px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all group relative">
                  
                  {canEdit && (
                    <div className="absolute top-4 left-4 z-10 flex gap-2">
                      <button onClick={(e) => { e.stopPropagation(); navigate('/add-course', { state: { editCourse: course } }); }} className="p-2 bg-white rounded-full text-blue-600 shadow-md hover:scale-110 transition-transform"><Edit size={18} /></button>
                      <button onClick={(e) => { e.stopPropagation(); setCourseToDelete(course); setShowDeleteModal(true); }} className="p-2 bg-white rounded-full text-red-600 shadow-md hover:scale-110 transition-transform"><Trash2 size={18} /></button>
                    </div>
                  )}

                  <div className="relative aspect-video">
                    <img 
                        src={course.image ? `${API_BASE}${course.image}` : "https://via.placeholder.com/400x225"} 
                        alt={course.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <div className={`absolute bottom-4 right-4 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest text-white ${course.price === 'Free' ? 'bg-green-500' : 'bg-amber-500'}`}>
                      {course.price}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-6 line-clamp-2 h-14">{course.title}</h3>
                    <button 
                      onClick={() => handleCourseClick(course)} 
                      className={`w-full py-3.5 rounded-xl font-bold transition-all ${isOwner ? 'bg-blue-600 text-white' : 'bg-slate-900 text-white hover:bg-black'}`}
                    >
                      {isOwner ? "Manage Course" : (course.price === "Paid" ? "Unlock Pro" : "Start Learning")}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* FLOATING ACTION */}
      {(isAdmin || isTutor) && (
        <button 
          onClick={() => {
            if (!isAuthenticated) return navigate('/login');
            navigate('/add-course');
          }} 
          className="fixed bottom-10 right-10 bg-green-600 text-white p-5 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center gap-2 z-50"
        >
          <Plus size={24} /> <span className="font-bold">Create Course</span>
        </button>
      )}
    </div>
  );
};

export default LearnPage;