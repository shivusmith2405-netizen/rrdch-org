import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Star, Send, CheckCircle2, ShieldCheck, HeartPulse, Sparkles } from 'lucide-react';

const Feedback = () => {
  const [submitted, setSubmitted] = useState(false);
  const [rating, setRating] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12 py-12">
      <header className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-50 border border-cyan-100 text-[10px] font-bold text-cyan-700 tracking-[0.2em] uppercase mb-2 shadow-sm">
          <MessageSquare size={12} /> Institutional Dialogue
        </div>
        <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight leading-none">Feedback & Insights</h1>
        <p className="text-slate-500 font-medium max-w-xl mx-auto leading-relaxed">Help us enhance the RRDCH ecosystem with your observations and clinical experiences.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
        {/* Help Column */}
        <div className="lg:col-span-2 space-y-6">
           <div className="glass-card p-8 bg-gradient-to-br from-cyan-600 to-teal-700 text-white relative overflow-hidden">
             <div className="absolute -right-4 -bottom-4 opacity-10">
               <HeartPulse size={120} />
             </div>
             <h3 className="text-2xl font-bold mb-4">Patient Priority</h3>
             <p className="text-white/80 text-sm leading-relaxed mb-6">Your feedback directly impacts our patient care protocols and academic curriculum updates.</p>
             <div className="space-y-4">
               {[
                 { label: "Clinical Standards", icon: <ShieldCheck size={16} /> },
                 { label: "Institutional Growth", icon: <Sparkles size={16} /> },
               ].map((item, i) => (
                 <div key={i} className="flex items-center gap-3 bg-white/10 px-4 py-3 rounded-xl backdrop-blur-md border border-white/10">
                   {item.icon}
                   <span className="text-xs font-bold uppercase tracking-widest">{item.label}</span>
                 </div>
               ))}
             </div>
           </div>

           <div className="medical-glass p-8 rounded-3xl border border-slate-100">
             <h4 className="font-bold text-slate-800 mb-2">Anonymous Reporting</h4>
             <p className="text-xs text-slate-500 leading-relaxed">All submissions are processed through our secure, encrypted institutional bridge to ensure data privacy.</p>
           </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-3 medical-glass p-1 p-md-2 rounded-[2.5rem] border border-white/60 shadow-2xl relative overflow-hidden">
          <div className="bg-white/40 p-10 rounded-[2rem]">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Identity Type</label>
                  <select className="w-full px-5 py-4 rounded-2xl bg-white border border-slate-100 focus:ring-2 focus:ring-cyan-500 outline-none text-sm font-medium transition-all shadow-sm">
                    <option>General Patient</option>
                    <option>Enrolled Student</option>
                    <option>Research Scholar</option>
                    <option>Institutional Alumni</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Department</label>
                  <select className="w-full px-5 py-4 rounded-2xl bg-white border border-slate-100 focus:ring-2 focus:ring-cyan-500 outline-none text-sm font-medium transition-all shadow-sm">
                    <option>General Dentistry</option>
                    <option>Oral Surgery</option>
                    <option>Academic Affairs</option>
                    <option>Hostel/Facilities</option>
                  </select>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Institutional Rating</label>
                <div className="flex gap-3">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button 
                      key={s} 
                      type="button" 
                      onClick={() => setRating(s)}
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                        rating >= s 
                        ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30' 
                        : 'bg-white text-slate-400 border border-slate-100 hover:border-cyan-200'
                      }`}
                    >
                      <Star size={18} fill={rating >= s ? "currentColor" : "none"} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Your Narrative</label>
                <textarea 
                  placeholder="Describe your Experience at RRDCH..." 
                  className="w-full px-6 py-5 rounded-2xl bg-white border border-slate-100 focus:ring-2 focus:ring-cyan-500 outline-none text-sm font-medium h-44 resize-none shadow-sm"
                  required 
                />
              </div>

              <button type="submit" className="w-full py-5 btn-primary flex items-center justify-center gap-3 text-xs tracking-[0.2em] font-bold uppercase shadow-2xl">
                Submit Feedback <Send size={16} />
              </button>
            </form>

            <AnimatePresence>
              {submitted && (
                <motion.div 
                  initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
                  animate={{ opacity: 1, backdropFilter: "blur(12px)" }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-white/90 flex flex-col items-center justify-center p-12 text-center z-50 rounded-[2.5rem]"
                >
                  <motion.div 
                    initial={{ scale: 0.5, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", damping: 10 }}
                    className="w-24 h-24 bg-cyan-600 text-white rounded-3xl flex items-center justify-center mb-8 shadow-2xl shadow-cyan-600/40"
                  >
                    <CheckCircle2 size={48} />
                  </motion.div>
                  <h3 className="text-3xl font-extrabold text-slate-900 mb-4">Submission Encrypted</h3>
                  <p className="text-slate-500 font-medium max-w-sm">Thank you for contributing to the RRDCH institutional archive. Your feedback has been successfully registered.</p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="mt-12 text-cyan-600 font-bold text-[10px] uppercase tracking-[0.2em] hover:text-cyan-700 transition-colors"
                  >
                    Close Window
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feedback;
