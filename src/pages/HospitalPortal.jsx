import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, Clock, Users, MapPin, CheckCircle, Search, Calendar, Phone, ArrowRight } from 'lucide-react';

const HospitalPortal = () => {
  const [activeTab, setActiveTab] = useState('booking');

  const stats = [
    { label: "Active Doctors", value: "48", icon: <Users size={16} />, color: "text-blue-600" },
    { label: "Current Wait", value: "12m", icon: <Clock size={16} />, color: "text-amber-600" },
    { label: "Queue Sync", value: "Active", icon: <CheckCircle size={16} />, color: "text-green-600" },
  ];

  return (
    <div className="space-y-10 py-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Patient Care Portal</h1>
          <p className="text-slate-500 font-medium">Streamlined healthcare management at RRDCH</p>
        </div>
        <div className="flex gap-4">
          {stats.map((stat, i) => (
            <div key={i} className="medical-glass px-5 py-3 rounded-2xl flex items-center gap-3">
              <div className={`p-2 rounded-lg bg-white shadow-sm ${stat.color}`}>{stat.icon}</div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">{stat.label}</div>
                <div className="text-lg font-bold text-slate-900 leading-none">{stat.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Navigation & Info */}
        <div className="space-y-6">
          <div className="medical-glass p-2 rounded-2xl">
            {[
              { id: 'booking', label: 'Online Booking', icon: <Calendar size={18} /> },
              { id: 'tracking', label: 'Live Tracking', icon: <Activity size={18} /> },
              { id: 'followup', label: 'Follow-up Docs', icon: <Search size={18} /> },
              { id: 'directions', label: 'Wayfinding', icon: <MapPin size={18} /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-4 px-6 py-4 rounded-xl font-bold text-sm transition-all ${
                  activeTab === tab.id 
                    ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/20' 
                    : 'text-slate-500 hover:bg-white hover:text-cyan-600'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          <div className="glass-card p-8 bg-cyan-600 text-white overflow-hidden relative">
            <Phone className="absolute -bottom-4 -right-4 w-32 h-32 opacity-10 rotate-12" />
            <h3 className="text-xl font-bold mb-2">Emergency Help</h3>
            <p className="text-white/80 text-sm mb-6 leading-relaxed">Need urgent assistance or ambulance support?</p>
            <a href="tel:+918028437140" className="inline-flex items-center gap-2 bg-white text-cyan-700 px-6 py-3 rounded-xl font-bold text-sm shadow-xl hover:scale-105 transition-transform">
              Call Hotline
            </a>
          </div>
        </div>

        {/* Right Column: Active Component */}
        <div className="lg:col-span-2 space-y-8">
          {activeTab === 'booking' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <Calendar className="text-cyan-600" /> New Appointment
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Choose Specialty</label>
                  <select className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none transition-all">
                    <option>Prosthodontics</option>
                    <option>Oral Surgery</option>
                    <option>Periodontology</option>
                    <option>Orthodontics</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Select Date</label>
                  <input type="date" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none transition-all" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Patient Name</label>
                  <input type="text" placeholder="Full legal name" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-cyan-500 outline-none transition-all" />
                </div>
              </div>
              <button className="btn-primary w-full mt-10 py-4 text-sm tracking-widest uppercase">Request Virtual Token</button>
            </motion.div>
          )}

          {activeTab === 'tracking' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-0 overflow-hidden">
               <div className="p-10 border-b border-slate-50">
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Live Token Tracker</h2>
                  <p className="text-xs text-slate-400">Current queue status across all departments</p>
               </div>
               <div className="p-6 space-y-4">
                  {[
                    { dept: "Prosthodontics", current: "TK-402", status: "In Session", color: "bg-green-500" },
                    { dept: "Oral & Maxillofacial", current: "TK-108", status: "Delayed", color: "bg-amber-500" },
                    { dept: "Pedodontics", current: "TK-334", status: "Ready", color: "bg-cyan-500" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-slate-50/50 border border-slate-100">
                      <div>
                        <div className="font-bold text-sm text-slate-900">{item.dept}</div>
                        <div className="flex items-center gap-2 mt-1">
                          <div className={`w-2 h-2 rounded-full ${item.color} animate-pulse`}></div>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.status}</span>
                        </div>
                      </div>
                      <div className="text-xl font-mono font-bold text-cyan-600">{item.current}</div>
                    </div>
                  ))}
               </div>
            </motion.div>
          )}

          {activeTab === 'directions' && (
             <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="h-[500px] glass-card overflow-hidden relative">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.3787754911736!2d77.43694037507498!3d12.88335438742407!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3eee9fb48ed3%3A0xb3538466141400d3!2sRajaRajeswari+Dental+College+%26+Hospital!5e0!3m2!1sen!2sin!4v1542188445101" 
                  className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700"
                  allowFullScreen
                />
                <div className="absolute bottom-6 left-6 right-6 medical-glass p-6 rounded-2xl flex items-center justify-between">
                  <div>
                     <h4 className="font-bold text-slate-900 text-sm">RRDCH Main Entrance</h4>
                     <p className="text-[10px] text-slate-400">Mysore Road, Kumbalgodu</p>
                  </div>
                  <button className="btn-primary !py-2 !px-4 text-[10px] flex items-center gap-2">
                    Open in Maps <ArrowRight size={12} />
                  </button>
                </div>
             </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

const Activity = ({ size, className }) => <ActivityIcon size={size} className={className} />;
import { Activity as ActivityIcon } from 'lucide-react';

export default HospitalPortal;
