import React, { useState, useEffect } from 'react';
import { authFetch } from './api';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, CheckCircle, BookOpen, Award, TrendingUp } from 'lucide-react';

const API_BASE = "http://localhost:5000";

const Enrollment = () => {
  const [myCourses, setMyCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const userEmail = localStorage.getItem('userEmail');
  const navigate = useNavigate();

  useEffect(() => {
    if (userEmail) {
      authFetch(`${API_BASE}/api/my-enrollments/${userEmail}`)
        .then(res => res.json())
        .then(data => {
          setMyCourses(data);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [userEmail]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-indigo-600 border-opacity-50"></div>
          <p className="font-bold text-slate-400 text-sm animate-pulse">Loading your journey...</p>
        </div>
      </div>
    );
  }

  const completedCount = myCourses.filter(c => c.status === 'completed').length;

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 md:p-12 font-sans text-slate-900">
      <div className="max-w-7xl mx-auto">
        
        {/* TOP NAVIGATION & STATS */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-8">
          <div className="space-y-4">
            <button 
              onClick={() => navigate('/profile')} 
              className="flex items-center gap-2 text-slate-500 font-bold hover:text-indigo-600 transition-all group"
            >
              <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> 
              <span>Back to Profile</span>
            </button>
            <h1 className="text-5xl font-black text-slate-900 tracking-tight">
              Learning <span className="text-indigo-600">Hub</span>
            </h1>
            <p className="text-slate-500 font-medium max-w-md">
              Track your progress, resume your modules, and collect your startup certifications.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex items-center gap-5">
              <div className="bg-indigo-50 p-3 rounded-2xl text-indigo-600">
                <BookOpen size={24} />
              </div>
              <div>
                <p className="text-2xl font-black text-slate-900 leading-none">{myCourses.length}</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">Courses Enrolled</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex items-center gap-5">
              <div className="bg-green-50 p-3 rounded-2xl text-green-600">
                <TrendingUp size={24} />
              </div>
              <div>
                <p className="text-2xl font-black text-slate-900 leading-none">{completedCount}</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">Completed</p>
              </div>
            </div>
          </div>
        </div>

        {/* CONTENT GRID */}
        {myCourses.length === 0 ? (
          <div className="text-center py-32 bg-white rounded-[3.5rem] border-2 border-dashed border-slate-200">
            <div className="bg-slate-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <BookOpen size={48} className="text-slate-200" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Your shelf is empty</h2>
            <p className="text-slate-500 mb-8 font-medium">Head over to the catalog to start your first course.</p>
            <button 
              onClick={() => navigate('/learn')}
              className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black hover:bg-indigo-600 transition-all shadow-xl shadow-indigo-100"
            >
              Browse Catalog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {myCourses.map(course => (
              <div 
                key={course.id} 
                className="group bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              >
                {/* Image & Status Badge */}
                <div className="h-52 relative overflow-hidden">
                  <img 
                    src={course.image ? `${API_BASE}${course.image}` : "https://via.placeholder.com/400x200"} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    alt={course.title} 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="absolute top-5 right-5">
                    {course.status === 'completed' ? (
                      <div className="bg-green-500 text-white p-2 rounded-full shadow-lg">
                        <CheckCircle size={20} />
                      </div>
                    ) : (
                      <div className="bg-white/90 backdrop-blur-md text-slate-900 text-[10px] font-black px-3 py-1.5 rounded-full shadow-sm uppercase tracking-wider">
                        In Progress
                      </div>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <p className="text-indigo-600 text-[10px] font-black uppercase tracking-[0.2em] mb-3">
                    {course.category}
                  </p>
                  <h3 className="text-xl font-bold mb-8 text-slate-900 leading-snug h-14 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                    {course.title}
                  </h3>
                  
                  <div className="flex flex-col gap-3">
                    {course.status === 'completed' ? (
                      <>
                        <div className="flex flex-col items-center justify-center gap-1 py-4 bg-green-50 text-green-700 rounded-2xl font-black text-xs border border-green-100">
                          <div className="flex items-center gap-2">
                            <Award size={18}/> 
                            <span>COURSE COMPLETED</span>
                          </div>
                          {/* Showing the grade if available */}
                          {course.score >= 60 && (
                             <span className="text-[9px] opacity-70 uppercase tracking-widest">Achieved Grade</span>
                          )}
                        </div>
                        
                        {/* UPDATE: Passing savedScore to the Player */}
                        <button 
                          onClick={() => navigate('/player', { 
                            state: { 
                              course: { ...course, savedScore: course.score } 
                            } 
                          })}
                          className="w-full py-2 text-slate-400 font-bold text-xs hover:text-slate-900 transition-colors flex items-center justify-center gap-2"
                        >
                          Review Lessons & Certificate
                        </button>
                      </>
                    ) : (
                      <button 
                        onClick={() => navigate('/player', { state: { course } })}
                        className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-xs flex items-center justify-center gap-3 hover:bg-indigo-600 shadow-lg shadow-indigo-100 transition-all active:scale-95"
                      >
                        <Play size={16} fill="white"/> RESUME MODULES
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Enrollment;