import React, { useState, useEffect } from 'react';
import { RRDCH_DATA } from '../data/data';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Achievements = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    { src: "/assets/main-events.jpg.jpeg", title: "Institutional Ceremony", subtitle: "Lighting the lamp for educational brilliance and new beginnings." },
    { src: "/assets/University-Rank-holders-banner.jpg.jpeg", title: "Annual Convocation", subtitle: "Honoring our exceptional graduates and rank holders." },
    { src: "/assets/rrdch-slider-Dr-A-C-1.jpg.jpeg", title: "Honorary Doctorate Conferred", subtitle: "Dr. A.C. Shanmugam recognized for exceptional educational contributions." },
    { src: "/assets/slider_8-1.jpg.jpeg", title: "Clinical Breakthrough 2026", subtitle: "Our research team successfully implemented AI-driven diagnostics models." }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="space-y-12">
      <header className="text-center max-w-2xl mx-auto mt-8">
        <h1 className="text-5xl font-bold text-[#0f172a] mb-6 font-headline italic">Elite Archives</h1>
        <p className="text-slate-500 text-sm leading-relaxed italic">Celebrating the academic and institutional milestones that define our legacy of excellence in dental science.</p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { icon: 'military_tech', count: '1st', label: 'RGUHS Rank 2024', color: 'bg-yellow-50 text-yellow-600' },
          { icon: 'star_rate', count: 'Top 5', label: 'Dental Colleges India', color: 'bg-cyan-50 text-cyan-600' },
          { icon: 'verified', count: 'NAAC A+', label: 'Accreditation Score', color: 'bg-green-50 text-green-600' },
          { icon: 'public', count: '500+', label: 'International Leads', color: 'bg-purple-50 text-purple-600' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm text-center group hover:scale-105 transition-all">
            <div className={`w-16 h-16 ${stat.color} rounded-2xl mx-auto mb-6 flex items-center justify-center`}>
              <span className="material-symbols-outlined text-3xl">{stat.icon}</span>
            </div>
            <div className="text-4xl font-bold text-[#0f172a] mb-2">{stat.count}</div>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">{stat.label}</p>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* University Rank Holders */}
        <div className="bg-[#0f172a] p-12 rounded-[4rem] text-white">
          <h2 className="text-3xl font-bold mb-8 italic">University Rank Holders</h2>
          <div className="space-y-6">
            {RRDCH_DATA.rankHolders.map((person, i) => (
              <div key={i} className="flex gap-6 items-center group cursor-pointer border-b border-white/5 pb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-cyan-400/30 group-hover:border-cyan-400 transition-all flex-shrink-0">
                  <img src={person.image} alt={person.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-cyan-400 group-hover:text-white transition-colors">{person.name}</h4>
                  <p className="text-xs text-slate-400">{person.rank}</p>
                </div>
                <div className="text-[9px] font-bold tracking-widest text-[#0f172a] bg-cyan-400 px-3 py-1 rounded-full">{person.year}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Institutional Accreditation */}
        <div className="space-y-8">
          <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm flex flex-col justify-center text-center space-y-8 h-full">
            <div className="flex justify-center gap-6 flex-wrap">
              {RRDCH_DATA.accreditations.map((acc, i) => (
                <div key={i} className="w-16 h-16 p-2 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100 group hover:bg-white hover:shadow-lg transition-all">
                  <img src={acc.icon} alt={acc.name} className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all" />
                </div>
              ))}
            </div>
            <h3 className="text-2xl font-bold text-[#0f172a]">Accredited Excellence</h3>
            <p className="text-sm text-slate-500 italic max-w-sm mx-auto leading-relaxed">
              RRDCH is proud to be accredited with NAAC 'A' Grade and NABH Certification, reflecting our commitment to global standards in healthcare.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Auto-Slideshow Gallery */}
      <section className="relative h-[400px] lg:h-[500px] rounded-[4rem] overflow-hidden shadow-2xl bg-black">
        {slides.map((slide, index) => (
          <div 
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100 z-0' : 'opacity-0 -z-10'}`}
          >
            <img src={slide.src} alt={slide.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/90 via-[#0f172a]/30 to-transparent flex flex-col justify-end p-10 lg:p-16">
              <h3 className="text-3xl lg:text-4xl font-bold text-white italic drop-shadow-md">{slide.title}</h3>
              <p className="text-slate-200 text-sm mt-4 max-w-xl italic drop-shadow-md">{slide.subtitle}</p>
            </div>
          </div>
        ))}

        {/* Slideshow Controls */}
        <button 
          onClick={prevSlide} 
          className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/30 hover:bg-white border border-white/40 hover:border-white rounded-full flex items-center justify-center text-white hover:text-black backdrop-blur-sm transition-all z-10"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={nextSlide} 
          className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/30 hover:bg-white border border-white/40 hover:border-white rounded-full flex items-center justify-center text-white hover:text-black backdrop-blur-sm transition-all z-10"
        >
          <ChevronRight size={24} />
        </button>
        
        {/* Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
          {slides.map((_, index) => (
            <button 
              key={index} 
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${index === currentSlide ? 'bg-cyan-400 scale-125 w-6' : 'bg-white/50 hover:bg-white'}`}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Achievements;
