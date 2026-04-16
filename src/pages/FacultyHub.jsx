import React from 'react';
import { motion } from 'framer-motion';
import { RRDCH_DATA } from '../data/data';

const FacultyHub = () => {
  const faculties = [
    { name: 'Dr. Rajkumar S.', role: 'Dean & Professor', dept: 'Oral Surgery', icon: 'account_balance' },
    { name: 'Dr. Savitha S.', role: 'Principal', dept: 'Periodontology', icon: 'school' },
    { name: 'Dr. Balasundari S.', role: 'HOD', dept: 'Orthodontics', icon: 'architecture' },
    { name: 'Dr. Naveen Kumar', role: 'Professor', dept: 'Public Health', icon: 'public' },
    { name: 'Dr. Shruthi R.', role: 'Asst. Professor', dept: 'Conservative Dentistry', icon: 'biotech' },
    { name: 'Dr. Pradeep L.', role: 'Reader', dept: 'Pedodontics', icon: 'face' },
  ];

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-4xl font-bold text-[#0f172a]">Institutional Matrix</h1>
        <p className="text-slate-400 text-sm mt-1 uppercase tracking-widest">Faculty Directory • Executive Presence</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {faculties.map((f, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group"
          >
            <div className="flex justify-between items-start mb-8">
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:bg-[#0f172a] group-hover:text-white transition-colors duration-500">
                <span className="material-symbols-outlined text-3xl">{f.icon}</span>
              </div>
              <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">ID: RR-F{100+i}</span>
            </div>
            <h3 className="text-2xl font-bold text-[#0f172a] mb-2">{f.name}</h3>
            <p className="text-xs font-bold text-cyan-600 uppercase tracking-widest mb-6">{f.role}</p>
            <div className="pt-6 border-t border-slate-50">
              <p className="text-[10px] text-slate-400 uppercase tracking-widest mb-1">Department</p>
              <p className="text-sm font-bold text-slate-600 italic">{f.dept}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-[#0f172a] p-12 rounded-[4rem] text-white flex flex-col md:flex-row items-center justify-between gap-8 border border-slate-800 shadow-2xl">
        <div className="max-w-md text-center md:text-left">
          <h2 className="text-3xl font-bold mb-4">Neural Retrieval</h2>
          <p className="text-sm text-slate-400 leading-relaxed italic">Access the complete faculty matrix and research publications through the deep-archive locator.</p>
        </div>
        <div className="flex w-full md:w-auto gap-4">
          <input 
            type="text" 
            placeholder="Search the matrix..." 
            className="flex-1 md:w-80 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-cyan-400 transition-colors"
          />
          <button className="px-8 py-4 bg-cyan-400 text-[#0f171a] rounded-2xl font-bold text-[10px] uppercase tracking-widest hover:scale-105 transition-transform">Query</button>
        </div>
      </div>
    </div>
  );
};

export default FacultyHub;
