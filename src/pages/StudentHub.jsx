import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RRDCH_DATA } from '../data/data';

const StudentHub = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-4xl font-bold text-[#0f172a]">Student Dashboard</h1>
        <p className="text-slate-400 text-sm mt-1 uppercase tracking-widest">Portal Access: Level 02 • Active Session</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Course Progress & Syllabus */}
        <div className="lg:col-span-8 bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-2xl font-bold text-[#0f172a]">Academic Path</h2>
            <span className="px-4 py-1 bg-green-50 text-green-600 rounded-full text-[10px] font-bold tracking-widest uppercase">Ongoing BDS 2026</span>
          </div>
          
          <div className="space-y-8">
            {RRDCH_DATA.studentHub.syllabus.map((item, i) => (
              <div key={i} className="flex items-center gap-6 group cursor-pointer">
                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center font-bold text-slate-400 group-hover:bg-[#0f172a] group-hover:text-white transition-all">
                  Y{i+1}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-[#0f172a] group-hover:text-cyan-600 transition-colors">{item.year}</h4>
                  <p className="text-xs text-slate-400">{item.update} • Updated {item.date}</p>
                </div>
                <div className="h-1 flex-1 bg-slate-100 rounded-full overflow-hidden hidden md:block">
                  <div className="h-full bg-cyan-400" style={{ width: i === 0 ? '85%' : i === 1 ? '40%' : '10%' }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Clinical Hours */}
        <div className="lg:col-span-4 bg-[#0f172a] p-10 rounded-[2.5rem] text-white flex flex-col justify-between shadow-2xl">
          <div>
            <span className="material-symbols-outlined text-cyan-400 text-4xl mb-6">clinical_notes</span>
            <h3 className="text-xl font-bold mb-2">Clinical Hours Log</h3>
            <p className="text-sm text-slate-400 italic">42 of 120 mandated hours completed for this cycle.</p>
          </div>
          <div className="mt-8">
            <div className="text-4xl font-bold text-cyan-400">35.0%</div>
            <div className="w-full h-2 bg-slate-800 rounded-full mt-4 overflow-hidden">
              <div className="h-full bg-cyan-400" style={{ width: '35%' }}></div>
            </div>
          </div>
        </div>

        {/* Schedule Grid */}
        <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { time: '09:00 - 11:00', subject: 'Oral Pathology Lab', room: 'Bio-Wing 4B', icon: 'microscope' },
            { time: '11:15 - 13:00', subject: 'Clinical Practice', room: 'OPD Sector A', icon: 'medical_services' },
            { time: '14:00 - 16:00', subject: 'General Surgery Theory', room: 'Lecture Hall 2', icon: 'school' },
          ].map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center gap-4 group hover:border-cyan-200 transition-colors">
              <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-cyan-50 transition-colors">
                <span className="material-symbols-outlined text-slate-400 group-hover:text-cyan-600">{item.icon}</span>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{item.time}</p>
                <h4 className="font-bold text-[#0f172a]">{item.subject}</h4>
                <p className="text-[10px] text-slate-500">{item.room}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Hostel Complaint Portal */}
        <div className="lg:col-span-12 bg-slate-50 p-12 rounded-[3rem] border border-slate-200 shadow-inner">
          <div className="max-w-4xl">
            <h3 className="text-3xl font-bold text-[#0f172a] mb-2 font-headline">Hostel Assistant</h3>
            <p className="text-sm text-slate-400 mb-10 italic">Official sector for reporting anomalies or requesting maintenance synchronizations.</p>
            
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Sector (Room/Block)</label>
                <input type="text" placeholder="e.g. Block A, Room 402" className="w-full px-6 py-4 rounded-2xl bg-white border-transparent focus:border-cyan-400 focus:ring-0 transition-all text-sm outline-none" required />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Anomaly Type</label>
                <select className="w-full px-6 py-4 rounded-2xl bg-white border-transparent focus:border-cyan-400 focus:ring-0 transition-all text-sm outline-none cursor-pointer">
                  <option>Bio-Matrix (Electrical)</option>
                  <option>Hydraulic Flow (Plumbing)</option>
                  <option>Linguistic Node (WiFi)</option>
                  <option>Facility Hygiene</option>
                </select>
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Specification</label>
                <textarea placeholder="Describe the biological anomaly in your sector..." className="w-full px-6 py-4 rounded-2xl bg-white border-transparent focus:border-cyan-400 focus:ring-0 transition-all text-sm outline-none h-32 resize-none" required />
              </div>
              <div className="md:col-span-2">
                <button type="submit" className="w-full py-5 bg-[#0f172a] text-white rounded-2xl font-label text-[10px] tracking-widest hover:scale-101 active:scale-95 transition-all shadow-xl shadow-slate-900/20">
                  Initiate Sync Request
                </button>
              </div>
            </form>

            <AnimatePresence>
              {submitted && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-6 flex items-center gap-3 text-cyan-600 font-label text-[10px] uppercase font-bold"
                >
                  <span className="material-symbols-outlined">network_check</span>
                  Neural Request Logged Successfully
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentHub;
