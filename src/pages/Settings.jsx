import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Settings = () => {
  const { user, logout } = useAuth();

  return (
    <div className="max-w-4xl mx-auto py-10 relative">
      {/* Vitals Header */}
      <section className="mb-16">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-headline text-5xl md:text-7xl font-light text-primary mb-2 italic"
        >
          Vitals
        </motion.h1>
        <p className="font-label text-stone-500 uppercase tracking-widest text-sm">
          Neural Configuration & Specimen Profile • RRDCH
        </p>
      </section>

      {/* Settings Grid */}
      <div className="space-y-12">
        {/* Profile Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface-container-low p-10 asymmetric-2 border border-stone-200/20 shadow-sm flex flex-col md:flex-row items-center gap-12"
        >
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-2xl shrink-0">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2AqRVMYuvVV2kqKDNebbFt5GNgaIXAPmLlt6S0UMrgpshpEKf8KQpntEUXrwdqjkek6wIOmVue1_2m5shp_oW5lGrML8n4jXkZcpRwh8sJxenUXQFtlZCKo5iIM7Hb0-SRLFTwgIjYUXWLDPbFa4LSx8gLNrrLxisnUIvG-pyCxkZskSvgOizKSMFuaf3gcFuuw_-UZQGK5uE3YSeC6vbSXn9CCIr9Hl8tsPo4P_JjLYlJDBWfLbjJUAwuwv2SAC5dxMjTbfhPcI" 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="font-headline text-4xl text-primary italic mb-2">Specimen: {user?.usn || 'Anonymous'}</h2>
            <p className="font-body text-stone-500 mb-6 italic">Biological connection established via Mysore Road Hub.</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <button className="bg-primary text-on-primary px-8 py-3 rounded-full font-label text-[10px] uppercase tracking-widest font-bold">Update Profile</button>
              <button className="border border-stone-200 text-primary px-8 py-3 rounded-full font-label text-[10px] uppercase tracking-widest font-bold">Privacy Matrix</button>
            </div>
          </div>
        </motion.div>

        {/* Configuration List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { label: 'Neural Link (ID)', value: user?.usn || 'N/A', icon: 'fingerprint' },
            { label: 'Biological Sector', value: ' Mysore Road Core', icon: 'location_on' },
            { label: 'System Language', value: 'English / Kannada', icon: 'language' },
            { label: 'Vitals Sync', value: 'Real-time', icon: 'sync' },
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-stone-100 flex items-center gap-6 group hover:shadow-lg transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-xl bg-stone-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined">{item.icon}</span>
              </div>
              <div>
                <p className="font-label text-[8px] uppercase tracking-[0.3em] text-stone-400 mb-1">{item.label}</p>
                <p className="font-headline text-xl text-primary italic">{item.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Destructive Actions */}
        <div className="pt-12 border-t border-stone-200/50 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="font-body text-stone-400 text-sm italic">Warning: Severing the connection will archive all active clinical sessions.</p>
          <button 
            onClick={logout}
            className="bg-red-50 text-red-600 px-10 py-4 rounded-xl font-label text-[10px] uppercase tracking-widest font-bold hover:bg-red-600 hover:text-white transition-all shadow-xl shadow-red-200/20"
          >
            Sever Connection (Logout)
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
