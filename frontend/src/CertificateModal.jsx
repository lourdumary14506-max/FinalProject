import React, { useRef } from 'react';
import { Download, X, Award, ShieldCheck, Star } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const CertificateModal = ({ isOpen, onClose, courseTitle, studentName, score }) => {
  const certificateRef = useRef(null);

  if (!isOpen) return null;

  // --- HUMAN LOGIC: GRADE CALCULATION ---
  let grade = null;
  let isExcellence = false;

  // We only show grades for 60% and above
  if (score >= 90) { grade = "Grade A+"; isExcellence = true; }
  else if (score >= 80) { grade = "Grade A"; isExcellence = true; }
  else if (score >= 70) { grade = "Grade B"; isExcellence = true; }
  else if (score >= 60) { grade = "Grade C"; isExcellence = true; }

  // PDF Download Logic
  const handleDownloadPDF = async () => {
    const element = certificateRef.current;
    if (!element) return;

    const canvas = await html2canvas(element, {
      scale: 2, 
      useCORS: true,
      logging: false,
    });

    const imgData = canvas.toDataURL('image/png');
    
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4',
    });

    pdf.addImage(imgData, 'PNG', 0, 0, 297, 210);
    pdf.save(`Certificate-${studentName || 'Learner'}.pdf`);
  };

  const getInitials = (str) => str ? str.substring(0, 2).toUpperCase() : "SL";
  const certId = `${getInitials(courseTitle)}-${studentName?.length || 0}${score || 0}-99`;

  return (
    <div className="fixed inset-0 z-[6000] flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-md overflow-y-auto">
      
      <style dangerouslySetInnerHTML={{ __html: `
        .cert-canvas {
          width: 297mm;
          height: 210mm;
          background: white;
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        @media (max-width: 300mm) {
          .cert-canvas { transform: scale(0.6); }
        }
        @media (max-width: 200mm) {
          .cert-canvas { transform: scale(0.4); }
        }
      `}} />

      <div className="relative">
        <button 
          onClick={onClose} 
          className="fixed top-6 right-6 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all z-[7000]"
        >
          <X size={28}/>
        </button>

        <div ref={certificateRef} className="cert-canvas shadow-2xl rounded-sm overflow-hidden">
          {/* Ornamental Border - Changes color based on Excellence */}
          <div className={`absolute inset-8 border-[12px] border-double ${isExcellence ? 'border-amber-500/40' : 'border-slate-900'} pointer-events-none`}></div>
          
          <div className="p-20 text-center flex flex-col h-full justify-between relative">
            <Award size={120} className="text-amber-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.05]" />

            <div className="space-y-4">
              <h4 className="uppercase tracking-[0.5em] text-slate-400 font-black text-sm">
                {isExcellence ? "Official Certificate of Excellence" : "Official Certificate of Completion"}
              </h4>
              <div className={`h-1 w-24 ${isExcellence ? 'bg-amber-500' : 'bg-slate-900'} mx-auto`}></div>
            </div>

            <div className="space-y-4">
              <p className="font-serif italic text-slate-500 text-2xl">This is to certify that</p>
              <h2 className="text-7xl font-serif font-black text-slate-900 px-10 border-b-4 border-slate-100 inline-block pb-4">
                {studentName || "Valued Learner"}
              </h2>
              <p className="font-serif italic text-slate-500 text-2xl">
                has successfully completed all professional requirements for
              </p>
              <h1 className="text-5xl font-black text-green-700 uppercase tracking-tight">
                {courseTitle}
              </h1>

              {/* GRADE BADGE: Only shows for Grade C and above */}
              {isExcellence && (
                <div className="mt-4 flex flex-col items-center">
                    <div className="flex items-center gap-2 bg-amber-50 text-amber-700 px-6 py-2 rounded-full border border-amber-200 shadow-sm">
                        <Star size={20} fill="currentColor" />
                        <span className="text-2xl font-black uppercase tracking-widest">{grade}</span>
                        <Star size={20} fill="currentColor" />
                    </div>
                </div>
              )}
            </div>

            <div className="flex justify-between items-end px-12 pb-4">
              <div className="text-center relative">
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-32 opacity-80">
                   <svg viewBox="0 0 100 40" className="w-full h-auto text-blue-800 italic">
                      <text x="0" y="30" style={{fontFamily: 'cursive', fontSize: '25px'}}>Director</text>
                   </svg>
                </div>
                <div className="w-48 h-px bg-slate-400 mb-3"></div>
                <p className="text-xs font-black uppercase text-slate-500 tracking-widest">SkillLaunch Director</p>
              </div>

              <div className="flex flex-col items-center">
                  <div className={`p-3 border-2 rounded-full mb-2 ${isExcellence ? 'border-amber-600/30' : 'border-blue-600/30'}`}>
                    <ShieldCheck size={32} className={isExcellence ? 'text-amber-600' : 'text-blue-600'} />
                  </div>
                  <p className="text-[10px] font-black text-slate-900 tracking-tighter uppercase bg-slate-100 px-3 py-1 rounded">
                    VERIFIED ID: SL-{certId}
                  </p>
              </div>

              <div className="text-center">
                <p className="text-lg font-serif italic text-slate-700 mb-1">
                  {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
                <div className="w-48 h-px bg-slate-400 mb-3"></div>
                <p className="text-xs font-black uppercase text-slate-500 tracking-widest">Date of Issue</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-center pb-10">
          <button 
            onClick={handleDownloadPDF} 
            className={`flex items-center gap-3 px-10 py-4 text-white rounded-full font-black text-lg transition-all shadow-2xl hover:scale-105 active:scale-95 ${isExcellence ? 'bg-amber-600 hover:bg-amber-700' : 'bg-green-600 hover:bg-green-700'}`}
          >
            <Download size={22}/> Download {isExcellence ? 'Excellence' : 'Completion'} PDF
          </button>
        </div>
      </div>
    </div>
  );
};

export default CertificateModal;