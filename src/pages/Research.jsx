import React from 'react';
import { motion } from 'framer-motion';
import { RRDCH_DATA } from '../data/data';

const Research = () => {
  return (
    <div className="space-y-12">
      <header>
        <span className="px-4 py-1.5 bg-purple-50 text-purple-600 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4 inline-block">ADVANCED RESEARCH NODE</span>
        <h1 className="text-5xl font-bold text-[#0f172a]">Scientific Breakthroughs</h1>
        <p className="text-slate-500 text-sm mt-4 italic max-w-xl">RRDCH is at the forefront of dental innovation, combining clinical expertise with molecular research to redefine oral health.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Featured Project */}
        <div className="lg:col-span-12 bg-[#0f172a] p-16 rounded-[4rem] text-white overflow-hidden relative group border border-slate-800 shadow-2xl">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-cyan-400/20 to-transparent pointer-events-none"></div>
          <div className="relative z-10 max-w-2xl">
            <span className="text-cyan-400 font-bold text-[10px] tracking-widest uppercase mb-4 block">FLAGSHIP STUDY</span>
            <h2 className="text-4xl font-bold mb-6 italic leading-tight">Synthetic Enamel Regeneration (SER) Phase II</h2>
            <p className="text-slate-400 text-lg leading-relaxed italic mb-10">
              Developing bio-mimetic crystalline structures for natural tooth restoration without invasive drilling.
            </p>
            <div className="flex gap-12">
              <div className="text-center">
                <div className="text-4xl font-bold text-cyan-400">84%</div>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-2">Success Ratio</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-cyan-400">12</div>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-2">Global Patents</p>
              </div>
            </div>
          </div>
        </div>

        {/* Research Domains */}
        {['Oral Oncology', 'Nano-Dentistry', 'Implants Physics', 'Geriatric Oral Flow'].map((domain, i) => (
          <div key={i} className="lg:col-span-3 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:-translate-y-2 transition-all group">
            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-100 transition-colors">
              <span className="material-symbols-outlined text-slate-400 group-hover:text-purple-600 transition-colors">science</span>
            </div>
            <h3 className="font-bold text-lg text-[#0f172a] mb-2">{domain}</h3>
            <p className="text-xs text-slate-400 leading-relaxed italic border-l-2 border-slate-100 pl-4">Active exploration into the next generation of dental therapeutics.</p>
          </div>
        ))}

        {/* Publications Grid */}
        <div className="lg:col-span-12 bg-white rounded-[4rem] p-16 border border-slate-100 shadow-sm">
          <h3 className="text-3xl font-bold text-[#0f172a] mb-12">Elite Publications</h3>
          <div className="space-y-4">
            {[
              { title: 'Neural Response to Ceramic Implants', journal: 'International Journal of Oral Science', year: '2025' },
              { title: 'Molecular Dynamics of Dentin Bonding', journal: 'Journal of Dental Research', year: '2024' },
              { title: 'AI in Maxillofacial Reconstruction', journal: 'Clinical Oral Investigations', year: '2026' },
            ].map((pub, i) => (
              <div key={i} className="flex flex-col md:flex-row justify-between items-center p-8 bg-slate-50 rounded-[2.5rem] hover:bg-slate-100 transition-all cursor-pointer group">
                <h4 className="font-bold text-slate-900 group-hover:text-cyan-600 text-xl italic">{pub.title}</h4>
                <div className="flex gap-10 items-center mt-6 md:mt-0">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{pub.journal}</span>
                  <span className="px-4 py-1 bg-white rounded-full text-xs font-bold text-[#0f172a] border border-slate-200">{pub.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Research;
