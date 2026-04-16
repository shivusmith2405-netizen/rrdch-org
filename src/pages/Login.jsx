import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { RRDCH_DATA } from '../data/data';

const Login = () => {
  const [usn, setUsn] = useState('');
  const [isExpanding, setIsExpanding] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    login(usn);
    setIsExpanding(true);
    setTimeout(() => {
      // Handled by context, but we can add secondary delay here if needed
    }, 1200);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center relative overflow-hidden">
      <AnimatePresence mode="wait">
        {!isExpanding ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
            className="w-full max-w-md bg-white p-12 rounded-[3rem] border border-slate-100 shadow-2xl relative z-10"
          >
            <div className="flex flex-col items-center mb-10">
              <div className="w-16 h-16 bg-[#0f172a] rounded-2xl flex items-center justify-center shadow-lg mb-6">
                <img src="/assets/rrdch-logo.png" alt="RRDCH" className="h-10 w-auto brightness-200" />
              </div>
              <h1 className="text-3xl font-bold text-[#0f172a]">Secure Access</h1>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1 font-bold">RRDCH Institutional Node</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Neural Key / USN</label>
                <input
                  type="text"
                  placeholder="Enter USN..."
                  value={usn}
                  onChange={(e) => setUsn(e.target.value.toUpperCase())}
                  className="w-full bg-slate-50 border-transparent focus:border-cyan-400 focus:ring-0 rounded-2xl px-6 py-4 text-center text-2xl font-bold tracking-widest text-[#0f172a] outline-none shadow-inner"
                  required
                />
                <p className="text-[9px] text-slate-400 text-center italic mt-2">Example: 22D1234 (Student) or PG5566 (PG)</p>
              </div>

              <button
                type="submit"
                className="w-full py-5 bg-[#0f172a] text-white rounded-2xl font-label text-[10px] tracking-widest hover:bg-cyan-600 transition-all font-bold shadow-xl shadow-slate-900/10"
              >
                Initiate Connection
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center p-12 text-center"
          >
            <div className="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mb-8"></div>
            <p className="font-label text-[10px] uppercase tracking-[0.5em] text-[#0f172a] font-bold animate-pulse">Synchronizing Neural Archive</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Login;
