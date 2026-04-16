import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Activity, ArrowRight, Calendar, MapPin, Zap, Users, GraduationCap, HeartPulse, Bell, Search, ExternalLink, UserPlus, Award } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const { language } = useAuth();

  const t = {
    en: {
      title: "RAJARAJESWARI DENTAL COLLEGE AND HOSPITAL",
      subtitle: "HEALING IS DIVINE • BANGALORE",
      patientTitle: "Patient Services",
      studentTitle: "Student Hub",
      updatesTitle: "Institutional Updates",
      eventsTitle: "Clinical Calendar",
      directionsTitle: "Campus Directions",
      admissionTitle: "Admissions 2026",
      achievementTitle: "Global Achievements",
    },
    kn: {
      title: "ರಾಜರಾಜೇಶ್ವರಿ ದಂತ ವೈದ್ಯಕೀಯ ಕಾಲೇಜು ಮತ್ತು ಆಸ್ಪತ್ರೆ",
      subtitle: "ಹೀಲಿಂಗ್ ಈಸ್ ಡಿವೈನ್ • ಬೆಂಗಳೂರು",
      patientTitle: "ರೋಗಿಗಳ ಸೇವೆಗಳು",
      studentTitle: "ವಿದ್ಯಾರ್ಥಿ ಕೇಂದ್ರ",
      updatesTitle: "ಸಾಂಸ್ಥಿಕ ಅಪ್‌ಡೇಟ್‌ಗಳು",
      eventsTitle: "ಕ್ಲಿನಿಕಲ್ ಕ್ಯಾಲೆಂಡರ್",
      directionsTitle: "ಕ್ಯಾಂಪಸ್ ದಿಕ್ಕುಗಳು",
      admissionTitle: "ಪ್ರವೇಶ 2026",
      achievementTitle: "ಜಾಗತಿಕ ಸಾಧನೆಗಳು",
    }
  }[language];

  const handleNavigate = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          window.open(`https://www.google.com/maps/dir/?api=1&origin=${lat},${lng}&destination=RajaRajeswari+Dental+College+and+Hospital,+Bangalore`, '_blank');
        },
        (error) => {
          console.error("Location error:", error);
          window.open('https://www.google.com/maps/dir/?api=1&destination=RajaRajeswari+Dental+College+and+Hospital,+Bangalore', '_blank');
        }
      );
    } else {
      window.open('https://www.google.com/maps/dir/?api=1&destination=RajaRajeswari+Dental+College+and+Hospital,+Bangalore', '_blank');
    }
  };

  return (
    <div className="relative min-h-screen py-24 px-8 overflow-hidden z-0">
      {/* Dynamic Background Image with Smooth Motion */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-slate-900">
        <motion.div
           initial={{ scale: 1.05 }}
           animate={{ 
             scale: [1.05, 1.15, 1.05],
             rotate: [0, 1, 0, -1, 0]
           }}
           transition={{ 
             duration: 30, 
             repeat: Infinity,
             ease: "linear"
           }}
           className="absolute inset-[-10%] w-[120%] h-[120%]"
        >
          <img 
            src="/assets/new-background.jpg" 
            alt="RRDCH Campus" 
            className="w-full h-full object-cover opacity-50 mix-blend-screen mask-image-gradient"
            style={{ filter: "blur(2px) contrast(1.1) saturate(1.2)" }}
          />
        </motion.div>
        
        {/* Soft atmospheric overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-cyan-900/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 to-slate-900/90"></div>

      </div>

      <div className="relative z-[20] w-full max-w-7xl mx-auto flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16 mt-32 px-6 max-w-6xl mx-auto"
        >
          <h1 className="text-3xl md:text-5xl lg:text-[60px] font-black text-white tracking-tighter leading-[1] mb-12 glossy-text drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            {t.title}
          </h1>
          <div className="flex items-center justify-center gap-6">
            <div className="hidden sm:block h-[1px] w-16 bg-cyan-400"></div>
            <p className="text-sm md:text-base text-cyan-400 font-extrabold tracking-[0.5em] uppercase">
              {t.subtitle}
            </p>
            <div className="hidden sm:block h-[1px] w-16 bg-cyan-400"></div>
          </div>
        </motion.div>

        {/* Dashboard Grid - Expanded with Admissions and Achievements */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 w-full mb-20 px-4">
          
          {/* Module: Admissions 2026 */}
          <motion.div
            whileHover={{ y: -10 }}
            className="glossy-card p-10 border-orange-400/20 group backdrop-blur-3xl"
            onClick={() => navigate('/admissions')}
          >
            <div className="flex justify-between items-start mb-12">
              <div className="w-16 h-16 rounded-[1.5rem] bg-orange-600/10 text-orange-600 flex items-center justify-center shadow-inner">
                <UserPlus size={32} />
              </div>
              <div className="px-4 py-1 bg-orange-50 rounded-full text-[10px] font-black text-orange-600 uppercase tracking-widest border border-orange-100 italic">OPEN NOW</div>
            </div>
            <h3 className="text-xl font-black text-slate-800 mb-4 uppercase tracking-tighter">{t.admissionTitle}</h3>
            <p className="text-sm text-slate-400 font-medium leading-relaxed mb-10 italic">Secure your medical future with our world-class BDS & MDS programs.</p>
            <div className="flex items-center gap-3 text-orange-500 font-black text-[10px] uppercase tracking-widest">
              Apply Today <ArrowRight size={14} className="group-hover:translate-x-3 transition-transform" />
            </div>
          </motion.div>

          {/* Module: Achievements */}
          <motion.div
            whileHover={{ y: -10 }}
            className="glossy-card p-10 border-indigo-400/20 group backdrop-blur-3xl"
            onClick={() => navigate('/achievements')}
          >
            <div className="flex justify-between items-start mb-12">
              <div className="w-16 h-16 rounded-[1.5rem] bg-indigo-600/10 text-indigo-600 flex items-center justify-center shadow-inner">
                <Award size={32} />
              </div>
              <div className="px-4 py-1 bg-indigo-50 rounded-full text-[10px] font-black text-indigo-600 uppercase tracking-widest border border-indigo-100 italic">RANK 1</div>
            </div>
            <h3 className="text-xl font-black text-slate-800 mb-4 uppercase tracking-tighter">{t.achievementTitle}</h3>
            <p className="text-sm text-slate-400 font-medium leading-relaxed mb-10 italic">Celebrating institutional excellence and nationwide academic toppers.</p>
            <div className="flex items-center gap-3 text-indigo-500 font-black text-[10px] uppercase tracking-widest">
              View Hall of Fame <ArrowRight size={14} className="group-hover:translate-x-3 transition-transform" />
            </div>
          </motion.div>

          {/* Module: Patient Services */}
          <motion.div
            whileHover={{ y: -10 }}
            className="glossy-card p-10 border-cyan-400/20 group"
            onClick={() => navigate('/hospital')}
          >
            <div className="flex justify-between items-start mb-12">
              <div className="w-16 h-16 rounded-[1.5rem] bg-cyan-600/10 text-cyan-600 flex items-center justify-center shadow-inner">
                <HeartPulse size={32} />
              </div>
              <div className="px-4 py-1 bg-cyan-50 rounded-full text-[10px] font-black text-cyan-600 uppercase tracking-widest border border-cyan-100 italic">24/7 ACTIVE</div>
            </div>
            <h3 className="text-xl font-black text-slate-800 mb-4 uppercase tracking-tighter">{t.patientTitle}</h3>
            <p className="text-sm text-slate-400 font-medium leading-relaxed mb-10 italic">Digital gateway to clinical booking and live diagnostic reporting.</p>
            <div className="flex items-center gap-3 text-cyan-500 font-black text-[10px] uppercase tracking-widest">
              Patient Portal <ArrowRight size={14} className="group-hover:translate-x-3 transition-transform" />
            </div>
          </motion.div>

          {/* Module: Student Hub */}
          <motion.div
            whileHover={{ y: -10 }}
            className="glossy-card p-10 border-teal-400/20 group"
            onClick={() => navigate('/college')}
          >
            <div className="flex justify-between items-start mb-12">
              <div className="w-16 h-16 rounded-[1.5rem] bg-teal-600/10 text-teal-600 flex items-center justify-center shadow-inner">
                <GraduationCap size={32} />
              </div>
              <div className="px-4 py-1 bg-teal-50 rounded-full text-[10px] font-black text-teal-600 uppercase tracking-widest border border-teal-100 italic">LMS LIVE</div>
            </div>
            <h3 className="text-xl font-black text-slate-800 mb-4 uppercase tracking-tighter">{t.studentTitle}</h3>
            <p className="text-sm text-slate-400 font-medium leading-relaxed mb-10 italic">Academic ecosystem for research nodes and campus navigation.</p>
            <div className="flex items-center gap-3 text-teal-500 font-black text-[10px] uppercase tracking-widest">
              Student Hub <ArrowRight size={14} className="group-hover:translate-x-3 transition-transform" />
            </div>
          </motion.div>

          {/* Module: Updates */}
          <div className="glossy-card p-10 border-slate-200/50 flex flex-col">
            <div className="flex items-center gap-4 mb-10">
              <Bell size={24} className="text-orange-500" />
              <h3 className="text-xl font-black text-slate-800 uppercase tracking-widest">{t.updatesTitle}</h3>
            </div>
            <div className="space-y-8 flex-1">
              {[
                { text: "NAAC 'A+' Grade Re-accredited", time: "Institutional" },
                { text: "New Implantology Lab Open", time: "Clinical" },
                { text: "MDS Admission Counselling", time: "Student" },
              ].map((update, i) => (
                <div key={i} className="flex flex-col gap-2 border-l-4 border-slate-100 pl-6 py-2 hover:border-cyan-500 transition-colors cursor-pointer">
                  <div className="text-sm font-black text-slate-700 leading-tight">{update.text}</div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{update.time} Update</div>
                </div>
              ))}
            </div>
          </div>

          {/* Module: Calendar */}
          <div className="glossy-card p-10 border-slate-200/50 flex flex-col">
             <div className="flex items-center gap-4 mb-10">
              <Calendar size={24} className="text-cyan-500" />
              <h3 className="text-xl font-black text-slate-800 uppercase tracking-widest">{t.eventsTitle}</h3>
            </div>
            <div className="space-y-6 flex-1">
               <div className="p-5 rounded-3xl bg-slate-50 border border-slate-100 flex items-center gap-6 hover:bg-white transition-all shadow-sm">
                  <div className="bg-white p-3 rounded-2xl text-center shadow-lg min-w-[60px] border border-slate-100">
                    <div className="text-[10px] font-black text-cyan-600 uppercase">Oct</div>
                    <div className="text-2xl font-black text-slate-800 leading-none">24</div>
                  </div>
                  <div className="text-sm font-black text-slate-700 leading-tight">National Dental Conference 2026</div>
               </div>
               <div className="p-5 rounded-3xl bg-white border border-slate-100 flex items-center gap-6 hover:shadow-xl transition-all">
                  <div className="bg-slate-50 p-3 rounded-2xl text-center shadow-lg min-w-[60px] border border-slate-100">
                    <div className="text-[10px] font-black text-slate-400 uppercase">Nov</div>
                    <div className="text-2xl font-black text-slate-800 leading-none">02</div>
                  </div>
                  <div className="text-sm font-black text-slate-700 leading-tight">PG Clinical Review Board</div>
               </div>
            </div>
          </div>
        </div>

        {/* Accreditations Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full mt-10 mb-10 max-w-6xl mx-auto"
        >
          <div className="flex flex-col items-center">
             <h3 className="text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-700 uppercase tracking-[0.2em] mb-12 text-center shadow-cyan-500/50 drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]">
               Accreditations & Recognitions
             </h3>
             
             <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8">
               {[
                 { src: "/assets/naac.png", alt: "NAAC" },
                 { src: "/assets/NABH.png", alt: "NABH" },
                 { src: "/assets/iso1.png", alt: "ISO 9001:2015" },
                 { src: "/assets/RCPSG3.png", alt: "RCPSG" },
                 { src: "/assets/hlac.png", alt: "HLAC" }
               ].map((logo, index) => (
                 <div 
                   key={index} 
                   className="w-24 h-24 md:w-32 md:h-32 bg-slate-50/90 backdrop-blur-md rounded-[2rem] border border-slate-200/60 shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex items-center justify-center p-4 hover:scale-110 hover:shadow-[0_10px_30px_rgba(0,0,0,0.1)] hover:bg-white transition-all duration-300"
                 >
                   <img 
                      src={logo.src} 
                      alt={logo.alt} 
                      className="max-w-full max-h-full object-contain transition-transform duration-500 hover:scale-110" 
                      onError={(e) => { e.target.style.display = 'none'; }}
                   />
                 </div>
               ))}
             </div>
          </div>
        </motion.div>

        {/* Directions Map */}
        <div className="w-full mt-10 mb-32 px-4">
          <div className="glossy-card h-[500px] p-2 md:p-4 relative overflow-hidden group border-white/40 flex flex-col items-center justify-center">
             <iframe 
                src="https://maps.google.com/maps?q=RajaRajeswari%20Dental%20College%20and%20Hospital,%20Bangalore&t=&z=16&ie=UTF8&iwloc=&output=embed" 
                className="w-full h-full rounded-[2rem] md:rounded-[2.5rem] border-0 drop-shadow-sm grayscale-[0.8] hover:grayscale-0 transition-all duration-1000 flex-1"
                allowFullScreen
                loading="lazy"
              />
              <div className="absolute bottom-8 lg:bottom-10 left-1/2 -translate-x-1/2 medical-glass px-6 lg:px-8 py-4 lg:py-5 rounded-[2rem] md:rounded-full flex flex-col md:flex-row items-center gap-4 lg:gap-8 shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/80 backdrop-blur-xl w-[90%] md:w-auto text-center md:text-left pointer-events-auto z-10">
                 <div className="hidden md:flex w-14 h-14 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-full items-center justify-center text-white shadow-lg shrink-0">
                    <MapPin size={24} />
                 </div>
                 <div>
                    <h4 className="text-sm md:text-base font-black text-slate-800 uppercase tracking-widest">{t.directionsTitle}</h4>
                    <p className="text-[10px] md:text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Mysore Road, Bangalore-560074</p>
                 </div>
                 <button 
                   onClick={handleNavigate}
                   className="btn-premium w-full md:w-auto !py-3 !px-6 flex justify-center items-center gap-2 shadow-md cursor-pointer hover:scale-105 active:scale-95 transition-all"
                 >
                    <ExternalLink size={16} /> <span className="font-bold tracking-widest text-xs">NAVIGATE</span>
                 </button>
              </div>
          </div>
        </div>

        {/* Virtual 360 Tour */}
        <div className="w-full mb-32 px-4">
          <div className="glossy-card h-[400px] lg:h-[500px] p-2 md:p-4 relative overflow-hidden group border-white/40 flex flex-col items-center justify-center">
             <div className="absolute top-8 lg:top-12 text-center z-20 w-full pointer-events-none">
               <h3 className="text-2xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-cyan-100 uppercase tracking-[0.2em] drop-shadow-[0_0_10px_rgba(255,255,255,0.4)]">
                 360° Virtual Tour
               </h3>
               <p className="text-cyan-300 font-bold tracking-[0.3em] text-[10px] md:text-xs mt-3 uppercase drop-shadow-md">Immersive Campus Experience</p>
             </div>
             
             {/* Auto-panning 360 simulation */}
             <div className="w-full h-full rounded-[2rem] md:rounded-[2.5rem] overflow-hidden relative shadow-inner">
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-slate-900/60 z-10 pointer-events-none rounded-[2rem] md:rounded-[2.5rem] mix-blend-multiply"></div>
               <motion.div 
                 animate={{ x: ["0%", "-50%", "0%"] }}
                 transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
                 className="flex h-full w-[200%]"
               >
                 <img src="/assets/slider_2.jpg.jpeg" alt="Campus View 1" className="w-1/2 h-full object-cover scale-105" />
                 <img src="/assets/slider_3.jpg.jpeg" alt="Campus View 2" className="w-1/2 h-full object-cover scale-105" />
               </motion.div>
             </div>
             
             <div className="absolute bottom-8 lg:bottom-10 z-20 flex items-center gap-4 bg-slate-900/60 backdrop-blur-md px-6 py-3 rounded-full border border-white/20 shadow-2xl">
               <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
               <span className="text-white text-[10px] md:text-xs font-bold uppercase tracking-widest">Live Auto-Panning Camera</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
