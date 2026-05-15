import React, { useState } from 'react';
import RecruiterSidebar from '../../components/dashboard/RecruiterSidebar';
import TopBar from '../../components/dashboard/TopBar';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  AreaChart,
  Area,
  Legend
} from 'recharts';
import { 
  Users, 
  CheckCircle2, 
  Target, 
  Clock, 
  TrendingUp, 
  Download, 
  FileText, 
  Calendar,
  Filter,
  ChevronDown,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { motion } from 'framer-motion';

const kpis = [
  { label: 'Total Applications', value: '1,248', trend: '+12.5%', isUp: true, icon: <Users size={20} />, color: 'bg-indigo-500' },
  { label: 'Avg AI Match Score', value: '78%', trend: '+4.2%', isUp: true, icon: <Target size={20} />, color: 'bg-emerald-500' },
  { label: 'Shortlist Rate', value: '15.2%', trend: '-1.5%', isUp: false, icon: <CheckCircle2 size={20} />, color: 'bg-amber-500' },
  { label: 'Interview-to-Offer', value: '12.8%', trend: '+2.1%', isUp: true, icon: <TrendingUp size={20} />, color: 'bg-indigo-500' },
  { label: 'Avg Days to Fill', value: '18.4', trend: '-2 days', isUp: true, icon: <Clock size={20} />, color: 'bg-rose-500' },
];

const applicationsOverTime = [
  { date: 'May 01', apps: 45 },
  { date: 'May 03', apps: 52 },
  { date: 'May 05', apps: 48 },
  { date: 'May 07', apps: 70 },
  { date: 'May 09', apps: 65 },
  { date: 'May 11', apps: 85 },
  { date: 'May 13', apps: 78 },
];

const funnelData = [
  { stage: 'Applied', count: 1248, fill: '#6366f1' },
  { stage: 'Shortlisted', count: 482, fill: '#8b5cf6' },
  { stage: 'Assessment', count: 245, fill: '#a855f7' },
  { stage: 'Interview', count: 98, fill: '#d946ef' },
  { stage: 'Offered', count: 42, fill: '#ec4899' },
];

const collegeData = [
  { name: 'IIT Bombay', count: 145 },
  { name: 'BITS Pilani', count: 122 },
  { name: 'IIT Delhi', count: 108 },
  { name: 'NIT Trichy', count: 95 },
  { name: 'DTU', count: 82 },
];

const branchData = [
  { name: 'Computer Science', value: 450 },
  { name: 'Information Tech', value: 300 },
  { name: 'Electronics', value: 200 },
  { name: 'Mechanical', value: 150 },
  { name: 'Others', value: 148 },
];

const cgpaData = [
  { range: '6-6.5', count: 45 },
  { range: '6.5-7', count: 82 },
  { range: '7-7.5', count: 156 },
  { range: '7.5-8', count: 312 },
  { range: '8-8.5', count: 385 },
  { range: '8.5-9', count: 198 },
  { range: '9-10', count: 70 },
];

const ctcData = [
  { role: 'SDE-1', min: 12, avg: 18, max: 24 },
  { role: 'Backend', min: 14, avg: 20, max: 28 },
  { role: 'Frontend', min: 10, avg: 16, max: 22 },
  { role: 'Fullstack', min: 15, avg: 22, max: 32 },
  { role: 'Data Sci', min: 18, avg: 25, max: 35 },
];

const jobPerformance = [
  { title: 'Senior Software Engineer', posted: 'May 01, 2026', apps: 248, shortlisted: 43, interviewed: 12, offered: 3, fillRate: '1.2%', status: 'Active' },
  { title: 'Product Manager', posted: 'May 05, 2026', apps: 156, shortlisted: 22, interviewed: 8, offered: 2, fillRate: '1.3%', status: 'Active' },
  { title: 'Backend Developer', posted: 'Apr 25, 2026', apps: 312, shortlisted: 56, interviewed: 15, offered: 5, fillRate: '1.6%', status: 'Closed' },
  { title: 'UI/UX Designer', posted: 'May 08, 2026', apps: 98, shortlisted: 15, interviewed: 5, offered: 1, fillRate: '1.0%', status: 'Active' },
];

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const Analytics = () => {
  const [dateRange, setDateRange] = useState('Last 30 days');

  return (
    <div className="flex h-screen bg-slate-50 font-body overflow-hidden">
      <RecruiterSidebar />
      
      <main className="flex-1 ml-64 flex flex-col h-full relative overflow-y-auto custom-scrollbar">
        <TopBar userName="Sarah" companyName="Google" />
        
        <div className="p-8 space-y-8">
          
          {/* Header & Export */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-black text-primary">Recruitment Analytics</h1>
              <p className="text-sm text-slate-400">Comprehensive data insights across your hiring pipeline</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative group">
                <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all">
                  <Calendar size={14} /> {dateRange} <ChevronDown size={14} />
                </button>
                <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl p-2 hidden group-hover:block z-50">
                  {['Last 7 days', 'Last 30 days', 'Last 90 days', 'Custom Range'].map(r => (
                    <button key={r} onClick={() => setDateRange(r)} className="w-full text-left px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 rounded-lg transition-all">{r}</button>
                  ))}
                </div>
              </div>
              <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all">
                <Download size={14} /> Download PDF
              </button>
              <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-all">
                <FileText size={14} /> Export CSV
              </button>
            </div>
          </div>

          {/* Row 1: KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {kpis.map((kpi, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm relative overflow-hidden group hover:shadow-lg transition-all"
              >
                <div className={`w-10 h-10 ${kpi.color} text-white rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-${kpi.color.split('-')[1]}-100`}>
                  {kpi.icon}
                </div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{kpi.label}</p>
                <div className="flex items-end gap-2">
                  <h3 className="text-2xl font-black text-primary">{kpi.value}</h3>
                  <span className={`text-[10px] font-bold flex items-center gap-0.5 mb-1 ${kpi.isUp ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {kpi.isUp ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />} {kpi.trend}
                  </span>
                </div>
                <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-full translate-x-1/2 -translate-y-1/2 -z-0 opacity-50 group-hover:scale-110 transition-transform" />
              </motion.div>
            ))}
          </div>

          {/* Row 2: Applications & Funnel */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-primary mb-8">Applications Over Time</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={applicationsOverTime}>
                    <defs>
                      <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      itemStyle={{ fontSize: '12px', fontWeight: 700 }}
                    />
                    <Area type="monotone" dataKey="apps" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorApps)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-primary mb-8">Application Funnel</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={funnelData} layout="vertical" margin={{ left: -20 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                    <XAxis type="number" hide />
                    <YAxis dataKey="stage" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }} width={100} />
                    <Tooltip cursor={{ fill: 'transparent' }} />
                    <Bar dataKey="count" radius={[0, 10, 10, 0]} barSize={25}>
                      {funnelData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Row 3: Colleges & Branch */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-primary mb-8">Top Colleges Applying</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={collegeData} layout="vertical" margin={{ left: -10 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }} width={120} />
                    <Tooltip cursor={{ fill: 'transparent' }} />
                    <Bar dataKey="count" fill="#10b981" radius={[0, 10, 10, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm flex flex-col items-center">
              <h3 className="text-lg font-bold text-primary mb-4 w-full text-left">Branch-wise Distribution</h3>
              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={branchData}
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {branchData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" height={36}/>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Row 4: CGPA & CTC */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-primary mb-8">CGPA Distribution of Applicants</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={cgpaData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="range" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#6366f1" radius={[10, 10, 0, 0]} barSize={30} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-primary mb-8">Offer CTC Distribution (LPA)</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={ctcData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="role" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="min" stackId="a" fill="#e2e8f0" barSize={30} />
                    <Bar dataKey="avg" stackId="a" fill="#6366f1" barSize={30} />
                    <Bar dataKey="max" stackId="a" fill="#1e1b4b" radius={[10, 10, 0, 0]} barSize={30} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Row 5: Job-wise Performance */}
          <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm overflow-hidden">
            <h3 className="text-lg font-bold text-primary mb-8">Job-wise Performance</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left border-b border-slate-100">
                    <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Job Title</th>
                    <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Posted Date</th>
                    <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Applications</th>
                    <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Shortlisted</th>
                    <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Interviewed</th>
                    <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Offered</th>
                    <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Fill Rate</th>
                    <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {jobPerformance.map((job, i) => (
                    <tr key={i} className="group hover:bg-slate-50 transition-all">
                      <td className="py-5 font-bold text-sm text-primary">{job.title}</td>
                      <td className="py-5 text-xs text-slate-500">{job.posted}</td>
                      <td className="py-5 text-sm font-bold text-primary">{job.apps}</td>
                      <td className="py-5 text-sm font-bold text-emerald-600">{job.shortlisted}</td>
                      <td className="py-5 text-sm font-bold text-indigo-600">{job.interviewed}</td>
                      <td className="py-5 text-sm font-bold text-amber-600">{job.offered}</td>
                      <td className="py-5 text-xs font-bold text-slate-600">{job.fillRate}</td>
                      <td className="py-5">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                          job.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'
                        }`}>
                          {job.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default Analytics;
