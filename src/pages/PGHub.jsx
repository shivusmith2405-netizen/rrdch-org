import React from 'react';
import { motion } from 'framer-motion';
import { RRDCH_DATA } from '../data/data';

const PGHub = () => {
  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-4xl font-bold text-[#0f172a]">Post-Graduate Hub</h1>
        <p className="text-slate-400 text-sm mt-1 uppercase tracking-widest">Specialized Clinical Matrix • RRDCH Science</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Clinical Archive */}
        <div className="lg:col-span-8 bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-bold text-[#0f172a]">Active Case Grid</h2>
            <div className="flex gap-2">
              <span className="material-symbols-outlined text-slate-300 hover:text-[#0f172a] cursor-pointer transition-colors">filter_list</span>
              <span className="material-symbols-outlined text-slate-300 hover:text-[#0f172a] cursor-pointer transition-colors">download</span>
            </div>
          </div>

          <div className="space-y-4">
            {RRDCH_DATA.pgHub.cases.map((record, i) => (
              <div 
                key={i}
                className="flex items-center justify-between p-6 hover:bg-slate-50 rounded-2xl transition-all border border-transparent hover:border-slate-100 group/item"
              >
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center font-bold text-[#0f172a] group-hover/item:bg-[#0f172a] group-hover/item:text-white transition-colors">
                    {i+1}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0f172a] text-lg">{record.type}</h3>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{record.dept}</p>
                  </div>
                </div>
                <div className="flex items-center gap-8">
                  <span className={`px-4 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest ${
                    record.status === 'Completed' ? 'bg-green-50 text-green-600' : 
                    record.status === 'Scheduled' ? 'bg-cyan-50 text-cyan-600' : 
                    'bg-slate-50 text-slate-400'
                  }`}>
                    {record.status}
                  </span>
                  <span className="material-symbols-outlined text-slate-300 group-hover/item:text-cyan-600 group-hover/item:translate-x-1 transition-all">chevron_right</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Oversight & Tools */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-[#0f172a] p-10 rounded-[3.5rem] text-white relative overflow-hidden group border border-slate-800 shadow-2xl">
            <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-400/10 rounded-full -mr-10 -mt-10 blur-[80px]"></div>
            <div className="relative z-10">
              <span className="material-symbols-outlined text-4xl text-cyan-400 mb-6">architecture</span>
              <h3 className="text-2xl font-bold mb-4 italic">Neural Oversight</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-8 italic">Management of undergraduate pathways and clinical rotation schedules.</p>
              <button className="w-full py-4 bg-white text-[#0f171a] rounded-2xl font-bold text-[10px] uppercase tracking-widest hover:bg-cyan-400 transition-colors shadow-xl">Access Matrix</button>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-sm group">
            <span className="material-symbols-outlined text-4xl text-[#0f172a] mb-6">biotech</span>
            <h3 className="text-2xl font-bold text-[#0f172a] mb-4">Dissertation Lab</h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-8 italic">Digitized tracking and real-time review for PG research submissions.</p>
            <button className="text-cyan-600 font-bold text-[10px] uppercase tracking-widest border-b-2 border-cyan-100 hover:border-cyan-400 transition-all">Launch Retrieval</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PGHub;
