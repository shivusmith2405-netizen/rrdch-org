import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Globe, User, LayoutGrid, HeartPulse, GraduationCap, Zap, Award, UserPlus } from 'lucide-react';

const TopNavBar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { language, toggleLanguage } = useAuth();

  const navItems = [
    { name: language === 'kn' ? 'ಮುಖಪುಟ' : 'Home', path: '/', icon: <Zap size={14} /> },
    { name: language === 'kn' ? 'ಬಗ್ಗೆ' : 'About', path: '/about', icon: <HeartPulse size={14} /> },
    { name: language === 'kn' ? 'ಪ್ರವೇಶ' : 'Admissions', path: '/admissions', icon: <UserPlus size={14} /> },
    { name: language === 'kn' ? 'ಸಾಧನೆಗಳು' : 'Achievements', path: '/achievements', icon: <Award size={14} /> },
    { name: language === 'kn' ? 'ವಿದ್ಯಾರ್ಥಿ ಕೇಂದ್ರ' : 'Student Portal', path: '/college', icon: <GraduationCap size={14} /> },
    { name: language === 'kn' ? 'ರೋಗಿಗಳ ಸೇವೆ' : 'Patient Services', path: '/hospital', icon: <HeartPulse size={14} /> },
    { name: language === 'kn' ? 'ಸಂಶೋಧನೆ' : 'Research', path: '/research', icon: <Globe size={14} /> },
  ];

  return (
    <header className="sticky top-0 z-[1000] px-2 md:px-4 py-4 md:py-6 w-full max-w-[100vw] overflow-hidden box-border">
      <div className="w-full flex justify-between items-center medical-glass rounded-full px-4 py-3 border-white shadow-[0_20px_40px_rgba(0,0,0,0.1)] relative z-50">
        
        {/* Left: Enhanced Branding */}
        <div 
          className="flex items-center gap-2 lg:gap-4 cursor-pointer relative z-10 shrink-0"
          onClick={() => navigate('/')}
        >
          <div className="w-12 h-12 lg:w-16 lg:h-16 bg-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all duration-700 hover:scale-110 p-0 relative overflow-hidden border border-cyan-400/50 block shrink-0">
            <img 
              src="/assets/rrdch-logo.png" 
              alt="RAJARAJESWARI" 
              className="w-full h-full object-cover object-left scale-[1.15]"
            />
          </div>
          <div className="flex flex-col shrink">
            <h1 className="text-[11px] lg:text-[14px] xl:text-[16px] font-black tracking-tighter text-slate-900 uppercase leading-none whitespace-nowrap">RAJARAJESWARI<br/><span className="text-cyan-600">DENTAL COLLEGE & HOSPITAL</span></h1>
            <div className="hidden lg:flex items-center gap-2 mt-1">
              <span className="text-[7px] font-bold text-slate-400 uppercase tracking-widest whitespace-nowrap">HEALING IS DIVINE</span>
              <div className="w-1 h-1 rounded-full bg-cyan-400 pulse-neon"></div>
              <span className="text-[7px] font-bold text-slate-400 uppercase tracking-widest whitespace-nowrap">BANGALORE</span>
            </div>
          </div>
        </div>
        
        {/* Center: Navigation Nodes */}
        <nav className="hidden xl:flex items-center gap-0.5 justify-center flex-1 mx-2">
          {navItems.map((item) => (
            <button 
              key={item.name}
              onClick={() => navigate(item.path)}
              className={`px-2 xl:px-3 py-1.5 text-[8.5px] xl:text-[9px] uppercase tracking-wider transition-all rounded-full font-black whitespace-nowrap ${
                location.pathname === item.path 
                  ? 'bg-sky-400/20 text-white backdrop-blur-md border border-sky-300/30 shadow-md transform scale-105' 
                  : 'text-white drop-shadow-md opacity-90 hover:opacity-100 hover:text-cyan-300 hover:bg-white/10'
              }`}
            >
              {item.name}
            </button>
          ))}
          
          {/* Language Toggle precisely right beside nav items */}
          <div className="flex items-center p-0.5 ml-1 xl:ml-2 bg-slate-50/20 backdrop-blur-md rounded-full border border-sky-300/20 shadow-inner shrink-0">
            <button 
              onClick={() => toggleLanguage('en')}
              className={`px-2.5 py-1 text-[8.5px] font-black rounded-full transition-all ${language === 'en' ? 'bg-sky-400 text-white shadow-md' : 'text-slate-200 hover:text-white drop-shadow-md'}`}
            >
              EN
            </button>
            <button 
              onClick={() => toggleLanguage('kn')}
              className={`px-2.5 py-1 text-[8.5px] font-black rounded-full transition-all ${language === 'kn' ? 'bg-cyan-500 text-white shadow-md' : 'text-slate-200 hover:text-white drop-shadow-md'}`}
            >
              KN
            </button>
          </div>
        </nav>

        {/* Right: Localized Access & Gateway */}
        <div className="flex items-center relative z-10 shrink-0">
          <button 
            onClick={() => navigate('/login')}
            className="btn-premium flex items-center gap-2 px-4 py-2 shadow-[0_10px_20px_rgba(34,211,238,0.25)] rounded-full shrink-0 whitespace-nowrap"
          >
            <User size={14} />
            <span className="text-[9px] font-black">GATEWAY</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default TopNavBar;

