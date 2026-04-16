import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RRDCH_DATA } from '../data/data';

const PatientHub = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleBooking = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-4xl font-bold text-[#0f172a]">Patient Portal</h1>
        <p className="text-slate-400 text-sm mt-1 uppercase tracking-widest">Medical Health Twin • Live Sync Active</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Appointment Status - Live Tracking */}
        <div className="lg:col-span-12 bg-[#0f172a] p-12 rounded-[3rem] text-white relative overflow-hidden group border border-slate-800 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-400/10 rounded-full -mr-20 -mt-20 blur-[100px] group-hover:bg-cyan-400/20 transition-all duration-1000"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="max-w-md">
              <span className="px-4 py-1 bg-cyan-400/20 text-cyan-400 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4 block inline-block">LIVE QUEUE STATUS</span>
              <h2 className="text-4xl font-bold mb-4">Current Lead: POS-42</h2>
              <p className="text-slate-400 text-sm italic">Expected clinical call-time for your node: 11:20 AM.</p>
            </div>
            
            <div className="flex gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className={`w-16 h-20 rounded-2xl flex flex-col items-center justify-center border transition-all ${i === 1 ? 'bg-cyan-400 border-cyan-400 text-[#0f171a]' : 'bg-white/5 border-white/10 text-white opacity-40'}`}>
                  <span className="text-xs font-bold leading-none">{i}</span>
                  <span className="text-[8px] font-label mt-1 uppercase tracking-tighter">POS</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Online Booking System */}
        <div className="lg:col-span-8 bg-white p-12 rounded-[3rem] border border-slate-100 shadow-sm relative">
          <h2 className="text-3xl font-bold text-[#0f172a] mb-2">Online Booking</h2>
          <p className="text-xs text-slate-400 mb-10 italic">Secure your clinical slot in the RRDCH biological grid.</p>
          
          <form onSubmit={handleBooking} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Specimen Name</label>
                <input type="text" placeholder="Full Identity" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:border-cyan-400 focus:ring-0 transition-all text-sm outline-none shadow-inner" required />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Biological Sector</label>
                <select className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:border-cyan-400 focus:ring-0 transition-all text-sm outline-none cursor-pointer">
                  {RRDCH_DATA.departments.map(d => <option key={d.id}>{d.en}</option>)}
                </select>
              </div>
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Neural Link (Phone)</label>
                <input type="tel" placeholder="+91 ..." className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:border-cyan-400 focus:ring-0 transition-all text-sm outline-none shadow-inner" required />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Preferred Date</label>
                <input type="date" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:border-cyan-400 focus:ring-0 transition-all text-sm outline-none shadow-inner" required />
              </div>
            </div>
            <div className="md:col-span-2 mt-4">
              <button type="submit" className="w-full py-5 bg-[#0f172a] text-white rounded-2xl font-label text-[10px] tracking-widest hover:bg-cyan-600 transition-colors shadow-xl shadow-slate-900/10 uppercase font-bold">
                Confirm Synchronization
              </button>
            </div>
          </form>

          <AnimatePresence>
            {submitted && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center p-12 text-center z-20 rounded-[3rem]"
              >
                <div className="w-20 h-20 bg-cyan-400 text-[#0f171a] rounded-full flex items-center justify-center mb-6 shadow-glow">
                  <span className="material-symbols-outlined text-4xl">check_circle</span>
                </div>
                <h3 className="text-3xl font-bold text-[#0f172a]">Registration Logged</h3>
                <p className="text-slate-500 text-sm mt-2 italic">A confirmation neural ping has been sent to your device.</p>
                <button onClick={() => setSubmitted(false)} className="mt-8 text-cyan-600 font-label text-[10px] uppercase font-bold tracking-widest">Book Another Slot</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Hospital Directions / Information */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm">
            <h3 className="text-xl font-bold text-[#0f172a] mb-4">Facility Map</h3>
            <div className="aspect-square bg-slate-100 rounded-[2rem] overflow-hidden relative group">
              <img 
                src="/assets/college-img.jpg.jpeg" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[3s]" 
                alt="Map"
              />
              <div className="absolute inset-0 bg-cyan-600/10 mix-blend-overlay"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-red-500 rounded-full animate-ping"></div>
            </div>
            <button 
              onClick={() => window.open('https://www.google.com/maps/dir//RajaRajeswari+Dental+College+%26+Hospital', '_blank')}
              className="w-full mt-6 py-4 border-2 border-slate-100 rounded-2xl font-label text-[10px] tracking-widest hover:bg-slate-50 transition-colors uppercase font-bold"
            >
              Get Pin Location
            </button>
          </div>

          <div className="bg-[#0f172a] p-8 rounded-[3rem] text-white">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-cyan-400">support_agent</span>
              Help Center
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest">Emergency Helpline</p>
                <p className="text-sm font-bold text-cyan-400">{RRDCH_DATA.contact.phone}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest">Operational Phase</p>
                <p className="text-sm font-bold">09:00 AM - 04:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientHub;
