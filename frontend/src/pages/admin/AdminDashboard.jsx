import React, { useState } from 'react';
import { 
  Users, 
  Building2, 
  Briefcase, 
  FileText, 
  Calendar, 
  Award,
  TrendingUp,
  Clock,
  Check,
  X,
  Plus,
  Send,
  Download,
  MoreVertical,
  ChevronRight,
  Bell,
  Activity,
  BarChart3,
  PieChart,
  Zap,
  Globe,
  Monitor,
  AlertTriangle
} from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import AdminSidebar from '../../components/dashboard/AdminSidebar';
import TopBar from '../../components/dashboard/TopBar';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [recruiters, setRecruiters] = useState([
    { id: 1, company: 'Amazon', contact: 'Jeff Bezos', email: 'hiring@amazon.com', date: 'May 12, 2026', status: 'Pending', logo: 'https://ui-avatars.com/api/?name=Amazon&background=FF9900&color=fff' },
    { id: 2, company: 'Netflix', contact: 'Reed Hastings', email: 'jobs@netflix.com', date: 'May 13, 2026', status: 'Pending', logo: 'https://ui-avatars.com/api/?name=Netflix&background=E50914&color=fff' },
    { id: 3, company: 'Tesla', contact: 'Elon Musk', email: 'talent@tesla.com', date: 'May 14, 2026', status: 'Pending', logo: 'https://ui-avatars.com/api/?name=Tesla&background=000&color=fff' },
  ]);

  const handleAction = (id, action) => {
    setRecruiters(prev => prev.map(r => r.id === id ? { ...r, status: action === 'approve' ? 'Approved' : 'Rejected' } : r));
    toast.success(`Recruiter ${action === 'approve' ? 'approved' : 'rejected'}`);
  };

  const kpis = [
    { label: 'Total Students', value: '2,480', icon: <Users size={20} />, color: 'bg-indigo-50 text-indigo-600', trend: '+5.2%' },
    { label: 'Active Recruiters', value: '142', icon: <Building2 size={20} />, color: 'bg-emerald-50 text-emerald-600', trend: '+12.4%' },
    { label: 'Open Jobs', value: '385', icon: <Briefcase size={20} />, color: 'bg-amber-50 text-amber-600', trend: '+8.1%' },
    { label: 'Applications', value: '12.5k', icon: <FileText size={20} />, color: 'bg-blue-50 text-blue-600', trend: '+18.5%' },
    { label: 'Interviews/Week', value: '84', icon: <Activity size={20} />, color: 'bg-purple-50 text-purple-600', trend: '+2.4%' },
    { label: 'Offers/Month', value: '156', icon: <Award size={20} />, color: 'bg-rose-50 text-rose-600', trend: '+10.2%' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      
      <main className="flex-1 ml-64 flex flex-col h-full relative">
        <TopBar userName="Admin Panel" companyName="IIT Delhi" />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="ad-container">
            
            <div className="flex justify-between items-end mb-10">
              <div>
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">Executive Overview</h1>
                <p className="text-slate-500 font-medium mt-1">Welcome back, Administrator. Here's what's happening today.</p>
              </div>
              <div className="flex gap-3">
                <button className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center gap-2">
                  <Calendar size={16} /> Last 30 Days
                </button>
                <button className="px-5 py-2.5 bg-indigo-600 rounded-xl text-sm font-bold text-white hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center gap-2">
                  <Download size={16} /> Export Data
                </button>
              </div>
            </div>

            {/* KPI Cards */}
            <div className="ad-kpi-grid">
              {kpis.map((kpi, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="ad-kpi-card"
                >
                  <div className={`ad-kpi-icon-bg ${kpi.color}`}>
                    {kpi.icon}
                  </div>
                  <p className="ad-kpi-label">{kpi.label}</p>
                  <div className="flex items-end justify-between">
                    <p className="ad-kpi-value">{kpi.value}</p>
                    <span className="text-[10px] font-black text-emerald-500 mb-1">{kpi.trend}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Row 2: Analytics & Activity */}
            <div className="ad-main-grid">
              <div className="ad-card">
                <div className="ad-card-header">
                  <h3 className="ad-card-title flex items-center gap-2">
                    <TrendingUp className="text-indigo-600" size={20} /> Placement Velocity
                  </h3>
                  <div className="flex gap-2">
                    <span className="w-3 h-3 rounded-full bg-indigo-500" />
                    <span className="w-3 h-3 rounded-full bg-slate-200" />
                  </div>
                </div>
                
                <div className="h-64 flex items-end gap-3 relative pt-8">
                  <div className="absolute top-0 left-0 right-0 h-px bg-slate-50" />
                  <div className="absolute top-1/4 left-0 right-0 h-px bg-slate-50" />
                  <div className="absolute top-2/4 left-0 right-0 h-px bg-slate-50" />
                  <div className="absolute top-3/4 left-0 right-0 h-px bg-slate-50" />
                  
                  {[65, 45, 75, 55, 85, 65, 95, 75, 85, 90].map((val, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-3 group relative h-full justify-end">
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${val}%` }}
                        transition={{ delay: 0.5 + i * 0.05, duration: 1 }}
                        className="w-full bg-gradient-to-t from-indigo-500 to-indigo-400 rounded-xl relative group-hover:to-indigo-300 transition-all shadow-sm"
                      />
                      <span className="text-[10px] font-bold text-slate-400">W{i+1}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="ad-card overflow-hidden">
                <div className="ad-card-header">
                  <h3 className="ad-card-title flex items-center gap-2">
                    <Activity className="text-emerald-500" size={20} /> Live Activity
                  </h3>
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                </div>
                <div className="ad-timeline">
                  {[
                    { company: 'Amazon', action: 'posted 3 new roles', time: 'Just now', icon: <Briefcase size={16} />, color: 'text-indigo-600' },
                    { company: 'TCS', action: 'shortlisted 45 students', time: '12m ago', icon: <Users size={16} />, color: 'text-emerald-600' },
                    { company: 'Google', action: 'updated drive links', time: '1h ago', icon: <Globe size={16} />, color: 'text-blue-600' },
                    { company: 'System', action: 'generated weekly report', time: '2h ago', icon: <Monitor size={16} />, color: 'text-slate-600' },
                  ].map((item, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + i * 0.1 }}
                      className="ad-activity-item"
                    >
                      <div className="ad-activity-icon">
                        <div className={item.color}>{item.icon}</div>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-slate-900 leading-tight">
                          <span className="text-indigo-600 font-black">{item.company}</span> {item.action}
                        </p>
                        <p className="text-[11px] text-slate-400 font-bold mt-1 flex items-center gap-1">
                          <Clock size={10} /> {item.time}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Row 3: Insights Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
              <div className="ad-card">
                <h3 className="ad-card-title flex items-center gap-2 mb-6">
                  <BarChart3 size={20} className="text-indigo-600" /> Industry Demand
                </h3>
                <div className="space-y-6">
                  {[
                    { label: 'Full Stack', val: 85, color: 'bg-indigo-500' },
                    { label: 'Data Science', val: 65, color: 'bg-emerald-500' },
                    { label: 'Cybersecurity', val: 45, color: 'bg-amber-500' },
                    { label: 'DevOps', val: 35, color: 'bg-rose-500' },
                  ].map((s, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-black text-slate-700">{s.label}</span>
                        <span className="text-[10px] font-black text-slate-400">{s.val}%</span>
                      </div>
                      <div className="h-2.5 bg-slate-50 rounded-full overflow-hidden border border-slate-100">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${s.val}%` }}
                          transition={{ delay: 1, duration: 1.5 }}
                          className={`h-full ${s.color} rounded-full`} 
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="ad-card">
                <h3 className="ad-card-title flex items-center gap-2 mb-6">
                  <PieChart size={20} className="text-purple-600" /> Branch Distribution
                </h3>
                <div className="flex items-center justify-center h-40 relative mb-6">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle cx="64" cy="64" r="50" fill="none" stroke="#f1f5f9" strokeWidth="15" />
                    <circle cx="64" cy="64" r="50" fill="none" stroke="#6366f1" strokeWidth="15" strokeDasharray="314" strokeDashoffset="60" />
                    <circle cx="64" cy="64" r="50" fill="none" stroke="#10b981" strokeWidth="15" strokeDasharray="314" strokeDashoffset="240" />
                  </svg>
                  <div className="absolute text-center">
                    <p className="text-2xl font-black text-slate-900 leading-none">2.4k</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase mt-1">Total</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { l: 'CS/IT', v: '45%', c: 'bg-indigo-500' },
                    { l: 'Core', v: '35%', c: 'bg-emerald-500' },
                    { l: 'Management', v: '15%', c: 'bg-amber-500' },
                    { l: 'Others', v: '5%', c: 'bg-slate-200' },
                  ].map(b => (
                    <div key={b.l} className="flex items-center gap-2 p-2 bg-slate-50 rounded-xl">
                      <div className={`w-2 h-2 rounded-full ${b.c}`} />
                      <span className="text-[10px] font-black text-slate-700">{b.l}</span>
                      <span className="text-[10px] font-black text-slate-400 ml-auto">{b.v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="ad-card">
                <h3 className="ad-card-title flex items-center gap-2 mb-6">
                  <Zap size={20} className="text-amber-500" /> Smart Recommendations
                </h3>
                <div className="space-y-4">
                  {[
                    { t: 'Improve CS Placements', d: 'Invite 3 more fintech companies based on current student skills.', p: 'High Impact' },
                    { t: 'Review Mock Tests', d: 'Aptitude scores dropped by 5% this week. Schedule a refresh.', p: 'Critical' },
                  ].map((r, i) => (
                    <div key={i} className="p-4 bg-gradient-to-br from-indigo-50 to-white rounded-2xl border border-indigo-100/50">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-sm font-black text-indigo-900">{r.t}</h4>
                        <span className="text-[9px] font-black text-indigo-500 uppercase bg-white px-2 py-1 rounded-md shadow-sm">{r.p}</span>
                      </div>
                      <p className="text-xs text-indigo-700/70 font-medium leading-relaxed">{r.d}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recruiter Management */}
            <div className="ad-card mb-12">
              <div className="ad-card-header">
                <h3 className="ad-card-title">Registration Requests</h3>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                  <Activity size={14} /> 3 Pending
                </div>
              </div>
              <table className="ad-table">
                <thead>
                  <tr>
                    <th>Company Name</th>
                    <th>Point of Contact</th>
                    <th>Submission Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recruiters.map((r, i) => (
                    <motion.tr 
                      key={r.id} 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.5 + i * 0.1 }}
                      className="ad-table-row"
                    >
                      <td>
                        <div className="flex items-center gap-3">
                          <img src={r.logo} className="w-10 h-10 rounded-xl" alt="logo" />
                          <div>
                            <p className="font-black text-slate-900">{r.company}</p>
                            <p className="text-[10px] text-slate-400 font-bold">{r.email}</p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-slate-700">{r.contact}</p>
                        </div>
                      </td>
                      <td className="text-slate-400 font-bold">{r.date}</td>
                      <td>
                        <span className={`ad-badge ${r.status === 'Pending' ? 'ad-badge-pending' : 'ad-badge-success'}`}>
                          {r.status}
                        </span>
                      </td>
                      <td>
                        {r.status === 'Pending' ? (
                          <div className="flex gap-2">
                            <button onClick={() => handleAction(r.id, 'approve')} className="w-10 h-10 flex items-center justify-center bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-500 hover:text-white transition-all shadow-sm">
                              <Check size={16} />
                            </button>
                            <button onClick={() => handleAction(r.id, 'reject')} className="w-10 h-10 flex items-center justify-center bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-500 hover:text-white transition-all shadow-sm">
                              <X size={16} />
                            </button>
                          </div>
                        ) : (
                          <button className="w-10 h-10 flex items-center justify-center text-slate-300 hover:text-slate-900 transition-all"><MoreVertical size={16} /></button>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Quick Actions */}
            <div className="ad-quick-actions">
              {[
                { label: 'Onboard Company', desc: 'Add a new recruiter manually', icon: <Plus size={24} />, color: 'text-indigo-600' },
                { label: 'Broadcast Notice', desc: 'Send alerts to all students', icon: <Send size={24} />, color: 'text-emerald-600' },
                { label: 'Download Analytics', desc: 'Generate full placement PDF', icon: <Download size={24} />, color: 'text-amber-600' },
                { label: 'AI Risk Audit', desc: 'Identify at-risk student profiles', icon: <AlertTriangle size={24} />, color: 'text-rose-600' },
              ].map((action, i) => (
                <button key={i} className="ad-action-pill">
                  <div className="icon-box">
                    <div className={action.color}>{action.icon}</div>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-black text-slate-900 group-hover:text-white">{action.label}</p>
                    <p className="text-[10px] font-bold text-slate-400 mt-1 opacity-60">{action.desc}</p>
                  </div>
                </button>
              ))}
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
