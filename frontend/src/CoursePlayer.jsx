import React, { useState } from 'react';
import { authFetch } from './api';
import { ChevronLeft, Play, ArrowRight, X, CheckCircle, Lock, Award } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import CertificateModal from './CertificateModal';

const CoursePlayer = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Safe data parsing for course object
  const course = location.state?.course || { 
    id: "default", 
    title: "Lesson", 
    category: "General", 
    videos: "[]", 
    quiz: "[]", 
    level: "Beginner" 
  };

  // Parse Data safely
  const videoList = JSON.parse(course.videos || "[]").filter(v => v !== null);
  const quizData = JSON.parse(course.quiz || "[]");

  // State Management
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [maxWatchedIndex, setMaxWatchedIndex] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizScore, setQuizScore] = useState(0); // Added to track human grade
  const [userAnswers, setUserAnswers] = useState({});
  const [showCertificate, setShowCertificate] = useState(false);

  // Logic: Unlock next video or unlock quiz
  const handleVideoEnded = () => {
    if (currentVideoIndex < videoList.length - 1) {
      const nextIndex = currentVideoIndex + 1;
      if (nextIndex > maxWatchedIndex) {
        setMaxWatchedIndex(nextIndex);
      }
    } else if (currentVideoIndex === videoList.length - 1) {
      setMaxWatchedIndex(videoList.length); 
    }
  };

  const isCourseComplete = maxWatchedIndex >= videoList.length;

  const getVideoSource = (url) => {
    if (!url) return null;
    return url.startsWith('http') ? url : `http://localhost:5000${url.startsWith('/') ? url : `/${url}`}`;
  };

  /**
   * QUIZ SUBMIT
   * Calculates score and sends to backend to mark completion
   */
  const handleQuizSubmit = async () => {
    const userEmail = localStorage.getItem('userEmail');
    if (!userEmail) {
      alert("Session expired. Please log in again.");
      return navigate('/login');
    }

    // 1. Calculate Score (Forgiving lowercase/spaces for a human feel)
    let correct = 0;
    quizData.forEach((item, index) => {
      if (userAnswers[index]?.toLowerCase().trim() === item.a?.toLowerCase().trim()) {
        correct++;
      }
    });
    
    const finalScore = (correct / quizData.length) * 100;
    setQuizScore(finalScore);
    setQuizFinished(true);

    // 2. TRIGGER COMPLETION: Sends POST to the backend with the score
    try {
      const response = await authFetch(`http://localhost:5000/api/complete-course`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          userEmail: userEmail, 
          courseId: course.id,
          score: finalScore // Pass the grade to the DB
        })
      });

      if (response.ok) {
        console.log("Course status & score successfully updated in database.");
      } else {
        console.error("Failed to update status. Code:", response.status);
      }
    } catch (err) {
      console.error("Network error updating progress:", err);
    }
  };

  return (
    <div className="h-screen bg-[#0F172A] flex flex-col text-white font-sans overflow-hidden">
      {/* Header */}
      <header className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-[#0F172A] z-10">
        <Link to="/learn" className="flex items-center gap-2 text-slate-400 hover:text-white transition">
          <ChevronLeft size={20}/> 
          <span className="font-bold text-xs uppercase tracking-widest">Back to Dashboard</span>
        </Link>
        <p className="text-sm font-bold truncate max-w-[300px]">{course.title}</p>
        <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center font-bold text-slate-900">
          {localStorage.getItem('userName')?.charAt(0) || "U"}
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Main Content Area */}
        <main className="flex-1 bg-black flex flex-col overflow-y-auto">
          <div className="relative aspect-video w-full bg-slate-900 shadow-2xl">
            {videoList.length > 0 ? (
              <video 
                key={videoList[currentVideoIndex]} 
                className="w-full h-full" 
                controls 
                autoPlay
                onEnded={handleVideoEnded}
                src={getVideoSource(videoList[currentVideoIndex])}
              />
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-4">
                <Play size={48} className="opacity-20" />
                <p className="font-bold">No Video Content Available</p>
              </div>
            )}
          </div>

          <div className="p-8 lg:p-12">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-green-500/20 text-green-400 text-[10px] font-black uppercase tracking-widest rounded-full border border-green-500/30">
                {course.category}
              </span>
              <span className="text-slate-500 text-sm font-medium">|</span>
              <span className="text-slate-400 text-sm font-bold uppercase tracking-tighter">
                Difficulty: {course.level}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-6 leading-tight">{course.title}</h1>
            <div className="h-1 w-20 bg-green-500 rounded-full mb-8"></div>
            <p className="text-slate-400 text-lg leading-relaxed max-w-3xl">
              Currently watching: Module {currentVideoIndex + 1}. Complete all modules to unlock the final assessment and earn your certification.
            </p>
          </div>
        </main>

        {/* Sidebar */}
        <aside className="w-80 bg-[#111827] border-l border-white/10 hidden lg:flex flex-col">
          <div className="p-8 border-b border-white/10 flex items-center justify-between">
            <h3 className="font-bold text-slate-200 uppercase tracking-widest text-xs">Course Content</h3>
            <span className="text-[10px] bg-slate-800 px-2 py-1 rounded text-slate-400 font-bold">
              {Math.min(maxWatchedIndex + 1, videoList.length)} / {videoList.length}
            </span>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {videoList.map((_, index) => {
              const isLocked = index > maxWatchedIndex;
              const isActive = index === currentVideoIndex;

              return (
                <div 
                  key={index}
                  onClick={() => !isLocked && setCurrentVideoIndex(index)}
                  className={`p-6 border-l-4 transition-all cursor-pointer flex items-start gap-4 
                    ${isActive ? 'bg-green-600/10 border-green-500' : 'border-transparent hover:bg-white/5'} 
                    ${isLocked ? 'opacity-40 cursor-not-allowed' : ''}`}
                >
                  <div className={`mt-1 rounded-full p-1 ${isActive ? 'bg-green-500 text-slate-900' : 'bg-slate-700 text-slate-400'}`}>
                    {isLocked ? <Lock size={12} /> : <Play size={12} fill={!isLocked ? "currentColor" : "none"} />}
                  </div>
                  <div>
                    <p className={`text-sm font-bold ${isActive ? 'text-green-400' : 'text-slate-300'}`}>
                      {index + 1}. {index === 0 ? "Introduction" : `Module Part ${index + 1}`}
                    </p>
                    <p className="text-[10px] text-slate-500 font-bold mt-1 uppercase">
                      {isLocked ? "Locked" : isActive ? "Now Playing" : "Completed"}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-6 bg-[#0F172A] border-t border-white/10 space-y-3">
            <button 
              disabled={!isCourseComplete}
              onClick={() => setShowQuiz(true)}
              className={`w-full py-4 rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all group
                ${isCourseComplete ? 'bg-amber-500 text-white hover:bg-amber-600 shadow-lg shadow-amber-900/20' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}
            >
              {isCourseComplete ? "Take Final Quiz" : "Unlock Quiz at End"} <ArrowRight size={16} />
            </button>

            <button 
              disabled={!quizFinished} 
              onClick={() => setShowCertificate(true)}
              className={`w-full py-4 rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all
                ${quizFinished ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}
            >
              <Award size={16} /> Get Certificate
            </button>
          </div>
        </aside>
      </div>

      {/* QUIZ MODAL */}
      {showQuiz && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/90 backdrop-blur-sm">
          <div className="bg-white text-slate-900 w-full max-w-2xl rounded-[2.5rem] p-10 shadow-2xl relative">
            <button onClick={() => setShowQuiz(false)} className="absolute top-6 right-6 text-slate-400 hover:text-slate-900 transition">
              <X size={24}/>
            </button>
            
            {!quizFinished ? (
              <>
                <h2 className="text-3xl font-black mb-2 text-slate-800">Final Assessment</h2>
                <p className="text-slate-500 mb-8 font-medium">Complete the quiz to earn your certificate.</p>
                
                <div className="space-y-8 max-h-[50vh] overflow-y-auto pr-4 custom-scrollbar">
                  {quizData.map((item, index) => (
                    <div key={index} className="space-y-3">
                      <p className="font-bold text-lg text-slate-700">{index + 1}. {item.q}</p>
                      <input 
                        className="w-full p-4 rounded-xl border-2 border-slate-100 focus:border-green-500 outline-none transition bg-slate-50"
                        placeholder="Type the correct answer..."
                        onChange={(e) => setUserAnswers({...userAnswers, [index]: e.target.value})}
                      />
                    </div>
                  ))}
                </div>

                <button 
                  onClick={handleQuizSubmit}
                  className="w-full mt-10 py-5 bg-slate-900 text-white rounded-2xl font-black text-lg hover:bg-green-600 transition-all shadow-xl active:scale-[0.98]"
                >
                  Submit Assessment
                </button>
              </>
            ) : (
              <div className="py-2">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 bg-green-100 text-green-600">
                    <CheckCircle size={32}/>
                  </div>
                  <h2 className="text-3xl font-black mb-1 text-slate-800 uppercase tracking-tight">Good Try!</h2>
                  <p className="text-slate-500 text-sm">Review your answers below before claiming your certificate.</p>
                </div>

                <div className="space-y-4 max-h-[35vh] overflow-y-auto mb-8 pr-2 border-y border-slate-100 py-4 custom-scrollbar">
                  {quizData.map((item, index) => (
                    <div key={index} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-left">
                      <p className="font-bold text-slate-800 mb-2">{index + 1}. {item.q}</p>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black">Your Answer</p>
                          <p className="font-bold text-slate-600 italic">"{userAnswers[index] || "No answer provided"}"</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-widest text-green-500 font-black">Correct Answer</p>
                          <p className="font-bold text-green-600">{item.a}</p> 
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => { 
                    setShowQuiz(false); 
                    setShowCertificate(true); 
                  }}
                  className="w-full py-5 bg-green-600 text-white rounded-2xl font-black text-lg shadow-lg hover:bg-green-700 transition-all"
                >
                  View Certificate
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* FINAL CERTIFICATE MODAL */}
      <CertificateModal 
        isOpen={showCertificate} 
        onClose={() => setShowCertificate(false)} 
        courseTitle={course.title}
        studentName={localStorage.getItem('userName')}
        score={course.savedScore || quizScore} // Updated to pass the score
      />
    </div>
  );
};

export default CoursePlayer;