import React from 'react';
import { motion } from 'framer-motion';
import { RRDCH_DATA } from '../data/data';

const Admissions = () => {
  return (
    <div className="space-y-12">
      <header>
        <span className="px-4 py-1.5 bg-cyan-50 text-cyan-600 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4 inline-block">ACADEMIC YEAR 2026-27</span>
        <h1 className="text-5xl font-bold text-[#0f172a]">Admissions Gateway</h1>
        <p className="text-slate-500 text-sm mt-4 italic max-w-xl leading-relaxed">Join a legacy of excellence. Admissions are open for BDS and various MDS specializations under RGUHS affiliation.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { title: 'BDS', detail: 'Bachelor of Dental Surgery', duration: '5 Years (Inc. Internship)', eligibility: '10+2 with PCB (50%) + NEET-UG' },
          { title: 'MDS', detail: 'Master of Dental Surgery', duration: '3 Years', eligibility: 'BDS Degree + NEET-MDS' },
          { title: 'PhD', detail: 'Doctoral Studies', duration: '3-5 Years', eligibility: 'MDS in relevant specialty' },
        ].map((course, i) => (
          <div key={i} className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group overflow-hidden relative">
            <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-400/5 rounded-full -mr-10 -mt-10"></div>
            <h2 className="text-5xl font-bold text-[#0f172a] mb-2 group-hover:text-cyan-600 transition-colors">{course.title}</h2>
            <p className="text-sm font-bold text-slate-900 mb-8 italic">{course.detail}</p>
            <div className="space-y-6 pt-8 border-t border-slate-50">
              <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold tracking-widest uppercase">
                <span>Duration</span>
                <span className="text-slate-900">{course.duration}</span>
              </div>
              <div className="text-[10px] text-slate-400 font-bold tracking-widest uppercase mt-4 block mb-2">Eligibility Protocol</div>
              <p className="text-xs text-slate-600 italic leading-relaxed bg-slate-50 p-4 rounded-2xl">{course.eligibility}</p>
            </div>
            <button className="w-full mt-10 py-5 bg-[#0f172a] text-white rounded-2xl font-bold text-[10px] uppercase tracking-widest hover:bg-cyan-600 transition-colors shadow-lg">Request Dossier</button>
          </div>
        ))}
      </div>

      <section className="bg-white rounded-[4rem] p-16 border border-slate-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5">
            <span className="material-symbols-outlined text-[10rem]">account_tree</span>
        </div>
        <h3 className="text-3xl font-bold text-[#0f172a] mb-12 italic">Department Specializations</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
          {RRDCH_DATA.departments.map((dept, i) => (
            <div key={i} className="flex items-center gap-4 p-6 bg-slate-50 rounded-3xl hover:bg-cyan-50 transition-colors cursor-pointer group">
              <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center font-bold text-[10px] text-slate-400 group-hover:bg-[#0f172a] group-hover:text-white transition-colors">{i+1}</div>
              <span className="text-xs font-bold text-slate-900 leading-tight">{dept.en}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-1 bg-cyan-400 p-12 rounded-[4rem] text-[#0f171a] shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/20 rounded-full -mr-20 -mt-20 blur-3xl"></div>
          <h4 className="text-3xl font-bold mb-4 italic">Ready to Apply?</h4>
          <p className="text-sm font-medium mb-10 max-w-sm italic opacity-80">Secure your seat in the upcoming session. Our counseling desk is active from 10 AM to 4 PM.</p>
          <button className="px-10 py-4 bg-[#0f171a] text-white rounded-2xl font-bold text-[10px] uppercase tracking-widest hover:scale-105 transition-transform shadow-2xl">Online Application Node</button>
        </div>
        <div className="flex-1 bg-[#0f172a] p-12 rounded-[4rem] text-white border border-slate-800 shadow-2xl">
          <h4 className="text-3xl font-bold mb-6 italic">Admission Help</h4>
          <div className="space-y-6">
            <div className="flex items-center gap-6 p-4 rounded-3xl bg-white/5 border border-white/5">
              <div className="w-12 h-12 rounded-2xl bg-cyan-400/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-cyan-400">call</span>
              </div>
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Phone Node</p>
                <span className="text-lg font-bold">{RRDCH_DATA.contact.phone}</span>
              </div>
            </div>
            <div className="flex items-center gap-6 p-4 rounded-3xl bg-white/5 border border-white/5">
              <div className="w-12 h-12 rounded-2xl bg-cyan-400/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-cyan-400">mail</span>
              </div>
              <div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Neural Mail</p>
                <span className="text-lg font-bold">admission@rrdch.org</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admissions;
