import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import logo from "./assets/logo.jpg";
import { LogOut } from 'lucide-react'; 

const Navbar = () => {
  const [user, setUser] = useState(localStorage.getItem('userName'));
  const navigate = useNavigate();
  const location = useLocation(); 
  
  const userEmail = localStorage.getItem('userEmail') || "";
  
  const isAdmin = userEmail === 'admin@gmail.com';
  const isTutor = /^tutor([1-9]|[1-4][0-9]|50)@gmail\.com$/.test(userEmail) || userEmail === 'courseadder@gmail.com';
  const isVendor = /^vendor([1-9]|1[0-9]|2[0-5])@gmail\.com$/.test(userEmail);
  const isLearner = !isAdmin && !isTutor && !isVendor;

  useEffect(() => {
    const interval = setInterval(() => {
      const currentUser = localStorage.getItem('userName');
      if (!currentUser || currentUser === "null" || currentUser === "undefined") {
        setUser(null);
      } else {
        setUser(currentUser);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const getNavLinkStyle = (path) => {
    const baseStyle = "text-xl font-bold transition-all duration-200 hover:scale-105 relative pb-1";
    const activeStyle = "text-blue-600 border-b-4 border-blue-600";
    const inactiveStyle = "text-slate-800 hover:text-blue-500";
    return `${baseStyle} ${isActive(path) ? activeStyle : inactiveStyle}`;
  };

  return (
    <nav className="flex items-center justify-between px-12 py-6 bg-white border-b-2 border-slate-100 sticky top-0 z-50 shadow-sm">
      {/* LOGO: No longer points to root landing page */}
      <div className="flex items-center gap-4">
        <img src={logo} alt="Logo" className="h-12 w-12 object-contain rounded-xl" />
        <span className="text-2xl font-black text-slate-900 uppercase tracking-tighter">
          LEARN-TO-STARTUP
        </span>
      </div>

      <div className="hidden lg:flex items-center gap-10">
        {isLearner && (
          <>
            <button onClick={() => navigate('/')} className={getNavLinkStyle('/')}>Home</button>
            <button onClick={() => navigate('/learn')} className={getNavLinkStyle('/learn')}>Learn</button>
            <button onClick={() => navigate('/startup')} className={getNavLinkStyle('/startup')}>Start Up</button>
            <button onClick={() => navigate('/tracker')} className={getNavLinkStyle('/tracker')}>Tracker</button>
            <button onClick={() => navigate('/support')} className={getNavLinkStyle('/support')}>Support</button>
          </>
        )}

        {isTutor && (
          <>
            <button onClick={() => navigate('/learn')} className={getNavLinkStyle('/learn')}>Learn</button>
            <button onClick={() => navigate('/add-course')} className={getNavLinkStyle('/add-course')}>Add Course</button>
            <button onClick={() => navigate('/support')} className={getNavLinkStyle('/support')}>Support</button>
          </>
        )}

        {isAdmin && (
          <>
            <button onClick={() => navigate('/learn')} className={getNavLinkStyle('/learn')}>Learn</button>
            <button onClick={() => navigate('/add-course')} className={getNavLinkStyle('/add-course')}>Add Course</button>
            <button 
              onClick={() => navigate('/admin-dashboard')} 
              className={`text-xl font-black border-l-2 pl-10 ${isActive('/admin-dashboard') ? 'text-green-700 border-green-700' : 'text-green-600 border-transparent'}`}
            >
              Admin Dashboard
            </button>
          </>
        )}

        {isVendor && (
           <button onClick={() => navigate('/vendor-dashboard')} className={getNavLinkStyle('/vendor-dashboard')}>Dashboard</button>
        )}
      </div>

      <div className="flex items-center gap-6">
        {user ? (
          <div className="flex items-center gap-4">
            <Link to="/profile" className="flex items-center gap-3">
              <span className="text-sm font-bold text-slate-700 hidden md:block">{user}</span>
              <div className="w-10 h-10 bg-slate-900 text-white rounded-full flex items-center justify-center font-bold uppercase ring-2 ring-blue-50">
                {user.charAt(0)}
              </div>
            </Link>
            <button onClick={handleLogout} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Logout">
              <LogOut size={20} />
            </button>
          </div>
        ) : (
          <Link to="/login" className="bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-blue-600 transition-all">
            Sign In
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;