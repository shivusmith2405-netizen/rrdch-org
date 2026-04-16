import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { LayoutDashboard, Users, HeartPulse, GraduationCap, Archive, Settings, LogOut } from 'lucide-react';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();

  const menuItems = [
    { label: 'Home', icon: <LayoutDashboard size={20} />, path: '/' },
    { label: 'Hospital', icon: <HeartPulse size={20} />, path: '/hospital' },
    { label: 'College', icon: <GraduationCap size={20} />, path: '/college' },
    { label: 'Feedback', icon: <Archive size={20} />, path: '/feedback' },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[500] pointer-events-none">
       <motion.div 
         initial={{ y: 50, opacity: 0 }}
         animate={{ y: 0, opacity: 1 }}
         className="medical-glass px-4 py-3 rounded-2xl flex items-center gap-2 border-white/40 shadow-2xl pointer-events-auto"
       >
         {menuItems.map((item) => (
           <button 
             key={item.label}
             onClick={() => navigate(item.path)}
             className={`p-3 rounded-xl transition-all group relative ${
               location.pathname === item.path 
                 ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/20 scale-110' 
                 : 'text-slate-400 hover:text-cyan-600 hover:bg-white'
             }`}
           >
             {item.icon}
             <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest whitespace-nowrap">
               {item.label}
             </span>
           </button>
         ))}
         
         <div className="w-[1px] h-6 bg-slate-200/50 mx-2"></div>

         <button 
           onClick={() => navigate('/settings')}
           className="p-3 text-slate-400 hover:text-cyan-600 hover:bg-white rounded-xl transition-all group relative"
         >
           <Settings size={20} />
           <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest">
             Config
           </span>
         </button>

         <button 
           onClick={logout}
           className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all group relative"
         >
           <LogOut size={20} />
           <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-red-600 text-white text-[9px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest">
             Exit
           </span>
         </button>
       </motion.div>
    </div>
  );
};

export default Sidebar;
