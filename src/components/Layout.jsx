import React from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import TopNavBar from './TopNavBar';
import Sidebar from './Sidebar';
import { X, Shield, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

const Layout = ({ children }) => {
  const location = useLocation();
  const { language } = useAuth();
  
  return (
    <div className="min-h-screen bg-slate-50 selection:bg-cyan-100 selection:text-cyan-900 font-sans">
      {/* Background radial glows */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-cyan-100/30 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-0 -right-4 w-96 h-96 bg-teal-100/30 rounded-full blur-[100px] animate-pulse"></div>
      </div>
      
      {/* 360 Tour Modal */}
      <AnimatePresence>
        {location.state?.showTour && (
           <motion.div 
             initial={{ opacity: 0 }} 
             animate={{ opacity: 1 }} 
             exit={{ opacity: 0 }}
             className="fixed inset-0 z-[1000] bg-slate-900/80 backdrop-blur-2xl flex items-center justify-center p-6 md:p-12"
           >
             <div className="w-full h-full max-w-7xl medical-glass rounded-[2rem] overflow-hidden relative shadow-2xl border-white/20">
               <button 
                 onClick={() => window.history.back()} 
                 className="absolute top-6 right-6 p-3 bg-white/20 hover:bg-white/40 rounded-full text-white z-[1010] transition-all backdrop-blur-md"
               >
                 <X size={20} />
               </button>
               <div className="absolute top-6 left-6 z-[1010] flex items-center gap-3">
                  <div className="bg-cyan-600 p-2 rounded-lg text-white">
                    <ExternalLink size={16} />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-sm">Virtual Campus Expedition</h3>
                    <p className="text-white/60 text-[10px] uppercase tracking-widest font-bold">RRDCH Interactive 360</p>
                  </div>
               </div>
               <iframe 
                 src="https://www.rrdch.org/360tour/index.html" 
                 className="w-full h-full"
                 title="360 Tour"
               />
             </div>
           </motion.div>
        )}
      </AnimatePresence>
      
      {/* Main Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <TopNavBar />
        <Sidebar />
        
        <main className="flex-1 max-w-7xl mx-auto w-full px-6 lg:px-8 pb-32">
          {children}
        </main>

        <footer className="mt-auto bg-white border-t border-slate-100 pt-20 pb-12">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
              <div className="md:col-span-2 space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-600 to-teal-600 rounded-xl flex items-center justify-center p-2 shadow-lg">
                    <img src="/assets/rrdch-logo.png" alt="RRDCH" className="h-full w-auto brightness-200" />
                  </div>
                  <div>
                    <span className="text-lg font-bold text-slate-900 tracking-tight block">RajaRajeswari Dental College & Hospital</span>
                    <span className="text-[10px] text-cyan-600 font-bold uppercase tracking-[0.2em]">Excellence Synergy Active</span>
                  </div>
                </div>
                <p className="text-sm text-slate-500 max-w-md leading-relaxed">
                  Leading the frontier of dental science since 1992. Recognized by DCI and affiliated with RGUHS, RRDCH remains the pinnacle of academic and clinical brilliance.
                </p>
                <div className="flex gap-4">
                   <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl border border-slate-100 text-[10px] font-bold text-slate-600 uppercase tracking-widest">
                      <Shield size={14} className="text-cyan-600" /> DCI Recognized
                   </div>
                   <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl border border-slate-100 text-[10px] font-bold text-slate-600 uppercase tracking-widest">
                      <Shield size={14} className="text-teal-600" /> RGUHS Affiliated
                   </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-slate-900 flex items-center gap-2">
                   Contact Hub
                </h4>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Phone size={16} className="text-cyan-600 mt-0.5" />
                    <div className="text-xs text-slate-500 font-medium">+91 80 28437140 / 7468</div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail size={16} className="text-cyan-600 mt-0.5" />
                    <div className="text-xs text-slate-500 font-medium">principalrrdch@gmail.com</div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-slate-900">Coordinates</h4>
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="text-cyan-600 mt-0.5" />
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    No. 14, Ramohalli Cross, Mysore Road, <br/>
                    Kumbalgodu, Bengaluru, <br/>
                    Karnataka - 560074
                  </p>
                </div>
              </div>
            </div>
            
            <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">
                © 2026 RRDCH INSTITUTIONAL PORTAL • {language === 'en' ? 'SENSORS ACTIVE' : 'ಸಂವೇದಕಗಳು ಸಕ್ರಿಯವಾಗಿವೆ'}
              </div>
              <div className="flex gap-8">
                {['Privacy', 'Terms', 'Security', 'Feedback'].map(f => (
                  <a key={f} href={`/${f.toLowerCase()}`} className="text-[10px] text-slate-400 font-bold uppercase tracking-widest hover:text-cyan-600 transition-colors">{f}</a>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Layout;
