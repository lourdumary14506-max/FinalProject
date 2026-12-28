import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Save, Award, ArrowLeft, CheckCircle, 
  Loader2, Video, Image as ImageIcon, Eye, Edit3, PlayCircle, BookOpen, X
} from 'lucide-react';

const API_BASE = "http://localhost:5000";

const CourseAdder = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const imageInputRef = useRef(null);
  
  const editData = location.state?.editCourse;

  // --- UI STATES ---
  const [isPreview, setIsPreview] = useState(false);
  const [activeVideoPreview, setActiveVideoPreview] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // --- FORM STATE ---
  const [formData, setFormData] = useState({
    title: '',
    category: 'Culinary Arts', // Default set to one of the three required categories
    level: 'Beginner',
    price: 'Free',
    amount: '', 
    imageFile: null,
    imagePreview: null,
    videos: [null, null, null, null, null],
    quiz: [
      { q: '', a: '' }, { q: '', a: '' }, { q: '', a: '' }, { q: '', a: '' }, { q: '', a: '' }
    ]
  });

  // --- LOAD DATA ON EDIT ---
  useEffect(() => {
    if (editData) {
      let parsedVideos = [null, null, null, null, null];
      try {
        const existingVids = typeof editData.videos === 'string' ? JSON.parse(editData.videos) : editData.videos;
        parsedVideos = [...(existingVids || []), ...Array(5).fill(null)].slice(0, 5);
      } catch (e) { console.error("Video parse error", e); }

      setFormData({
        title: editData.title || '',
        category: editData.category || 'Culinary Arts',
        level: editData.level || 'Beginner',
        price: editData.price || 'Free',
        amount: editData.amount || '',
        imageFile: null,
        imagePreview: editData.image ? `${API_BASE}${editData.image}` : null,
        videos: parsedVideos,
        quiz: typeof editData.quiz === 'string' ? JSON.parse(editData.quiz || "[]") : (editData.quiz || [])
      });
    }
  }, [editData]);

  // --- HELPERS ---
  const getVideoUrl = (vid) => {
    if (!vid) return null;
    if (vid instanceof File) return URL.createObjectURL(vid);
    return `${API_BASE}${vid}`;
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ 
        ...formData, 
        imageFile: file, 
        imagePreview: URL.createObjectURL(file) 
      });
    }
  };

  const handleLevelChange = (e) => {
    const selectedLevel = e.target.value;
    const isPaid = selectedLevel === 'Pro';
    setFormData({ 
        ...formData, 
        level: selectedLevel, 
        price: isPaid ? 'Paid' : 'Free',
        amount: isPaid ? formData.amount : '' 
    });
  };

  const handleVideoFileChange = (index, file) => {
    const newVideos = [...formData.videos];
    newVideos[index] = file;
    setFormData({ ...formData, videos: newVideos });
  };

  const handleQuizChange = (index, field, value) => {
    const newQuiz = [...formData.quiz];
    newQuiz[index][field] = value;
    setFormData({ ...formData, quiz: newQuiz });
  };

  // --- SUBMISSION ---
  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    const userEmail = localStorage.getItem('userEmail');
    if (!userEmail) return alert("Please login first");

    if (formData.price === 'Paid' && !formData.amount) {
        return alert("Please enter a rupee amount for a Paid course.");
    }

    setIsUploading(true);
    const url = editData ? `${API_BASE}/api/courses/${editData.id}` : `${API_BASE}/api/courses`;
    const dataToSend = new FormData();
    
    dataToSend.append('title', formData.title);
    dataToSend.append('category', formData.category);
    dataToSend.append('level', formData.level);
    dataToSend.append('price', formData.price);
    dataToSend.append('amount', formData.price === 'Free' ? '' : formData.amount);
    dataToSend.append('authorEmail', userEmail);
    dataToSend.append('quiz', JSON.stringify(formData.quiz));

    if (formData.imageFile) dataToSend.append('image', formData.imageFile);
    formData.videos.forEach((vid, idx) => {
      if (vid instanceof File) dataToSend.append(`video_${idx}`, vid);
    });

    const xhr = new XMLHttpRequest();
    xhr.open(editData ? 'PUT' : 'POST', url);
    xhr.setRequestHeader('Authorization', `Bearer ${localStorage.getItem('authToken')}`);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) setUploadProgress(Math.round((event.loaded / event.total) * 100));
    };

    xhr.onload = () => {
      setIsUploading(false);
      if (xhr.status >= 200 && xhr.status < 300) {
        setShowSuccess(true);
        setTimeout(() => navigate('/learn'), 1500);
      } else {
        const err = xhr.response ? JSON.parse(xhr.response) : { error: "Upload failed" };
        alert(`❌ Error: ${err.error}`);
      }
    };
    xhr.send(dataToSend);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 flex flex-col items-center">
      
      {/* Video Preview Modal */}
      {activeVideoPreview && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4">
          <button onClick={() => setActiveVideoPreview(null)} className="absolute top-6 right-6 text-white hover:scale-110 transition-transform"><X size={32}/></button>
          <div className="w-full max-w-4xl aspect-video rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-black">
            <video src={activeVideoPreview} controls autoPlay className="w-full h-full object-contain" />
          </div>
        </div>
      )}

      {/* Top Navigation Bar */}
      <div className="max-w-4xl w-full flex justify-between items-center mb-6">
        <button onClick={() => navigate('/learn')} className="flex items-center gap-2 text-slate-400 hover:text-slate-900 font-bold transition-colors">
            <ArrowLeft size={18} /> Back
        </button>
        <button 
          onClick={() => setIsPreview(!isPreview)}
          className={`flex items-center gap-2 px-6 py-2 rounded-full font-black text-sm transition-all shadow-lg active:scale-95 ${isPreview ? 'bg-slate-900 text-white' : 'bg-white text-blue-600 border border-blue-100'}`}
        >
          {isPreview ? <><Edit3 size={16}/> Back to Edit</> : <><Eye size={16}/> Preview Student View</>}
        </button>
      </div>

      <div className="max-w-4xl w-full bg-white rounded-[2.5rem] shadow-2xl p-6 md:p-10 border border-slate-100 relative overflow-hidden">
        
        {isUploading && (
            <div className="absolute inset-0 bg-white/90 backdrop-blur-sm z-50 flex flex-col items-center justify-center px-10 text-center">
                <Loader2 className="animate-spin text-green-500 mb-4" size={48} />
                <h2 className="text-2xl font-black text-slate-900 mb-2">Publishing Course...</h2>
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden max-w-md">
                    <div className="bg-green-500 h-full transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
                </div>
                <p className="mt-4 font-bold text-green-600">{uploadProgress}% Complete</p>
            </div>
        )}

        {showSuccess && (
            <div className="absolute inset-0 bg-white/95 backdrop-blur-md z-50 flex flex-col items-center justify-center">
                <CheckCircle size={80} className="text-green-500 mb-4 animate-bounce" />
                <h2 className="text-4xl font-black text-slate-900">Live!</h2>
                <p className="text-slate-500 font-bold">Your course is being updated...</p>
            </div>
        )}

        {isPreview ? (
          /* --- PREVIEW UI --- */
          <div className="animate-in fade-in duration-500">
            <div className="relative h-72 rounded-[2.5rem] overflow-hidden mb-8 bg-slate-100 group">
                {formData.imagePreview ? (
                    <img src={formData.imagePreview} alt="Thumbnail" className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-300 font-black">NO THUMBNAIL SELECTED</div>
                )}
                <div className="absolute top-6 left-6 bg-green-500 text-white px-5 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-lg">{formData.category}</div>
            </div>

            <div className="flex justify-between items-start mb-2">
                <h1 className="text-4xl font-black text-slate-900 flex-1">{formData.title || "Untitled Masterclass"}</h1>
                {formData.price === 'Paid' && formData.amount && (
                    <div className="bg-slate-900 text-white px-6 py-3 rounded-2xl flex flex-col items-end shadow-xl">
                        <span className="text-[9px] font-black uppercase tracking-widest opacity-50">Price</span>
                        <span className="text-2xl font-black text-green-400">₹{formData.amount}</span>
                    </div>
                )}
            </div>

            <div className="flex gap-3 mb-10">
                <span className="bg-blue-50 text-blue-700 px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider">{formData.level}</span>
                <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider ${formData.price === 'Free' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}`}>
                    {formData.price}
                </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                <div className="md:col-span-2 space-y-5">
                    <h3 className="font-black text-slate-900 flex items-center gap-2 text-lg"><PlayCircle size={22} className="text-blue-500"/> Curriculum Preview</h3>
                    {formData.videos.some(v => v !== null) ? (
                        formData.videos.map((vid, i) => vid && (
                            <div key={i} className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-blue-200 hover:bg-white transition-all">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center font-black text-slate-400 text-sm group-hover:text-blue-500 transition-colors">{i+1}</div>
                                    <span className="font-bold text-slate-700">Lesson {i+1}</span>
                                </div>
                                <button 
                                  onClick={() => setActiveVideoPreview(getVideoUrl(vid))}
                                  className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2 rounded-xl text-[10px] font-black hover:bg-blue-600 transition-all opacity-0 group-hover:opacity-100 shadow-xl"
                                >
                                  PLAY PREVIEW
                                </button>
                            </div>
                        ))
                    ) : <p className="text-slate-400 italic py-10 text-center border-2 border-dashed border-slate-100 rounded-3xl">No video lessons uploaded yet.</p>}
                </div>
                
                <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white h-fit sticky top-8 shadow-2xl shadow-slate-200">
                    <h3 className="font-black mb-6 flex items-center gap-2 text-amber-400 text-lg"><BookOpen size={20}/> Quiz Content</h3>
                    <div className="space-y-4 mb-10">
                        {formData.quiz.filter(q => q.q !== '').map((q, i) => (
                            <div key={i} className="text-[11px] text-slate-300 leading-relaxed bg-slate-800/50 p-3 rounded-xl border-l-2 border-amber-500">
                              <span className="text-slate-500 block mb-1">Question {i+1}</span>
                              {q.q}
                            </div>
                        ))}
                        {formData.quiz.filter(q => q.q !== '').length === 0 && <p className="text-slate-500 text-xs italic">No quiz questions added.</p>}
                    </div>
                    <button onClick={handleSubmit} className="w-full py-4 bg-green-500 rounded-2xl font-black text-sm hover:bg-green-600 transition-all shadow-xl shadow-green-900/30 active:scale-95">PUBLISH NOW</button>
                </div>
            </div>
          </div>
        ) : (
          /* --- EDIT FORM UI --- */
          <form onSubmit={handleSubmit} className="space-y-10 animate-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-black text-slate-900 flex items-center gap-3">
              <Award className="text-green-600" size={32} /> 
              {editData ? "Refine Your Course" : "New Masterclass"}
            </h2>

            {/* Meta Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-8 rounded-[2rem] border border-slate-100">
              <div className="md:col-span-2">
                <label className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 ml-1">Course Title</label>
                <input type="text" value={formData.title} className="w-full p-4 rounded-xl border border-slate-200 mt-1 focus:ring-4 focus:ring-green-500/10 outline-none transition-all font-bold" onChange={(e) => setFormData({...formData, title: e.target.value})} placeholder="e.g. Traditional Pottery Techniques" required />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:col-span-2">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 ml-1">Category</label>
                    {/* STRICT CATEGORY SELECTION */}
                    <select className="w-full p-4 rounded-xl border border-slate-200 mt-1 outline-none bg-white font-bold" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}>
                      <option value="Culinary Arts">Culinary Arts</option>
                      <option value="Handicrafts">Handicrafts</option>
                      <option value="Home Services">Home Services</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 ml-1">Tier & Pricing</label>
                    <select className={`w-full p-4 rounded-xl border mt-1 outline-none bg-white font-black ${formData.price === 'Paid' ? 'border-amber-300 text-amber-600' : 'border-slate-200'}`} value={formData.level} onChange={handleLevelChange}>
                      <option value="Beginner">Free (Beginner)</option>
                      <option value="Intermediate">Free (Intermediate)</option>
                      <option value="Pro">Paid (Pro Tier)</option>
                    </select>
                  </div>
                  <div className={`${formData.price === 'Free' ? 'opacity-30 pointer-events-none' : 'animate-in zoom-in'}`}>
                    <label className="text-[10px] font-black uppercase tracking-[0.15em] text-amber-500 ml-1">Rupee Amount (₹)</label>
                    <input 
                        type="number" 
                        placeholder="0.00" 
                        value={formData.amount} 
                        onChange={(e) => setFormData({...formData, amount: e.target.value})}
                        className="w-full p-4 rounded-xl border border-amber-200 bg-white mt-1 outline-none font-black text-slate-900" 
                    />
                  </div>
              </div>

              <div className="md:col-span-2">
                  <input type="file" className="hidden" ref={imageInputRef} accept="image/*" onChange={handleImageChange} />
                  <button type="button" onClick={() => imageInputRef.current.click()} className={`w-full p-5 rounded-2xl border-2 border-dashed flex items-center justify-center gap-3 transition-all ${formData.imageFile ? 'border-green-500 bg-green-50 text-green-700' : 'border-slate-200 hover:border-slate-300 hover:bg-white'}`}>
                    <ImageIcon size={20} /> 
                    <span className="font-bold text-sm">{formData.imageFile ? `Replaced: ${formData.imageFile.name}` : (editData ? "Change Course Thumbnail" : "Upload Main Thumbnail")}</span>
                  </button>
              </div>
            </div>

            {/* Curriculum Section */}
            <div>
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-5 flex items-center gap-2"><Video size={18}/> Course Curriculum</h3>
                <div className="grid grid-cols-1 gap-3">
                    {formData.videos.map((vid, index) => (
                        <div key={index} className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200 hover:border-green-200 transition-all shadow-sm">
                            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-sm shrink-0">{index + 1}</div>
                            <input 
                              type="file" 
                              accept="video/*" 
                              onChange={(e) => handleVideoFileChange(index, e.target.files[0])} 
                              className="flex-1 text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-[10px] file:font-black file:bg-slate-100 file:text-slate-600 hover:file:bg-green-100 cursor-pointer" 
                            />
                            {vid && (
                                <div className="flex items-center gap-2 bg-green-50 px-3 py-1 rounded-lg border border-green-100">
                                  <CheckCircle size={14} className="text-green-600"/>
                                  <span className="text-[10px] font-black text-green-700 uppercase">{vid instanceof File ? "New" : "Existing"}</span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Quiz Section */}
            <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-2xl">
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-8 flex items-center gap-2">
                    <Award size={18} className="text-amber-500"/> Certification Exam
                </h3>
                <div className="space-y-4">
                    {formData.quiz.map((item, index) => (
                        <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input 
                                placeholder={`Question ${index + 1}`} 
                                className="p-4 rounded-xl bg-slate-800 border border-slate-700 text-sm outline-none focus:ring-2 focus:ring-amber-500/50 transition-all"
                                value={item.q}
                                onChange={(e) => handleQuizChange(index, 'q', e.target.value)}
                            />
                            <input 
                                placeholder="Correct Answer" 
                                className="p-4 rounded-xl bg-slate-800 border border-slate-700 text-sm outline-none focus:ring-2 focus:ring-green-500/50 transition-all"
                                value={item.a}
                                onChange={(e) => handleQuizChange(index, 'a', e.target.value)}
                            />
                        </div>
                    ))}
                </div>
            </div>

            <button type="submit" disabled={isUploading} className="w-full py-6 bg-green-600 text-white rounded-[1.5rem] font-black text-xl flex items-center justify-center gap-3 hover:bg-green-700 hover:shadow-2xl hover:shadow-green-200 transition-all active:scale-[0.98] disabled:opacity-50">
              <Save size={26} /> {editData ? "UPDATE MASTERCLASS" : "PUBLISH MASTERCLASS"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default CourseAdder;