import React, { useState } from 'react';
import { 
  Plus, 
  Download, 
  Search, 
  LayoutGrid, 
  List, 
  Filter, 
  ChevronDown, 
  MoreVertical, 
  Eye, 
  Edit3, 
  Copy, 
  Send, 
  ShieldCheck, 
  Trash2, 
  Archive,
  CheckCircle2,
  X,
  FileText,
  Users,
  Zap,
  Target,
  BarChart3,
  PieChart,
  Clock,
  ChevronRight,
  AlertTriangle,
  Monitor,
  Trophy,
  ArrowUpRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import AdminSidebar from '../../components/dashboard/AdminSidebar';
import TopBar from '../../components/dashboard/TopBar';
import './ManageAssessments.css';

const ManageAssessments = () => {
  const [viewMode, setViewMode] = useState('table');
  const [expandedId, setExpandedId] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [showDeleteModal, setShowDeleteModal] = useState(null);

  const [assessments, setAssessments] = useState([
    { id: 1, name: 'SDE-1 Technical Screening', type: 'Coding', duration: '90m', qCount: 4, participants: 1240, avgScore: 68, status: 'Active', deadline: 'May 30, 2026', difficulty: 'Hard' },
    { id: 2, name: 'Aptitude & Logical Reasoning', type: 'MCQ', duration: '45m', qCount: 40, participants: 3500, avgScore: 72, status: 'Published', deadline: 'Jun 15, 2026', difficulty: 'Medium' },
    { id: 3, name: 'Full Stack Development Quiz', type: 'Mixed', duration: '60m', qCount: 25, participants: 840, avgScore: 55, status: 'Draft', deadline: 'TBD', difficulty: 'Medium' },
    { id: 4, name: 'Behavioral Cultural Fit', type: 'Psychometric', duration: '30m', qCount: 15, participants: 0, avgScore: 0, status: 'Archived', deadline: 'Closed', difficulty: 'Easy' },
    { id: 5, name: 'Core Java Fundamentals', type: 'Coding', duration: '60m', qCount: 3, participants: 420, avgScore: 78, status: 'Active', deadline: 'May 25, 2026', difficulty: 'Medium' },
  ]);

  const stats = [
    { label: 'Total Assessments', val: 24, icon: <FileText size={18} /> },
    { label: 'Active Now', val: 8, icon: <Zap size={18} /> },
    { label: 'Upcoming', val: 12, icon: <Clock size={18} /> },
    { label: 'Participants', val: '5.8k', icon: <Users size={18} /> },
    { label: 'Avg Score', val: '72%', icon: <Trophy size={18} /> },
  ];

  const handleAction = (id, type) => {
    toast.success(`Assessment ${type} successful`);
  };

  const toggleSelect = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      <main className="flex-1 ml-64 flex flex-col h-full relative">
        <TopBar userName="Admin Panel" />

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="ma-container">
            
            {/* Page Hero */}
            <div className="flex justify-between items-end mb-12">
              <div>
                <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Assessment Management</h1>
                <p className="text-slate-500 font-bold">Design, monitor, and analyze institutional testing workflows.</p>
              </div>
              <div className="flex gap-4">
                <button className="px-6 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-black text-slate-900 hover:bg-slate-50 transition-all flex items-center gap-2 shadow-sm">
                  <Download size={18} /> Export Reports
                </button>
                <button className="px-6 py-3 bg-indigo-600 text-white rounded-2xl text-sm font-black hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center gap-2">
                  <Plus size={18} /> Create Assessment
                </button>
              </div>
            </div>

            {/* Stats Deck */}
            <div className="ma-stats-grid">
              {stats.map((s, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="ma-stat-card"
                >
                  <div className="flex justify-between items-center mb-4">
                    <span className="ma-stat-label">{s.label}</span>
                    <div className="text-indigo-600 opacity-60">{s.icon}</div>
                  </div>
                  <span className="ma-stat-val">{s.val}</span>
                </motion.div>
              ))}
            </div>

            {/* Main Content Layout */}
            <div className="ma-content-layout">
              <div className="flex flex-col gap-8">
                
                {/* Search & Filter Bar */}
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between">
                  <div className="flex-1 relative max-w-xl">
                    <Search size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-900" />
                    <input type="text" className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-indigo-500 font-bold text-sm" placeholder="Search assessments..." />
                  </div>
                  <div className="flex items-center gap-4 ml-8">
                    <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200">
                      <button onClick={() => setViewMode('table')} className={`p-3 rounded-xl transition-all ${viewMode === 'table' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400'}`}><List size={20} /></button>
                      <button onClick={() => setViewMode('kanban')} className={`p-3 rounded-xl transition-all ${viewMode === 'kanban' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400'}`}><LayoutGrid size={20} /></button>
                    </div>
                    <button className="px-5 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-black text-slate-900 flex items-center gap-2">Filters <ChevronDown size={14} /></button>
                  </div>
                </div>

                {/* View Switcher */}
                <AnimatePresence mode="wait">
                  {viewMode === 'table' ? (
                    <motion.div 
                      key="table"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="ma-table-wrapper"
                    >
                      <table className="ma-table">
                        <thead>
                          <tr>
                            <th className="w-12 text-center"><input type="checkbox" /></th>
                            <th>Assessment Name</th>
                            <th>Type</th>
                            <th>Metrics</th>
                            <th>Score</th>
                            <th>Status</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {assessments.map(item => (
                            <React.Fragment key={item.id}>
                              <tr className={`cursor-pointer hover:bg-slate-50 transition-all ${expandedId === item.id ? 'bg-indigo-50/30' : ''}`} onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}>
                                <td className="text-center" onClick={(e) => e.stopPropagation()}><input type="checkbox" checked={selectedIds.includes(item.id)} onChange={() => toggleSelect(item.id)} /></td>
                                <td>
                                  <div className="flex flex-col">
                                    <span className="font-black text-slate-900">{item.name}</span>
                                    <span className="text-[10px] font-bold text-slate-400 mt-0.5">Deadline: {item.deadline}</span>
                                  </div>
                                </td>
                                <td>
                                  <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border ${
                                    item.type === 'Coding' ? 'bg-indigo-50 text-indigo-600 border-indigo-100' :
                                    item.type === 'MCQ' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-slate-100 text-slate-500 border-slate-200'
                                  }`}>{item.type}</span>
                                </td>
                                <td>
                                  <div className="flex flex-col">
                                    <span className="text-xs font-black">{item.participants} Participants</span>
                                    <span className="text-[10px] font-bold text-slate-400">{item.qCount} Questions • {item.duration}</span>
                                  </div>
                                </td>
                                <td>
                                  <div className="flex flex-col gap-1 w-24">
                                    <div className="flex justify-between text-[10px] font-bold">
                                      <span className="text-indigo-600">{item.avgScore}% Avg</span>
                                    </div>
                                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                      <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${item.avgScore}%` }} />
                                    </div>
                                  </div>
                                </td>
                                <td>
                                  <span className={`px-3 py-1 rounded-xl text-[9px] font-black uppercase ${
                                    item.status === 'Active' ? 'bg-emerald-100 text-emerald-600' :
                                    item.status === 'Published' ? 'bg-indigo-100 text-indigo-600' :
                                    item.status === 'Draft' ? 'bg-amber-100 text-amber-600' : 'bg-slate-200 text-slate-500'
                                  }`}>{item.status}</span>
                                </td>
                                <td>
                                  <div className="flex gap-1">
                                    <button className="p-2 hover:bg-slate-200 rounded-lg text-slate-900 transition-all"><Eye size={16} /></button>
                                    <button className="p-2 hover:bg-slate-200 rounded-lg text-slate-900 transition-all"><Edit3 size={16} /></button>
                                    <button className="p-2 hover:bg-slate-200 rounded-lg text-slate-900 transition-all"><MoreVertical size={16} /></button>
                                  </div>
                                </td>
                              </tr>
                              {expandedId === item.id && (
                                <tr className="ma-row-expand">
                                  <td colSpan="7" className="p-10 border-b border-indigo-100">
                                    <div className="grid grid-cols-3 gap-8">
                                      <div className="col-span-2">
                                        <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                                          <BarChart3 size={16} className="text-indigo-600" /> Section-wise Performance
                                        </h4>
                                        <div className="space-y-6">
                                          {[
                                            { s: 'Technical Knowledge', p: 82, c: 'bg-indigo-500' },
                                            { s: 'Logical Reasoning', p: 65, c: 'bg-emerald-500' },
                                            { s: 'Data Structures', p: 48, c: 'bg-rose-500' },
                                          ].map((sec, i) => (
                                            <div key={i} className="space-y-2">
                                              <div className="flex justify-between text-[11px] font-black">
                                                <span>{sec.s}</span>
                                                <span className="text-indigo-600">{sec.p}%</span>
                                              </div>
                                              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                                <div className={`h-full ${sec.c}`} style={{ width: `${sec.p}%` }} />
                                              </div>
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                      <div className="p-6 bg-white border border-indigo-100 rounded-[2rem] shadow-sm">
                                        <h4 className="text-xs font-black text-slate-900 mb-4 flex items-center gap-2">
                                          <ShieldCheck size={16} className="text-rose-500" /> Proctoring Health
                                        </h4>
                                        <div className="space-y-4">
                                          <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                                            <span className="text-[10px] font-bold text-slate-500">Flags Raised</span>
                                            <span className="text-xs font-black text-rose-500">12 Flags</span>
                                          </div>
                                          <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                                            <span className="text-[10px] font-bold text-slate-500">Tab Switches</span>
                                            <span className="text-xs font-black text-amber-500">Avg 2.4</span>
                                          </div>
                                          <button className="w-full py-2 bg-indigo-600 text-white rounded-xl text-[10px] font-black mt-2">Open Full Audit</button>
                                        </div>
                                      </div>
                                    </div>
                                  </td>
                                </tr>
                              )}
                            </React.Fragment>
                          ))}
                        </tbody>
                      </table>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="kanban"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="ma-kanban-grid"
                    >
                      {['Active', 'Published', 'Draft'].map(col => (
                        <div key={col} className="ma-kanban-col">
                          <div className="ma-kanban-header">
                            <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full ${col === 'Active' ? 'bg-emerald-500' : col === 'Published' ? 'bg-indigo-500' : 'bg-amber-500'}`} />
                              {col}
                            </h3>
                            <span className="px-2 py-1 bg-slate-100 rounded text-[10px] font-black text-slate-400">2</span>
                          </div>
                          {assessments.filter(a => a.status === col).map(a => (
                            <div key={a.id} className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
                              <h4 className="font-black text-slate-900 mb-2">{a.name}</h4>
                              <div className="flex items-center gap-3 mb-6">
                                <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1"><Users size={12} /> {a.participants}</span>
                                <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1"><Clock size={12} /> {a.duration}</span>
                              </div>
                              <div className="flex justify-between items-center pt-4 border-t border-slate-50">
                                <div className="flex -space-x-2">
                                  {[1,2,3].map(i => <img key={i} src={`https://i.pravatar.cc/150?u=${i+a.id}`} className="w-6 h-6 rounded-full border-2 border-white" alt="" />)}
                                </div>
                                <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-900"><ArrowUpRight size={16} /></button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Side Activity Panel */}
              <div className="ma-activity-panel">
                <h3 className="text-lg font-black text-slate-900 mb-8 flex items-center gap-2">
                  <Clock size={20} className="text-indigo-600" /> Recent Activity
                </h3>
                <div className="space-y-8">
                  {[
                    { title: 'Test Finalized', desc: 'SDE-1 Screening approved for publishing', time: '12m ago', type: 'publish' },
                    { title: 'New Results', desc: '142 students completed Java Fundamentals', time: '1h ago', type: 'result' },
                    { title: 'Anomaly Detected', desc: 'High flag count in Section 2 (Aptitude)', time: '2h ago', type: 'alert' },
                    { title: 'Duplicate Action', desc: 'Frontend Quiz cloned from Batch 2025', time: 'Yesterday', type: 'edit' },
                  ].map((act, i) => (
                    <div key={i} className="flex gap-4 group">
                      <div className="flex flex-col items-center">
                        <div className={`w-2 h-2 rounded-full mt-2 ${act.type === 'alert' ? 'bg-rose-500' : 'bg-indigo-500'}`} />
                        <div className="flex-1 w-px bg-slate-100 my-2 group-last:hidden" />
                      </div>
                      <div>
                        <p className="text-xs font-black text-slate-900 leading-tight">{act.title}</p>
                        <p className="text-[10px] font-bold text-slate-400 mt-1">{act.desc}</p>
                        <span className="text-[9px] font-black text-indigo-400 mt-2 block">{act.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-10 py-3 bg-slate-50 rounded-2xl text-[11px] font-black text-slate-900 border border-slate-100 hover:bg-indigo-50 transition-all">View All Logs</button>
              </div>
            </div>

            {/* Global Analytics Section */}
            <div className="ma-analytics-grid">
              <div className="ma-analytics-card">
                <div className="flex justify-between items-center mb-10">
                  <h3 className="text-xl font-black text-slate-900">Participation Trends</h3>
                  <button className="p-2 bg-slate-50 rounded-lg text-slate-400"><Download size={16} /></button>
                </div>
                <div className="h-64 flex items-end gap-3 pt-4">
                  {[40, 65, 35, 80, 55, 95, 75, 45, 60, 85, 70, 90].map((v, i) => (
                    <div key={i} className="flex-1 group relative">
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${v}%` }}
                        transition={{ delay: i * 0.05, duration: 1 }}
                        className="w-full bg-indigo-100 rounded-t-lg group-hover:bg-indigo-500 transition-all relative"
                      >
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{v * 10} Users</div>
                      </motion.div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-4 text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">
                  <span>Jan</span><span>Apr</span><span>Jul</span><span>Oct</span><span>Dec</span>
                </div>
              </div>

              <div className="ma-analytics-card">
                <div className="flex justify-between items-center mb-10">
                  <h3 className="text-xl font-black text-slate-900">Question Distribution</h3>
                  <PieChart size={20} className="text-slate-300" />
                </div>
                <div className="flex items-center gap-10">
                  <div className="relative w-40 h-40">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="80" cy="80" r="70" fill="none" stroke="#f1f5f9" strokeWidth="20" />
                      <circle cx="80" cy="80" r="70" fill="none" stroke="#6366f1" strokeWidth="20" strokeDasharray="440" strokeDashoffset="110" />
                      <circle cx="80" cy="80" r="70" fill="none" stroke="#10b981" strokeWidth="20" strokeDasharray="440" strokeDashoffset="330" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-2xl font-black text-slate-900">120</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Total Qs</span>
                    </div>
                  </div>
                  <div className="flex-1 space-y-4">
                    {[
                      { l: 'Data Structures', v: 45, c: 'bg-indigo-500' },
                      { l: 'System Design', v: 30, c: 'bg-emerald-500' },
                      { l: 'Algorithm', v: 25, c: 'bg-amber-500' },
                    ].map((item, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex justify-between text-[11px] font-black">
                          <span>{item.l}</span>
                          <span>{item.v}%</span>
                        </div>
                        <div className="h-2 bg-slate-50 rounded-full border border-slate-100 overflow-hidden">
                          <div className={`h-full ${item.c}`} style={{ width: `${item.v}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </main>
    </div>
  );
};

export default ManageAssessments;
