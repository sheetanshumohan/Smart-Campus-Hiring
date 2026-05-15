import React from 'react';
import RecruiterSidebar from '../../components/dashboard/RecruiterSidebar';
import TopBar from '../../components/dashboard/TopBar';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  LabelList
} from 'recharts';
import { 
  Briefcase, 
  Users, 
  Calendar, 
  CheckCircle, 
  Clock, 
  Plus, 
  MoreVertical, 
  ExternalLink,
  ChevronRight,
  TrendingUp,
  MapPin,
  DollarSign,
  Star,
  Video,
  UserCheck
} from 'lucide-react';
import { motion } from 'framer-motion';

const funnelData = [
  { name: 'Applied', value: 248, fill: '#6366f1' },
  { name: 'Screened', value: 180, fill: '#818cf8' },
  { name: 'Shortlisted', value: 85, fill: '#a5b4fc' },
  { name: 'Interviewed', value: 32, fill: '#c7d2fe' },
  { name: 'Offered', value: 8, fill: '#10b981' },
];

const RecruiterDashboard = () => {
  return (
    <div className="flex min-h-screen bg-slate-50 font-body">
      <RecruiterSidebar />
      
      <main className="flex-1 ml-64 min-h-screen">
        <TopBar userName="Sarah" companyName="Google" />
        
        <div className="p-8 space-y-8 animate-in fade-in duration-700 max-w-[1600px] mx-auto">
          
          {/* ROW 1: KPI CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            <StatCard label="Active Job Postings" value="6" icon={<Briefcase size={20} />} color="blue" />
            <StatCard label="Total Applications" value="248" icon={<Users size={20} />} color="indigo" />
            <StatCard label="Interviews Scheduled" value="12" icon={<Calendar size={20} />} color="amber" />
            <StatCard label="Offers Extended" value="3" icon={<CheckCircle size={20} />} color="emerald" />
            <StatCard label="Avg Time to Hire" value="14d" icon={<Clock size={20} />} color="rose" />
          </div>

          {/* ROW 2: ACTIVE JOBS & FUNNEL */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Active Job Postings Table */}
            <div className="lg:col-span-8 bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm overflow-hidden">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-xl font-bold text-primary">Active Job Postings</h3>
                  <p className="text-sm text-slate-400">Manage your current open positions</p>
                </div>
                <button className="flex items-center gap-2 px-5 py-2.5 bg-emerald-500 text-white text-sm font-bold rounded-xl hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-100">
                  <Plus size={18} /> Post New Job
                </button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left border-b border-slate-100">
                      <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Job Title</th>
                      <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Applications</th>
                      <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Shortlisted</th>
                      <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Status</th>
                      <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {[
                      { title: "Senior Software Engineer", apps: 84, short: 12, status: "Active", date: "2 May" },
                      { title: "Product Designer", apps: 126, short: 18, status: "Active", date: "5 May" },
                      { title: "Frontend Developer (React)", apps: 42, short: 5, status: "Draft", date: "10 May" },
                      { title: "DevOps Engineer", apps: 18, short: 3, status: "Closed", date: "28 Apr" },
                    ].map((job, i) => (
                      <tr key={i} className="group hover:bg-slate-50/50 transition-colors">
                        <td className="py-5">
                          <p className="text-sm font-bold text-primary">{job.title}</p>
                          <p className="text-[10px] text-slate-400 font-medium">Posted on {job.date}</p>
                        </td>
                        <td className="py-5 text-center">
                          <span className="text-sm font-bold text-slate-700">{job.apps}</span>
                        </td>
                        <td className="py-5 text-center">
                          <span className="text-sm font-bold text-emerald-600">{job.short}</span>
                        </td>
                        <td className="py-5 text-center">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                            job.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 
                            job.status === 'Draft' ? 'bg-slate-100 text-slate-500' : 
                            'bg-rose-50 text-rose-600'
                          }`}>
                            {job.status}
                          </span>
                        </td>
                        <td className="py-5 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button className="p-2 text-slate-400 hover:text-primary transition-colors"><MoreVertical size={18} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Application Funnel Chart */}
            <div className="lg:col-span-4 bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm">
              <h3 className="text-xl font-bold text-primary mb-2">Application Funnel</h3>
              <p className="text-sm text-slate-400 mb-8">Candidate conversion through stages</p>
              
              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={funnelData} layout="vertical" margin={{ left: 10, right: 40, top: 20, bottom: 20 }}>
                    <XAxis type="number" hide />
                    <YAxis 
                      dataKey="name" 
                      type="category" 
                      axisLine={false} 
                      tickLine={false} 
                      width={120}
                      tick={{ fontSize: 11, fontWeight: 700, fill: '#64748b', textAnchor: 'start' }} 
                      dx={-110}
                    />
                    <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                    <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={40}>
                      {funnelData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                      <LabelList dataKey="value" position="right" style={{ fontSize: 12, fontWeight: 800, fill: '#1e293b' }} />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              
              <div className="mt-4 pt-6 border-t border-slate-100 flex items-center justify-between">
                <div className="text-center">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Overall Conversion</p>
                  <p className="text-2xl font-black text-emerald-500">3.2%</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Shortlist Rate</p>
                  <p className="text-2xl font-black text-indigo-500">34%</p>
                </div>
              </div>
            </div>
          </div>

          {/* ROW 3: INTERVIEWS & RECENT APPS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Today's Interview Schedule */}
            <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold text-primary">Today's Schedule</h3>
                <span className="px-4 py-1.5 bg-slate-50 text-slate-500 text-xs font-bold rounded-full border border-slate-100">15 May 2026</span>
              </div>
              <div className="space-y-4">
                {[
                  { time: "10:30 AM", name: "Ananya Sharma", role: "Frontend Developer", type: "Video" },
                  { time: "01:00 PM", name: "Rohan Gupta", role: "SDE Intern", type: "In-person" },
                  { time: "04:00 PM", name: "Sneha Reddy", role: "Product Designer", type: "Video" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100 group hover:border-emerald-500 transition-all">
                    <div className="text-center min-w-[70px]">
                      <p className="text-sm font-black text-primary">{item.time}</p>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-primary">{item.name}</h4>
                      <p className="text-xs text-slate-500">{item.role}</p>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-slate-500 uppercase">
                      {item.type === 'Video' ? <Video size={12} /> : <UserCheck size={12} />}
                      {item.type}
                    </div>
                    <button className="px-5 py-2 bg-emerald-500 text-white text-xs font-bold rounded-xl hover:bg-emerald-600 transition-all opacity-0 group-hover:opacity-100">
                      Join
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Applications */}
            <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm">
              <h3 className="text-xl font-bold text-primary mb-8">Recent Applications</h3>
              <div className="space-y-6">
                {[
                  { name: "Sheetanshu Mohan", role: "Software Engineer", score: 92, time: "2h ago" },
                  { name: "Priya Varma", role: "Product Designer", score: 87, time: "5h ago" },
                  { name: "Aryan Khan", role: "Frontend Dev", score: 81, time: "Yesterday" },
                  { name: "Ishani Das", role: "Backend Dev", score: 76, time: "Yesterday" },
                  { name: "Kabir Singh", role: "ML Intern", score: 68, time: "2 days ago" },
                ].map((app, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-slate-400">
                      {app.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-0.5">
                        <h4 className="text-sm font-bold text-primary">{app.name}</h4>
                        <span className="text-[10px] text-slate-400 font-medium">{app.time}</span>
                      </div>
                      <p className="text-xs text-slate-500 font-medium">{app.role}</p>
                    </div>
                    <div className="text-right flex items-center gap-3">
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">AI Match</p>
                        <p className={`text-sm font-black ${app.score > 85 ? 'text-emerald-500' : 'text-amber-500'}`}>{app.score}%</p>
                      </div>
                      <button className="p-2 text-slate-400 hover:text-emerald-500 hover:bg-emerald-50 rounded-lg transition-all">
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ROW 4: TOP CANDIDATES */}
          <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <TrendingUp className="text-emerald-500" /> Top Candidates by AI Score
                </h3>
                <p className="text-sm text-slate-400">Candidates with the highest profile-job match across all listings</p>
              </div>
              <button className="text-sm font-bold text-emerald-600 hover:underline">Download Report</button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left border-b border-slate-100">
                    <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Rank</th>
                    <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Candidate Name</th>
                    <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">College / University</th>
                    <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">CGPA</th>
                    <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Skills Match</th>
                    <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Profile</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {[
                    { rank: 1, name: "Vikram Malhotra", college: "IIT Bombay", cgpa: "9.4", match: 98 },
                    { rank: 2, name: "Ananya Iyer", college: "BITS Pilani", cgpa: "9.2", match: 96 },
                    { rank: 3, name: "Rahul Deshmukh", college: "NIT Trichy", cgpa: "8.9", match: 94 },
                    { rank: 4, name: "Sanya Kapoor", college: "DTU Delhi", cgpa: "9.0", match: 92 },
                    { rank: 5, name: "Tanmay Bhat", college: "IIIT Hyderabad", cgpa: "8.7", match: 91 },
                  ].map((can, i) => (
                    <tr key={i} className="group hover:bg-slate-50/50 transition-colors">
                      <td className="py-5">
                        <span className={`w-6 h-6 flex items-center justify-center rounded-lg text-xs font-black ${i === 0 ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500'}`}>
                          {can.rank}
                        </span>
                      </td>
                      <td className="py-5 font-bold text-primary text-sm">{can.name}</td>
                      <td className="py-5 text-sm text-slate-500 font-medium">{can.college}</td>
                      <td className="py-5 text-center font-bold text-primary text-sm">{can.cgpa}</td>
                      <td className="py-5 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500" style={{ width: `${can.match}%` }} />
                          </div>
                          <span className="text-xs font-bold text-emerald-600">{can.match}%</span>
                        </div>
                      </td>
                      <td className="py-5 text-right">
                        <button className="px-4 py-2 bg-white border border-slate-200 text-xs font-bold rounded-lg hover:bg-slate-50 hover:border-emerald-200 transition-all">
                          View Profile
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

const StatCard = ({ label, value, icon, color }) => {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    indigo: "bg-indigo-50 text-indigo-600",
    amber: "bg-amber-50 text-amber-600",
    emerald: "bg-emerald-50 text-emerald-600",
    rose: "bg-rose-50 text-rose-600"
  };

  return (
    <div className="bg-white p-6 rounded-[28px] border border-slate-200 shadow-sm hover:shadow-md transition-all group">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${colors[color]}`}>
        {icon}
      </div>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
      <h4 className="text-2xl font-black text-primary">{value}</h4>
    </div>
  );
};

export default RecruiterDashboard;
