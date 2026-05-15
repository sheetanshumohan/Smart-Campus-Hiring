import React from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import TopBar from '../../components/dashboard/TopBar';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { 
  Briefcase, 
  FileCheck, 
  Clock, 
  AlertCircle, 
  MapPin, 
  DollarSign, 
  ChevronRight,
  TrendingUp
} from 'lucide-react';

const skillData = [
  { name: 'React', current: 80, demand: 95 },
  { name: 'Node.js', current: 65, demand: 85 },
  { name: 'Python', current: 40, demand: 90 },
  { name: 'SQL', current: 75, demand: 80 },
  { name: 'Docker', current: 20, demand: 70 },
];

const Dashboard = () => {
  return (
    <div className="flex min-h-screen bg-slate-50 font-body">
      <Sidebar />
      
      <main className="flex-1 ml-64 min-h-screen">
        <TopBar userName="Sheetanshu" />
        
        <div className="p-8 space-y-8 animate-in fade-in duration-700">
          
          {/* ROW 1: STAT CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard 
              label="Profile Completion" 
              value="72%" 
              subValue="Complete your skills" 
              icon={<UserProgress percent={72} />} 
              isProgress
            />
            <StatCard 
              label="Applications Sent" 
              value="8" 
              subValue="+2 this week" 
              icon={<Briefcase className="text-blue-600" />} 
              bgColor="bg-blue-50"
            />
            <StatCard 
              label="Interviews Scheduled" 
              value="2" 
              subValue="Next: Tomorrow" 
              icon={<Clock className="text-emerald-600" />} 
              bgColor="bg-emerald-50"
            />
            <StatCard 
              label="Assessments Pending" 
              value="3" 
              subValue="Due in 2 days" 
              icon={<AlertCircle className="text-amber-600" />} 
              bgColor="bg-amber-50"
            />
          </div>

          {/* ROW 2: JOBS & PIPELINE */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Recommended Jobs */}
            <div className="lg:col-span-7 bg-white rounded-[24px] p-6 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-primary flex items-center gap-2">
                  Recommended Jobs for You
                </h3>
                <button className="text-sm font-bold text-accent hover:underline">View All Jobs →</button>
              </div>
              
              <div className="space-y-4">
                {[
                  { company: "Google", role: "Software Engineer", loc: "Bangalore", ctc: "24-32 LPA", match: 92, logo: "G" },
                  { company: "Microsoft", role: "Data Scientist", loc: "Hyderabad", ctc: "20-28 LPA", match: 87, logo: "M" },
                  { company: "Amazon", role: "SDE Intern", loc: "Remote", ctc: "1.2L / month", match: 81, logo: "A" },
                ].map((job, i) => (
                  <div key={i} className="group p-4 rounded-2xl border border-slate-100 hover:border-accent/30 hover:bg-indigo-50/20 transition-all">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center font-bold text-slate-400 group-hover:bg-white transition-colors">
                        {job.logo}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-bold text-primary">{job.role}</h4>
                          <span className="px-2 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-full">
                            Match: {job.match}%
                          </span>
                        </div>
                        <p className="text-xs font-medium text-slate-500 mb-3">{job.company}</p>
                        <div className="flex items-center gap-4 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                          <span className="flex items-center gap-1"><MapPin size={12} /> {job.loc}</span>
                          <span className="flex items-center gap-1"><DollarSign size={12} /> {job.ctc}</span>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <button className="px-4 py-2 bg-accent text-white text-xs font-bold rounded-lg hover:bg-indigo-600 transition-all">Apply</button>
                        <button className="px-4 py-2 bg-white border border-slate-200 text-xs font-bold rounded-lg hover:bg-slate-50 transition-all">Save</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Application Pipeline */}
            <div className="lg:col-span-5 bg-white rounded-[24px] p-6 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-primary mb-6">Application Status Pipeline</h3>
              <div className="space-y-6">
                {[
                  { company: "Meta", status: "Interview", date: "Today, 4:00 PM", active: 4 },
                  { company: "Netflix", status: "Assessment", date: "Due in 2 days", active: 3 },
                  { company: "Infosys", status: "Shortlisted", date: "24 May 2026", active: 2 },
                ].map((item, i) => (
                  <div key={i} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-primary">{item.company}</p>
                      <span className="text-[10px] font-bold text-accent uppercase">{item.status}</span>
                    </div>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map(step => (
                        <div key={step} className={`h-1.5 flex-1 rounded-full ${step <= item.active ? 'bg-accent' : 'bg-slate-100'}`} />
                      ))}
                    </div>
                    <p className="text-[10px] text-slate-400 font-medium">{item.date}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ROW 3: EVENTS & SKILL GAP */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Upcoming Events */}
            <div className="bg-white rounded-[24px] p-6 border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-primary mb-6">Upcoming Events / Interviews</h3>
              <div className="space-y-4">
                {[
                  { date: "15 May", company: "Zomato", type: "Technical Interview", time: "10:30 AM", mode: "Online" },
                  { date: "18 May", company: "Adobe", type: "Cognitive Assessment", time: "02:00 PM", mode: "Online" },
                  { date: "22 May", company: "HCL Tech", type: "Pre-placement Talk", time: "11:00 AM", mode: "Campus" },
                ].map((event, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 group hover:border-accent transition-all">
                    <div className="bg-white w-12 h-12 rounded-xl flex flex-col items-center justify-center border border-slate-100">
                      <span className="text-[10px] font-bold text-slate-400 uppercase leading-none">{event.date.split(' ')[1]}</span>
                      <span className="text-lg font-bold text-primary leading-tight">{event.date.split(' ')[0]}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-primary">{event.company}</h4>
                      <p className="text-xs text-slate-500">{event.type}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-primary">{event.time}</p>
                      <p className="text-[10px] text-slate-400 font-medium">{event.mode}</p>
                    </div>
                    <button className="p-2 text-accent hover:bg-indigo-50 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                      <ChevronRight size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Skill Gap Alert */}
            <div className="bg-white rounded-[24px] p-6 border border-slate-200 shadow-sm overflow-hidden">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-primary">Skill Gap Alert (AI)</h3>
                <TrendingUp size={18} className="text-accent" />
              </div>
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={skillData} barGap={8}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700, fill: '#64748b'}} />
                    <YAxis hide />
                    <Tooltip 
                      contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                    />
                    <Legend iconType="circle" wrapperStyle={{fontSize: 10, fontWeight: 700}} />
                    <Bar dataKey="current" name="Your Level" fill="#6366F1" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="demand" name="Market Demand" fill="#E2E8F0" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
                <p className="text-xs text-slate-500 font-medium max-w-[200px]">Focus on <span className="text-primary font-bold">Python & Docker</span> to unlock 15+ more jobs.</p>
                <button className="px-5 py-2.5 bg-accent text-white text-xs font-bold rounded-xl hover:bg-indigo-600 shadow-lg shadow-indigo-100">Improve These Skills</button>
              </div>
            </div>
          </div>

          {/* ROW 4: RECENT ACTIVITY */}
          <div className="bg-white rounded-[24px] p-8 border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-primary mb-8">Recent Activity Feed</h3>
            <div className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
              {[
                { text: "You applied to Infosys for Software Engineer role", time: "2 hours ago", color: "bg-blue-500" },
                { text: "Assessment completed for Meta: Cognitive Ability Test", time: "Yesterday", color: "bg-emerald-500" },
                { text: "Scheduled a Mock Interview with AI for Data Analyst role", time: "2 days ago", color: "bg-accent" },
                { text: "Profile updated: Added Python and SQL skills", time: "3 days ago", color: "bg-amber-500" },
              ].map((activity, i) => (
                <div key={i} className="flex gap-6 relative z-10">
                  <div className={`w-6 h-6 rounded-full ${activity.color} border-4 border-white shadow-sm flex-shrink-0`} />
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-slate-700">{activity.text}</p>
                    <p className="text-xs text-slate-400">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

const StatCard = ({ label, value, subValue, icon, isProgress, bgColor = "bg-white" }) => (
  <div className={`p-6 rounded-[24px] border border-slate-200 shadow-sm flex items-center justify-between group transition-all hover:border-accent hover:shadow-md ${bgColor}`}>
    <div>
      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">{label}</p>
      <h4 className="text-3xl font-heading font-extrabold text-primary mb-1">{value}</h4>
      <p className="text-[10px] font-medium text-slate-400">{subValue}</p>
    </div>
    <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-transform group-hover:scale-110 duration-300 ${isProgress ? '' : 'bg-white shadow-inner'}`}>
      {icon}
    </div>
  </div>
);

const UserProgress = ({ percent }) => (
  <div className="relative w-14 h-14">
    <svg className="w-full h-full -rotate-90">
      <circle className="text-slate-100" strokeWidth="4" stroke="currentColor" fill="transparent" r="24" cx="28" cy="28" />
      <circle 
        className="text-accent" 
        strokeWidth="4" 
        strokeDasharray={2 * Math.PI * 24} 
        strokeDashoffset={2 * Math.PI * 24 * (1 - percent / 100)} 
        strokeLinecap="round" 
        stroke="currentColor" 
        fill="transparent" 
        r="24" 
        cx="28" 
        cy="28" 
      />
    </svg>
    <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-primary">{percent}%</span>
  </div>
);

export default Dashboard;
