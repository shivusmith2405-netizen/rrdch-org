import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Bell, Building2, Ticket, Search, FileText, UserCheck, ArrowRight, MessageSquare } from 'lucide-react';

const CollegePortal = () => {
  const [activeTab, setActiveTab] = useState('syllabus');

  const updates = [
    { title: "MDS Exam Schedule", date: "2 mins ago", type: "PG Update", priority: "High" },
    { title: "Library Hours Extended", date: "1 hour ago", type: "General", priority: "Low" },
    { title: "Syllabus Mod: Periodontics", date: "4 hours ago", type: "Academic", priority: "Medium" },
  ];

  return (
    <div className="space-y-10 py-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Academic Hub</h1>
          <p className="text-slate-500 font-medium">Digital headquarters for RRDCH scholars</p>
        </div>
        <div className="flex gap-2 p-1 medical-glass rounded-2xl">
           <button className="px-4 py-2 rounded-xl bg-white shadow-sm text-[10px] font-bold text-teal-600 uppercase tracking-widest border border-slate-100 flex items-center gap-2">
             <UserCheck size={14} /> PG Portal
           </button>
           <button className="px-4 py-2 rounded-xl text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-teal-600 transition-colors">
             UG Portal
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Nav */}
        <div className="space-y-6">
          <div className="medical-glass p-2 rounded-2xl">
            {[
              { id: 'syllabus', label: 'Syllabus Viewer', icon: <BookOpen size={18} /> },
              { id: 'pg-updates', label: 'PG Doc Updates', icon: <Bell size={18} /> },
              { id: 'departments', label: 'Departments', icon: <Building2 size={18} /> },
              { id: 'hostel', label: 'Hostel Tickets', icon: <Ticket size={18} /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-4 px-6 py-4 rounded-xl font-bold text-sm transition-all ${
                  activeTab === tab.id 
                    ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/20' 
                    : 'text-slate-500 hover:bg-white hover:text-teal-600'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          <div className="glass-card p-6 space-y-4">
             <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Latest Pings</h4>
             <div className="space-y-4">
               {updates.map((upd, i) => (
                 <div key={i} className="group cursor-pointer">
                    <div className="flex justify-between items-start">
                      <span className={`text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        upd.priority === 'High' ? 'bg-red-50 text-red-600' : 'bg-slate-50 text-slate-500'
                      }`}>{upd.type}</span>
                      <span className="text-[8px] text-slate-400">{upd.date}</span>
                    </div>
                    <p className="text-xs font-bold text-slate-700 mt-2 group-hover:text-teal-600 transition-colors leading-tight">{upd.title}</p>
                 </div>
               ))}
             </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-8">
          {activeTab === 'syllabus' && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <div className="flex justify-between items-center">
                   <h2 className="text-2xl font-bold text-slate-900">Academic Curriculum</h2>
                   <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                      <input type="text" placeholder="Search subjects..." className="bg-white border border-slate-100 rounded-xl pl-9 pr-4 py-2 text-xs focus:ring-2 focus:ring-teal-500 outline-none w-64" />
                   </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { year: "1st Year", subjects: ["Anatomy", "Physiology", "Biochemistry"] },
                    { year: "2nd Year", subjects: ["Pathology", "Microbiology", "Pharmacology"] },
                    { year: "3rd Year", subjects: ["General Medicine", "General Surgery", "Oral Pathology"] },
                    { year: "Final Year", subjects: ["Oral Surgery", "Prosthodontics", "Pedodontics"] },
                  ].map((yr, i) => (
                    <div key={i} className="glass-card p-6 hover:border-teal-200 transition-colors group">
                      <h3 className="text-lg font-bold text-slate-900 mb-4">{yr.year}</h3>
                      <div className="space-y-2">
                        {yr.subjects.map((s, j) => (
                          <div key={j} className="flex justify-between items-center p-3 rounded-xl bg-slate-50/50 hover:bg-white border border-transparent hover:border-slate-100 transition-all">
                             <span className="text-xs font-medium text-slate-600">{s}</span>
                             <FileText size={14} className="text-slate-300 group-hover:text-teal-500" />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
             </motion.div>
          )}

          {activeTab === 'hostel' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-10">
               <div className="max-w-xl">
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Hostel Complaint Desk</h2>
                  <p className="text-sm text-slate-500 mb-10">Submit issues regarding maintenance, connectivity, or catering.</p>
                  
                  <form className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                       <div className="space-y-2">
                         <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Wing/Block</label>
                         <select className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-teal-500 outline-none">
                           <option>Boys Hostel - A</option>
                           <option>Girls Hostel - B</option>
                           <option>PG Block</option>
                         </select>
                       </div>
                       <div className="space-y-2">
                         <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Category</label>
                         <select className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-teal-500 outline-none">
                           <option>Electrical</option>
                           <option>Plumbing</option>
                           <option>Internet/WiFi</option>
                           <option>Laundry</option>
                         </select>
                       </div>
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Detail</label>
                       <textarea rows={4} placeholder="Describe the issue in detail..." className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-teal-500 outline-none resize-none"></textarea>
                    </div>
                    <button type="button" className="inline-flex items-center gap-2 bg-teal-600 text-white px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-[0.2em] shadow-lg shadow-teal-600/20 hover:scale-105 active:scale-95 transition-all">
                      Submit Ticket <ArrowRight size={14} />
                    </button>
                  </form>
               </div>
            </motion.div>
          )}

          {activeTab === 'pg-updates' && (
             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <div className="flex items-center gap-4 p-6 bg-amber-50 rounded-2xl border border-amber-100">
                   <div className="p-3 bg-amber-600 text-white rounded-xl shadow-lg">
                      <Bell className="animate-bounce" size={24} />
                   </div>
                   <div>
                      <h4 className="font-bold text-amber-900">Clinical Rounds Update</h4>
                      <p className="text-xs text-amber-700">PG Doctors specializing in Pedodontics are required to report to Ward 4B by 09:00 AM tomorrow.</p>
                   </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                   {[
                     { title: "Journal Club Presentation", time: "Friday, 2:00 PM", author: "Dr. Sandeep" },
                     { title: "Dissertation Submission Deadline", time: "Oct 24th, 5:00 PM", author: "PG Office" },
                     { title: "Medical Camp Volunteering", time: "Oct 28th", author: "Public Health" },
                   ].map((item, i) => (
                      <div key={i} className="glass-card p-6 flex items-center justify-between group cursor-pointer hover:bg-white">
                         <div className="flex items-center gap-6">
                            <div className="w-12 h-12 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center p-2 text-teal-600 font-bold group-hover:bg-teal-50 group-hover:border-teal-100 transition-colors">
                               PG
                            </div>
                            <div>
                               <h4 className="font-bold text-slate-900 group-hover:text-teal-600 transition-colors">{item.title}</h4>
                               <p className="text-[10px] text-slate-400 font-medium uppercase tracking-[0.1em] mt-1">{item.time} • Posted by {item.author}</p>
                            </div>
                         </div>
                         <MessageSquare size={16} className="text-slate-300 group-hover:text-teal-500" />
                      </div>
                   ))}
                </div>
             </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CollegePortal;
