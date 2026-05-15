import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Plus, 
  Building2, 
  MapPin, 
  Briefcase, 
  Users, 
  Clock, 
  MoreVertical, 
  Eye, 
  Edit3, 
  Trash2, 
  CheckCircle2, 
  X,
  LayoutGrid,
  List,
  ChevronDown,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  AlertTriangle,
  FileText,
  PieChart,
  Zap,
  Check,
  Globe,
  ArrowUpRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import AdminSidebar from '../../components/dashboard/AdminSidebar';
import TopBar from '../../components/dashboard/TopBar';
import './ManageJobs.css';

const ManageJobs = () => {
  const [viewMode, setViewMode] = useState('table');
  const [activeTab, setActiveTab] = useState('All');
  const [selectedIds, setSelectedIds] = useState([]);
  const [drawerJob, setDrawerJob] = useState(null);
  const [drawerTab, setDrawerTab] = useState('Overview');
  const [rejectingId, setRejectingId] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const [jobs, setJobs] = useState([
    { id: 1, title: 'Software Engineer', co: 'Google', loc: 'Mountain View, CA', ctc: '₹32–45 LPA', apps: 48, shortlisted: 12, posted: 'May 10, 2026', closing: 'May 30, 2026', status: 'Active', logo: 'https://ui-avatars.com/api/?name=Google&background=4285F4&color=fff', domain: 'IT' },
    { id: 2, title: 'Data Scientist', co: 'Amazon', loc: 'Seattle, WA', ctc: '₹28–38 LPA', apps: 156, shortlisted: 45, posted: 'May 08, 2026', closing: 'May 20, 2026', status: 'Active', logo: 'https://ui-avatars.com/api/?name=Amazon&background=FF9900&color=fff', domain: 'IT' },
    { id: 3, title: 'Product Manager', co: 'Microsoft', loc: 'Redmond, WA', ctc: '₹24–32 LPA', apps: 85, shortlisted: 15, posted: 'May 05, 2026', closing: 'May 25, 2026', status: 'Pending Approval', logo: 'https://ui-avatars.com/api/?name=Microsoft&background=00A4EF&color=fff', domain: 'Management' },
    { id: 4, title: 'Business Analyst', co: 'TCS', loc: 'Mumbai, India', ctc: '₹8–12 LPA', apps: 240, shortlisted: 80, posted: 'Apr 20, 2026', closing: 'May 15, 2026', status: 'Closed', logo: 'https://ui-avatars.com/api/?name=TCS&background=1B3C87&color=fff', domain: 'Finance' },
    { id: 5, title: 'Hardware Engineer', co: 'Intel', loc: 'Santa Clara, CA', ctc: '₹18–25 LPA', apps: 12, shortlisted: 2, posted: 'May 12, 2026', closing: 'Jun 10, 2026', status: 'Draft', logo: 'https://ui-avatars.com/api/?name=Intel&background=0071C5&color=fff', domain: 'Core' },
  ]);

  const stats = [
    { label: 'Total Jobs', val: 86, color: 'text-indigo-600', icon: <Briefcase size={18} /> },
    { label: 'Active', val: 42, color: 'text-emerald-600', icon: <CheckCircle2 size={18} /> },
    { label: 'Draft', val: 8, color: 'text-amber-600', icon: <Edit3 size={18} /> },
    { label: 'Closed', val: 28, color: 'text-rose-600', icon: <X size={18} /> },
    { label: 'Expired', val: 8, color: 'text-slate-400', icon: <Clock size={18} /> },
  ];

  const handleApprove = (id) => {
    setJobs(prev => prev.map(j => j.id === id ? { ...j, status: 'Active' } : j));
    toast.success('Job Posting Approved');
  };

  const handleReject = (id) => {
    setRejectingId(id);
  };

  const toggleSelect = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const filteredJobs = jobs.filter(j => activeTab === 'All' || j.status.includes(activeTab));

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      <main className="flex-1 ml-64 flex flex-col h-full relative">
        <TopBar userName="Admin Panel" />

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="mj-container">
            
            {/* Elite Header */}
            <div className="flex justify-between items-end mb-12">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-indigo-600 rounded-xl text-white">
                    <Briefcase size={24} />
                  </div>
                  <h1 className="text-slate-900 text-4xl font-black tracking-tight">Job Inventory</h1>
                </div>
                <p className="text-slate-500 font-bold">Comprehensive management of institutional job postings and recruiter vetting.</p>
              </div>
              <div className="flex gap-4">
                <button className="px-6 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-black text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-2 shadow-sm">
                  <Download size={18} className="text-slate-400" /> Bulk Export
                </button>
                <button 
                  onClick={() => setShowAddModal(true)}
                  className="px-6 py-3 bg-indigo-600 text-white rounded-2xl text-sm font-black hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center gap-2"
                >
                  <Plus size={18} /> Post New Job
                </button>
              </div>
            </div>

            {/* Premium Stats */}
            <div className="mj-stats-row">
              {stats.map((s, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="mj-stat-card"
                >
                  <div className="flex justify-between items-start">
                    <span className="mj-stat-label">{s.label}</span>
                    <div className={`${s.color} opacity-60`}>{s.icon}</div>
                  </div>
                  <span className="mj-stat-val">{s.val}</span>
                </motion.div>
              ))}
            </div>

            {/* Modern Filters Deck */}
            <div className="mj-filters-deck">
              <div className="flex justify-between items-center mb-8">
                <div className="flex-1 relative max-w-2xl">
                  <Search size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-900" />
                  <input type="text" className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-indigo-500 font-bold text-sm transition-all" placeholder="Search by job title, company, or location..." />
                </div>
                <div className="flex bg-slate-50 p-1.5 rounded-2xl border border-slate-100 ml-6">
                  <button onClick={() => setViewMode('card')} className={`p-3 rounded-xl transition-all ${viewMode === 'card' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-900'}`}><LayoutGrid size={20} /></button>
                  <button onClick={() => setViewMode('table')} className={`p-3 rounded-xl transition-all ${viewMode === 'table' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-900'}`}><List size={20} /></button>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <div className="mj-tabs">
                  {['All', 'Active', 'Pending Approval', 'Draft', 'Closed'].map(tab => (
                    <div 
                      key={tab} 
                      className={`mj-tab ${activeTab === tab ? 'active' : ''}`}
                      onClick={() => setActiveTab(tab)}
                    >
                      {tab}
                      <span className="mj-tab-badge">{tab === 'Pending Approval' ? '5' : '0'}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-4">
                  <button className="px-5 py-2.5 bg-slate-50 rounded-xl text-[11px] font-black text-slate-900 flex items-center gap-2 border border-slate-100 hover:border-indigo-200 uppercase tracking-widest transition-all">Company <ChevronDown size={14} className="text-slate-900" /></button>
                  <button className="px-5 py-2.5 bg-slate-50 rounded-xl text-[11px] font-black text-slate-900 flex items-center gap-2 border border-slate-100 hover:border-indigo-200 uppercase tracking-widest transition-all">Domain <ChevronDown size={14} className="text-slate-900" /></button>
                </div>
              </div>
            </div>

            {/* Content Area */}
            {viewMode === 'table' ? (
              <div className="mj-table-wrapper">
                <table className="mj-table">
                  <thead>
                    <tr>
                      <th className="w-12 text-center"><input type="checkbox" className="rounded" /></th>
                      <th>Opportunity</th>
                      <th>Organization</th>
                      <th>Location</th>
                      <th>Compensation</th>
                      <th>Engagement</th>
                      <th>Status</th>
                      <th className="text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredJobs.map((job, i) => (
                      <motion.tr 
                        key={job.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="mj-row"
                      >
                        <td className="text-center"><input type="checkbox" checked={selectedIds.includes(job.id)} onChange={() => toggleSelect(job.id)} className="rounded" /></td>
                        <td>
                          <div className="flex flex-col">
                            <span className="font-black text-slate-900 cursor-pointer hover:text-indigo-600 transition-colors" onClick={() => setDrawerJob(job)}>{job.title}</span>
                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">{job.domain}</span>
                          </div>
                        </td>
                        <td>
                          <div className="flex items-center gap-3">
                            <img src={job.logo} className="w-8 h-8 rounded-xl" alt="" />
                            <span className="font-bold">{job.co}</span>
                          </div>
                        </td>
                        <td><span className="text-slate-500 font-bold">{job.loc}</span></td>
                        <td><span className="text-indigo-600 font-black">{job.ctc}</span></td>
                        <td>
                          <div className="flex items-center gap-4">
                            <div className="flex flex-col">
                              <span className="text-xs font-black">{job.apps}</span>
                              <span className="text-[9px] font-bold text-slate-400 uppercase">Apps</span>
                            </div>
                            <div className="w-px h-6 bg-slate-100" />
                            <div className="flex flex-col">
                              <span className="text-xs font-black text-emerald-600">{job.shortlisted}</span>
                              <span className="text-[9px] font-bold text-slate-400 uppercase">Selected</span>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className={`px-3 py-1 rounded-xl text-[9px] font-black uppercase tracking-tighter ${
                            job.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                            job.status === 'Draft' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                            job.status === 'Closed' ? 'bg-rose-50 text-rose-600 border border-rose-100' :
                            'bg-indigo-50 text-indigo-600 border border-indigo-100'
                          }`}>
                            {job.status}
                          </span>
                        </td>
                        <td className="text-right">
                          <div className="flex justify-end gap-1">
                            {job.status === 'Pending Approval' ? (
                              <div className="flex gap-1.5">
                                <button onClick={() => handleApprove(job.id)} className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-500 hover:text-white transition-all shadow-sm shadow-emerald-100"><Check size={16} strokeWidth={3} /></button>
                                <button onClick={() => handleReject(job.id)} className="p-2.5 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-500 hover:text-white transition-all shadow-sm shadow-rose-100"><X size={16} strokeWidth={3} /></button>
                              </div>
                            ) : (
                              <button className="p-2.5 hover:bg-slate-100 rounded-xl text-slate-900 hover:text-indigo-600 transition-all" onClick={() => setDrawerJob(job)}><Eye size={18} /></button>
                            )}
                            <button className="p-2.5 hover:bg-slate-100 rounded-xl text-slate-900 hover:text-indigo-600 transition-all"><MoreVertical size={18} /></button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-8">
                {filteredJobs.map((job, i) => (
                  <motion.div 
                    key={job.id}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all group"
                  >
                    <div className="flex justify-between items-start mb-8">
                      <div className="flex items-center gap-6">
                        <div className="relative">
                          <img src={job.logo} className="w-20 h-20 rounded-3xl shadow-xl border-4 border-white group-hover:rotate-6 transition-transform" alt="" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-black text-slate-900 tracking-tight group-hover:text-indigo-600 transition-colors">{job.title}</h3>
                          <p className="text-sm font-bold text-slate-400 flex items-center gap-2 mt-1"><Building2 size={14} /> {job.co} • {job.domain}</p>
                        </div>
                      </div>
                      <span className={`px-4 py-1.5 rounded-2xl text-[10px] font-black uppercase tracking-widest ${
                        job.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {job.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-8">
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-3">
                        <div className="p-2 bg-white rounded-lg text-indigo-500 shadow-sm"><MapPin size={14} /></div>
                        <span className="text-xs font-black text-slate-700">{job.loc}</span>
                      </div>
                      <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100 flex items-center gap-3">
                        <div className="p-2 bg-white rounded-lg text-indigo-500 shadow-sm">💰</div>
                        <span className="text-xs font-black text-indigo-600">{job.ctc}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-8 border-t border-slate-50">
                      <div className="flex gap-10">
                        <div className="flex flex-col">
                          <span className="text-lg font-black text-slate-900">{job.apps}</span>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Applications</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-lg font-black text-emerald-600">{job.shortlisted}</span>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Selected</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button className="px-6 py-3 bg-slate-900 text-white rounded-2xl text-xs font-black hover:bg-indigo-600 transition-all shadow-lg shadow-slate-200">View Applicants</button>
                        <button className="p-3 bg-slate-50 rounded-2xl text-slate-900 hover:text-indigo-600 transition-all"><MoreVertical size={20} /></button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Premium Bulk Action Pill */}
            <AnimatePresence>
              {selectedIds.length > 0 && (
                <motion.div 
                  initial={{ y: 100, x: '-50%', opacity: 0 }}
                  animate={{ y: 0, x: '-50%', opacity: 1 }}
                  exit={{ y: 100, x: '-50%', opacity: 0 }}
                  className="mj-bulk-pill shadow-2xl"
                >
                  <div className="flex items-center gap-3 pr-10 border-r border-white/20">
                    <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center text-sm font-black shadow-inner">{selectedIds.length}</div>
                    <div>
                      <p className="text-sm font-black leading-none">Opportunities</p>
                      <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest mt-1">Ready for Action</p>
                    </div>
                  </div>
                  <div className="flex gap-8">
                    <button className="flex items-center gap-2.5 text-xs font-black hover:text-indigo-400 transition-all uppercase tracking-widest"><ShieldCheck size={18} /> Approve</button>
                    <button className="flex items-center gap-2.5 text-xs font-black hover:text-rose-400 transition-all uppercase tracking-widest"><X size={18} /> Close</button>
                    <button className="flex items-center gap-2.5 text-xs font-black hover:text-slate-400 transition-all uppercase tracking-widest" onClick={() => setSelectedIds([])}><ArrowRight size={18} className="rotate-180" /> Cancel</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

        {/* Elite Job Detail Drawer */}
        <AnimatePresence>
          {drawerJob && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setDrawerJob(null)}
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[1000]"
              />
              <motion.div 
                initial={{ x: '100%', opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: '100%', opacity: 0 }}
                transition={{ type: 'spring', damping: 30, stiffness: 200 }}
                className="mj-drawer"
              >
                <div className="mj-drawer-header">
                  <div className="flex justify-between items-start mb-10">
                    <div className="relative group">
                      <img src={drawerJob.logo} className="w-24 h-24 rounded-[2rem] shadow-2xl border-4 border-white group-hover:rotate-6 transition-transform" alt="" />
                      <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-emerald-500 border-4 border-white rounded-2xl flex items-center justify-center text-white">
                        <Check size={16} strokeWidth={4} />
                      </div>
                    </div>
                    <button onClick={() => setDrawerJob(null)} className="p-4 bg-slate-50 hover:bg-slate-100 rounded-3xl transition-all"><X size={24} /></button>
                  </div>
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight leading-tight mb-2">{drawerJob.title}</h2>
                  <p className="text-lg font-bold text-slate-400 flex items-center gap-2 mb-10"><Building2 size={20} /> {drawerJob.co} • {drawerJob.loc}</p>
                  
                  <div className="mj-drawer-tabs">
                    {['Overview', 'Applicants', 'Activity Log'].map(tab => (
                      <div 
                        key={tab} 
                        className={`mj-drawer-tab ${drawerTab === tab ? 'active' : ''}`}
                        onClick={() => setDrawerTab(tab)}
                      >
                        {tab}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
                  {drawerTab === 'Overview' && (
                    <div className="space-y-10">
                      <div className="grid grid-cols-2 gap-6">
                        <div className="p-6 bg-indigo-50/50 rounded-[2.5rem] border border-indigo-100">
                          <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Package Range</p>
                          <p className="text-2xl font-black text-indigo-600">{drawerJob.ctc}</p>
                        </div>
                        <div className="p-6 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Current Status</p>
                          <p className="text-2xl font-black text-slate-900">{drawerJob.status}</p>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                          <ShieldCheck size={16} className="text-indigo-600" /> Compliance & Eligibility
                        </h4>
                        <div className="grid grid-cols-2 gap-4">
                          {[
                            { l: 'Min CGPA', v: '7.5 / 10' },
                            { l: 'Backlogs', v: 'Not Allowed' },
                            { l: 'Batch Year', v: '2026 Grad' },
                            { l: 'Domain', v: drawerJob.domain },
                          ].map((item, i) => (
                            <div key={i} className="p-5 bg-white border border-slate-100 rounded-3xl flex flex-col gap-1">
                              <span className="text-[10px] font-bold text-slate-400 uppercase">{item.l}</span>
                              <span className="text-sm font-black text-slate-900">{item.v}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-8 border-t border-slate-50 flex gap-4">
                        <button className="flex-1 py-5 bg-slate-900 text-white rounded-3xl font-black text-sm hover:bg-indigo-600 transition-all shadow-xl shadow-slate-200">Approve Opportunity</button>
                        <button className="px-8 py-5 bg-rose-50 text-rose-600 rounded-3xl font-black text-sm hover:bg-rose-600 hover:text-white transition-all">Reject</button>
                      </div>
                    </div>
                  )}

                  {drawerTab === 'Activity Log' && (
                    <div className="space-y-10 pl-4">
                      {[
                        { t: 'Job Submitted', d: 'Posted by recruiter at Google', m: 'May 01, 10:45 AM', i: <Briefcase /> },
                        { t: 'Compliance Check', d: 'Automated policy validation passed', m: 'May 01, 11:00 AM', i: <ShieldCheck /> },
                        { t: 'Admin Review', d: 'Awaiting manual verification', m: 'May 02, 09:15 AM', i: <Users /> },
                      ].map((log, i) => (
                        <div key={i} className="relative pl-10 group">
                          <div className="absolute left-0 top-0 w-10 h-10 bg-white border-2 border-slate-50 rounded-2xl flex items-center justify-center text-slate-300 group-hover:border-indigo-600 group-hover:text-indigo-600 transition-all z-10 shadow-sm">
                            {log.i}
                          </div>
                          <div className="absolute left-5 top-10 bottom-0 w-0.5 bg-slate-50 -ml-[1px] group-last:hidden" />
                          <div className="pb-10">
                            <p className="text-sm font-black text-slate-900 leading-tight">{log.t}</p>
                            <p className="text-xs font-bold text-slate-400 mt-1">{log.desc}</p>
                            <p className="text-[10px] font-black text-indigo-400 mt-2 flex items-center gap-1"><Clock size={10} /> {log.m}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Elite Rejection Modal */}
        <AnimatePresence>
          {rejectingId && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xl z-[2000] flex items-center justify-center p-6">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0, y: 40 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 40 }}
                className="bg-white w-full max-w-xl rounded-[4rem] p-16 shadow-2xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-bl-[100px]" />
                <div className="w-20 h-20 bg-rose-50 rounded-[2rem] flex items-center justify-center text-rose-500 mb-10 shadow-inner">
                  <AlertTriangle size={40} />
                </div>
                <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-tight mb-4">Reject posting?</h2>
                <p className="text-slate-500 font-bold mb-10 text-lg">Specify the non-compliance reasons. This feedback will be sent to the recruiter for immediate revision.</p>
                
                <textarea 
                  className="w-full p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] focus:outline-none focus:border-rose-500 font-bold text-sm min-h-[180px] mb-10 transition-all"
                  placeholder="e.g. Criteria mismatch or compensation issues..."
                />

                <div className="flex gap-4">
                  <button onClick={() => setRejectingId(null)} className="flex-1 py-5 bg-slate-100 text-slate-400 rounded-3xl font-black text-sm hover:bg-slate-200 transition-all">Dismiss</button>
                  <button onClick={() => { toast.error('Job Posting Rejected'); setRejectingId(null); }} className="flex-1 py-5 bg-rose-600 text-white rounded-3xl font-black text-sm hover:bg-rose-700 transition-all shadow-2xl shadow-rose-200">Confirm Rejection</button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Elite Manual Post Modal */}
        <AnimatePresence>
          {showAddModal && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-white z-[3000] overflow-y-auto custom-scrollbar"
            >
              <div className="max-w-5xl mx-auto py-24 px-12">
                <div className="flex justify-between items-center mb-20">
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 bg-indigo-600 rounded-[2.5rem] flex items-center justify-center text-white shadow-2xl shadow-indigo-200">
                      <Plus size={40} strokeWidth={3} />
                    </div>
                    <div>
                      <h2 className="text-5xl font-black text-slate-900 tracking-tight">Manual Posting</h2>
                      <p className="text-xl font-bold text-slate-400 mt-1">Institutional override: Posting on behalf of partners.</p>
                    </div>
                  </div>
                  <button onClick={() => setShowAddModal(false)} className="p-5 bg-slate-50 hover:bg-slate-100 rounded-[2rem] transition-all"><X size={32} /></button>
                </div>

                <div className="grid grid-cols-2 gap-10 mb-16">
                  <div className="p-8 bg-slate-50 rounded-[3rem] border border-slate-100">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">1. Identification</label>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <span className="text-xs font-bold text-slate-600">Company Entity</span>
                        <select className="w-full p-5 bg-white border border-slate-100 rounded-2xl font-black text-sm">
                          <option>Search Organization...</option>
                          <option>Google Inc.</option>
                          <option>Amazon Web Services</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <span className="text-xs font-bold text-slate-600">Recruiter Profile</span>
                        <select className="w-full p-5 bg-white border border-slate-100 rounded-2xl font-black text-sm">
                          <option>Select Stakeholder...</option>
                          <option>Larry Page (Lead Talent)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="p-8 bg-slate-50 rounded-[3rem] border border-slate-100">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">2. Primary Details</label>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <span className="text-xs font-bold text-slate-600">Professional Title</span>
                        <input type="text" className="w-full p-5 bg-white border border-slate-100 rounded-2xl font-black text-sm" placeholder="e.g. Lead SDE" />
                      </div>
                      <div className="space-y-2">
                        <span className="text-xs font-bold text-slate-600">Annual Compensation</span>
                        <input type="text" className="w-full p-5 bg-white border border-slate-100 rounded-2xl font-black text-sm" placeholder="e.g. 18 - 25 LPA" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-10 bg-slate-50 rounded-[3rem] border border-slate-100 mb-16">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">3. Opportunity Description</label>
                  <textarea className="w-full p-8 bg-white border border-slate-100 rounded-[2.5rem] font-medium text-lg min-h-[350px] focus:ring-4 focus:ring-indigo-100 transition-all" placeholder="Outline responsibilities, tech stack, and growth roadmap..." />
                </div>

                <div className="flex gap-6 pt-10 border-t border-slate-100">
                  <button onClick={() => setShowAddModal(false)} className="px-12 py-6 bg-slate-100 text-slate-400 rounded-3xl font-black text-sm hover:bg-slate-200 transition-all">Discard Draft</button>
                  <button onClick={() => { toast.success('Job Published Successfully'); setShowAddModal(false); }} className="flex-1 py-6 bg-indigo-600 text-white rounded-3xl font-black text-lg hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-100 flex items-center justify-center gap-3">
                    <ArrowUpRight size={24} /> Authorize & Publish Opportunity
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </main>
    </div>
  );
};

export default ManageJobs;
