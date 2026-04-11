import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, ShieldCheck, LogOut, User } from 'lucide-react';

const ProfilePage = () => {
  const navigate = useNavigate();
  const name = localStorage.getItem('userName') || "Guest User";
  const email = localStorage.getItem('userEmail') || "not-signed-in@example.com";

  // Role Logic
  const isAdmin = email === 'admin@gmail.com';
  const isTutor = /^tutor([1-9]|[1-4][0-9]|50)@gmail\.com$/.test(email) || email === 'courseadder@gmail.com';
  const isStaff = isAdmin || isTutor;

  const handleLogout = () => {
    localStorage.clear(); 
    sessionStorage.clear(); 
    window.dispatchEvent(new Event("storage")); 
    navigate('/'); 
    window.location.reload();
  };

  // --- STAFF VIEW (Tutor & Admin) ---
  if (isStaff) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-slate-200 p-8">
          <div className="flex flex-col items-center mb-6">
            <div className="w-20 h-20 bg-slate-900 text-white rounded-full flex items-center justify-center text-3xl font-bold mb-4">
              {name.charAt(0).toUpperCase()}
            </div>
            <h2 className="text-2xl font-black text-slate-800">Account Summary</h2>
            <p className="text-slate-500 text-sm font-medium uppercase tracking-widest mt-1">
              {isAdmin ? 'Administrator' : 'Official Tutor'}
            </p>
          </div>

          <div className="space-y-4">
            {/* Email Box */}
            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
              <Mail className="text-slate-400" size={20} />
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Email Address</p>
                <p className="text-slate-700 font-semibold">{email}</p>
              </div>
            </div>

            {/* Verification Box */}
            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
              <ShieldCheck className="text-green-500" size={20} />
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Security Status</p>
                <p className="text-slate-700 font-semibold">Account Verified</p>
              </div>
            </div>

            {/* Sign Out Button */}
            <button 
              onClick={handleLogout}
              className="w-full mt-4 flex items-center justify-center gap-2 px-6 py-4 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-100 active:scale-95"
            >
              <LogOut size={20} />
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- STANDARD LEARNER VIEW ---
  return (
    <div className="min-h-screen bg-slate-50/50 py-12 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        
        {/* Cover Header */}
        <div className="h-40 bg-gradient-to-r from-slate-800 to-slate-900 relative"></div>

        <div className="px-8 pb-12">
          {/* Avatar and Action Buttons */}
          <div className="relative flex justify-between items-end -mt-12 mb-8">
            <div className="relative">
              <div className="w-32 h-32 bg-slate-100 rounded-2xl border-4 border-white shadow-md flex items-center justify-center text-4xl font-semibold text-slate-600">
                {name.charAt(0).toUpperCase()}
              </div>
              <div className="absolute bottom-1 right-1 bg-green-500 w-5 h-5 rounded-full border-4 border-white"></div>
            </div>

            <div className="flex gap-3 mb-2">
              <button 
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg text-sm font-bold hover:bg-red-100 transition border border-red-100"
              >
                <LogOut size={18} />
                Sign Out
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">{name}</h1>
                <p className="text-slate-500 font-medium">Platform Member</p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50/30">
                  <Mail className="text-slate-400" size={20} />
                  <p className="text-slate-700 font-medium">{email}</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 h-fit">
              <h3 className="font-bold text-slate-900 mb-4">Account Summary</h3>
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">User Role</span>
                  <span className="font-semibold text-slate-700">Student</span>
                </div>
                <hr className="border-slate-200" />
                <button 
                  onClick={() => navigate('/enrollments')}
                  className="w-full text-blue-600 text-sm font-semibold hover:underline text-left"
                >
                  View Enrollment History
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;