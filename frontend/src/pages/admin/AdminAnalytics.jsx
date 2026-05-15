import React, { useState } from 'react';
import { 
  TrendingUp, 
  Users, 
  Briefcase, 
  Award, 
  BarChart3, 
  PieChart, 
  Download, 
  FileText, 
  Filter, 
  ChevronDown,
  Zap,
  Target,
  AlertTriangle,
  Send,
  MoreVertical,
  Calendar,
  Globe,
  ArrowUpRight,
  Search
} from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import AdminSidebar from '../../components/dashboard/AdminSidebar';
import TopBar from '../../components/dashboard/TopBar';
import './AdminAnalytics.css';

const AdminAnalytics = () => {
  const [timeframe, setTimeframe] = useState('This Year');
  
  const stats = [
    { label: 'Total Eligible', value: '1,243', icon: <Users size={20} />, trend: null },
    { label: 'Total Placed', value: '842', icon: <Award size={20} />, trend: '+12%' },
    { label: 'Placement %', value: '67.7%', icon: <Target size={20} />, trend: '+5.4%' },
    { label: 'Avg CTC', value: '₹14.2 LPA', icon: <TrendingUp size={20} />, trend: '+8%' },
    { label: 'Max CTC', value: '₹52 LPA', icon: <Briefcase size={20} />, trend: 'Google' },
    { label: 'Min CTC', value: '₹6.5 LPA', icon: <BarChart3 size={20} />, trend: 'Mass Hiring' },
  ];

  const handleNudge = (name) => {
    toast.success(`Nudge sent to ${name}!`);
  };

  const handleExport = (type) => {
    toast.loading(`Generating ${type} report...`, { duration: 2000 });
    setTimeout(() => toast.success(`${type} Report ready for download!`), 2000);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      <main className="flex-1 ml-64 flex flex-col h-full relative">
        <TopBar userName="Admin Panel" />

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="aa-container">
            
            {/* Page Header */}
            <div className="flex justify-between items-center mb-10">
              <div>
                <h1 className="text-4xl font-black text-slate-900 tracking-tight">Placement Analytics</h1>
                <p className="text-slate-500 font-bold mt-1">Deep insights into institution-wide hiring performance.</p>
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={() => handleExport('Excel')}
                  className="px-6 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-black text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-2"
                >
                  <FileText size={18} className="text-slate-400" /> Export Excel
                </button>
                <button 
                  onClick={() => handleExport('PDF')}
                  className="px-6 py-3 bg-indigo-600 text-white rounded-2xl text-sm font-black hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center gap-2"
                >
                  <Download size={18} /> Download Full Report
                </button>
              </div>
            </div>

            {/* Filter Suite */}
            <div className="flex gap-4 mb-10 overflow-x-auto pb-2 scrollbar-hide">
              <div className="flex-1 min-w-[200px] relative">
                <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:border-indigo-500 font-bold text-sm shadow-sm" placeholder="Filter by company..." />
              </div>
              {['All Departments', 'Batch 2025', 'CTC: All', 'Company: All'].map((f, i) => (
                <button key={i} className="px-5 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-sm shadow-sm flex items-center gap-3 hover:border-indigo-200 whitespace-nowrap">
                  {f} <ChevronDown size={14} className="text-slate-400" />
                </button>
              ))}
            </div>

            {/* Hero Stats */}
            <div className="aa-hero-grid">
              {stats.map((s, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="aa-stat-card"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                      {s.icon}
                    </div>
                    {s.trend && (
                      <span className="text-[10px] font-black text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded">
                        {s.trend}
                      </span>
                    )}
                  </div>
                  <span className="aa-stat-label">{s.label}</span>
                  <p className="aa-stat-value">{s.value}</p>
                </motion.div>
              ))}
            </div>

            {/* AI Prediction Section */}
            <div className="aa-section border-indigo-200 bg-gradient-to-br from-indigo-50/50 to-white">
              <div className="aa-prediction-box">
                <div className="aa-prediction-main">
                  <div className="flex items-center gap-2 justify-center mb-2">
                    <Zap size={20} className="text-amber-500 fill-amber-500" />
                    <span className="text-xs font-black text-indigo-900 uppercase tracking-widest">AI Forecast</span>
                  </div>
                  <p className="aa-prediction-rate">87.3%</p>
                  <p className="text-xs font-bold text-indigo-600">Expected Final Placement Rate</p>
                  <div className="mt-4 flex items-center justify-center gap-1 text-[10px] font-black text-slate-400">
                    Confidence: 94% <div className="w-1 h-1 rounded-full bg-slate-300" /> Batch 2025
                  </div>
                </div>
                
                <div className="flex-1">
                  <h3 className="text-sm font-black text-slate-900 mb-4 flex items-center gap-2">
                    <AlertTriangle size={16} className="text-amber-500" /> At-Risk Students (High Priority)
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { name: 'Rahul Verma', reason: '0 Applications', branch: 'EE' },
                      { name: 'Priya Singh', reason: 'Low Profile Score', branch: 'ME' },
                    ].map((st, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-white border border-indigo-100 rounded-2xl">
                        <div>
                          <p className="text-sm font-black text-slate-900">{st.name}</p>
                          <p className="text-[10px] font-bold text-rose-500">{st.reason}</p>
                        </div>
                        <button 
                          onClick={() => handleNudge(st.name)}
                          className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                        >
                          <Send size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Row 2: Trends & Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
              <div className="aa-section h-[450px] flex flex-col">
                <div className="aa-section-header">
                  <h3 className="aa-title">Monthly Placement Trends</h3>
                  <div className="flex bg-slate-50 border border-slate-100 p-1 rounded-xl">
                    {['This Year', 'Last Year', 'Both'].map(t => (
                      <button 
                        key={t}
                        onClick={() => setTimeframe(t)}
                        className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${timeframe === t ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="aa-chart-container">
                  {[40, 35, 65, 80, 55, 90, 75, 45, 60, 85, 95, 70].map((v, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${v}%` }}
                        transition={{ duration: 1, delay: i * 0.05 }}
                        className="w-full bg-indigo-500/20 rounded-lg relative overflow-hidden group-hover:bg-indigo-500 transition-all"
                      >
                        <div className="absolute inset-0 bg-gradient-to-t from-indigo-600/20 to-transparent" />
                      </motion.div>
                      <span className="text-[10px] font-black text-slate-400">M{i+1}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="aa-section h-[450px] flex flex-col">
                <div className="aa-section-header">
                  <h3 className="aa-title">Branch-wise Distribution</h3>
                  <button className="text-[10px] font-black text-indigo-600 hover:underline">View Detailed Map</button>
                </div>
                <div className="flex-1 flex flex-col justify-center space-y-6">
                  {[
                    { b: 'Computer Science', p: 92, c: 'bg-indigo-500' },
                    { b: 'Information Tech', p: 88, c: 'bg-emerald-500' },
                    { b: 'Electronics & Comm', p: 75, c: 'bg-amber-500' },
                    { b: 'Electrical Eng', p: 64, c: 'bg-blue-500' },
                    { b: 'Mechanical Eng', p: 58, c: 'bg-rose-500' },
                  ].map((branch, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-[11px] font-black text-slate-700">
                        <span>{branch.b}</span>
                        <span>{branch.p}% Placed</span>
                      </div>
                      <div className="h-3 bg-slate-50 rounded-full border border-slate-100 overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${branch.p}%` }}
                          transition={{ duration: 1.5, delay: 0.5 }}
                          className={`h-full ${branch.c} rounded-full`} 
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Section 4 & 5 Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
              
              {/* Company Performance */}
              <div className="aa-section">
                <div className="aa-section-header">
                  <h3 className="aa-title">Top Hiring Partners</h3>
                  <Download size={18} className="text-slate-300 cursor-pointer" />
                </div>
                <table className="aa-table">
                  <thead>
                    <tr>
                      <th>Company</th>
                      <th>Hired</th>
                      <th>Avg CTC</th>
                      <th>Last Visit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { co: 'Google', h: 42, ctc: '₹32.4', date: 'May 02' },
                      { co: 'Amazon', h: 38, ctc: '₹28.5', date: 'May 05' },
                      { co: 'Microsoft', h: 25, ctc: '₹34.0', date: 'May 08' },
                      { co: 'Accenture', h: 124, ctc: '₹8.5', date: 'May 10' },
                    ].map((item, i) => (
                      <tr key={i} className="aa-row">
                        <td><span className="font-black text-slate-900">{item.co}</span></td>
                        <td>{item.h} Students</td>
                        <td className="text-indigo-600">{item.ctc} LPA</td>
                        <td className="text-slate-400">{item.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* CTC Distribution Histogram */}
              <div className="aa-section">
                <div className="aa-section-header">
                  <h3 className="aa-title">CTC Range Distribution</h3>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-indigo-500" />
                    <span className="text-[10px] font-black text-slate-400">Batch 2025</span>
                  </div>
                </div>
                <div className="aa-chart-container">
                  {[20, 45, 80, 65, 35, 15, 10, 5].map((v, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${v}%` }}
                        className="w-full bg-slate-900/5 border border-slate-100 rounded-xl relative group-hover:bg-indigo-50 group-hover:border-indigo-200 transition-all flex items-center justify-center overflow-hidden"
                      >
                        <motion.div 
                          initial={{ height: 0 }}
                          animate={{ height: `${v}%` }}
                          transition={{ delay: 0.8 }}
                          className="absolute bottom-0 w-full bg-indigo-500/20"
                        />
                        <span className="text-[10px] font-black text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity z-10">{v}%</span>
                      </motion.div>
                      <span className="text-[9px] font-black text-slate-400">{i*5}-{i*5+5}L</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Prediction - Likely Placed Table */}
            <div className="aa-section">
              <div className="aa-section-header">
                <div>
                  <h3 className="aa-title">AI Priority Index: Next 10 Students Likely to Get Placed</h3>
                  <p className="text-xs text-slate-400 font-bold mt-1">Students with top match scores for upcoming companies.</p>
                </div>
                <button className="px-4 py-2 bg-slate-50 text-slate-900 rounded-xl text-xs font-black border border-slate-100">Send Prep Kit to All</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {[
                  { n: 'Sheetanshu Mohan', s: '98%', b: 'CS' },
                  { n: 'Ishaan Gupta', s: '95%', b: 'CS' },
                  { n: 'Ananya Sharma', s: '94%', b: 'IT' },
                  { n: 'Rahul Kapoor', s: '92%', b: 'EE' },
                  { n: 'Sanjana Rai', s: '91%', b: 'CS' },
                ].map((s, i) => (
                  <div key={i} className="p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:border-indigo-200 transition-all group">
                    <div className="flex justify-between items-start mb-3">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-indigo-600 shadow-sm">
                        <Users size={18} />
                      </div>
                      <span className="text-[10px] font-black text-emerald-500">{s.s} Match</span>
                    </div>
                    <p className="text-xs font-black text-slate-900 group-hover:text-indigo-600 transition-colors">{s.n}</p>
                    <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">{s.b} Branch</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminAnalytics;
