import React from 'react';
import { RRDCH_DATA } from '../data/data';

const About = () => {
  return (
    <div className="space-y-16">
      <header className="max-w-3xl">
        <h1 className="text-5xl font-bold text-[#0f172a] mb-6">Institutional Integrity</h1>
        <p className="text-xl text-slate-500 leading-relaxed italic">
          RajaRajeswari Dental College & Hospital (RRDCH) was established by the Moogambigai Charitable and Educational Trust in 1992 with the mission to achieve excellence in dental care.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <img src="/assets/chairman-img.jpg.jpeg" alt="Chairman" className="w-full h-auto rounded-[4rem] shadow-2xl relative z-10" />
          <div className="absolute inset-0 bg-cyan-600/10 rounded-[4rem] z-20 pointer-events-none"></div>
          <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-slate-900 rounded-full blur-[80px] opacity-20"></div>
        </div>
        
        <div className="space-y-8">
          <span className="font-label text-xs uppercase tracking-widest text-cyan-600 font-bold">Leadership Message</span>
          <h2 className="text-3xl font-bold text-[#0f172a]">{RRDCH_DATA.chairman.name}</h2>
          <div className="text-sm text-slate-500 leading-relaxed italic space-y-4">
            <p>"To provide value-based education and personality development to achieve academic excellence and to serve the community."</p>
            <p>RRDCH is recognized by the Dental Council of India (DCI) and is affiliated with the Rajiv Gandhi University of Health Sciences (RGUHS). Our campus is an ISO 9001:2008 certified institution.</p>
          </div>
          
          <div className="grid grid-cols-2 gap-6 pt-8">
            <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
              <h4 className="font-bold text-[#0f172a] mb-1">DCI Recognized</h4>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest">Regulatory Standards</p>
            </div>
            <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
              <h4 className="font-bold text-[#0f172a] mb-1">RGUHS Affiliated</h4>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest">Academic Excellence</p>
            </div>
          </div>
        </div>
      </div>

      <section className="bg-slate-900 rounded-[4rem] p-16 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-cyan-400/10 to-transparent pointer-events-none"></div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8">Our Mission & Vision</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
            <div className="p-8 bg-white/5 backdrop-blur-md rounded-3xl border border-white/5">
              <h3 className="text-cyan-400 font-label text-xs tracking-widest mb-4 uppercase">Vision</h3>
              <p className="text-sm text-slate-300 leading-relaxed">To be a globally recognized center of excellence in dental education, research, and healthcare, fostering compassionate and competent oral health professionals.</p>
            </div>
            <div className="p-8 bg-white/5 backdrop-blur-md rounded-3xl border border-white/5">
              <h3 className="text-cyan-400 font-label text-xs tracking-widest mb-4 uppercase">Mission</h3>
              <p className="text-sm text-slate-300 leading-relaxed">To provides comprehensive dental education through innovative teaching methods, cutting-edge research, and dedicated service to the community.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
