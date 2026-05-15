import React, { useState } from 'react';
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
  Cell
} from 'recharts';
import { 
  Search, 
  Filter, 
  ChevronRight, 
  Star, 
  CheckCircle, 
  XCircle, 
  Download, 
  Mail, 
  Phone, 
  FileText, 
  MessageSquare, 
  TrendingUp, 
  CheckCircle2, 
  Clock,
  MoreVertical,
  ExternalLink,
  Users,
  ShieldCheck,
  Send,
  Calendar,
  ArrowUpDown,
  Building2,
  X,
  AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const candidates = [
  { 
    id: 1, 
    name: 'Vikram Malhotra', 
    college: 'IIT Bombay', 
    branch: 'Computer Science', 
    cgpa: 9.4, 
    year: 2025, 
    score: 98, 
    skills: ['React', 'Node.js', 'System Design'],
    appliedDays: 2, 
    status: 'Shortlisted',
    email: 'vikram.m@iitb.ac.in',
    phone: '+91 98765 43210',
    summary: 'Exceptionally strong candidate with multiple internship experiences at Tier-1 tech firms. Highly proficient in system architecture and backend scalability.',
    matchData: [
      { category: 'Technical Skills', score: 95 },
      { category: 'DSA', score: 98 },
      { category: 'Experience', score: 90 },
      { category: 'Projects', score: 92 },
    ],
    strengths: ['Tier-1 College Academic Excellence', 'High-impact projects in React/Next.js', 'Prior internship at a Fortune 500 company'],
    weaknesses: ['Limited experience with cloud infrastructure', 'Could improve on public speaking/presentation'],
    submissionDate: '12 May, 2026'
  },
  { 
    id: 2, 
    name: 'Ananya Iyer', 
    college: 'BITS Pilani', 
    branch: 'Information Tech', 
    cgpa: 9.2, 
    year: 2025, 
    score: 96, 
    skills: ['Python', 'Django', 'ML'],
    appliedDays: 3, 
    status: 'Applied',
    email: 'ananya.i@bits-pilani.ac.in',
    phone: '+91 98765 43211',
    summary: 'Strong academic background with a focus on machine learning and backend development. Excellent problem-solving skills shown in assessments.',
    matchData: [
      { category: 'Technical Skills', score: 92 },
      { category: 'DSA', score: 94 },
      { category: 'Experience', score: 85 },
      { category: 'Projects', score: 98 },
    ],
    strengths: ['Deep understanding of ML algorithms', 'Strong Python/Django proficiency', 'High assessment scores'],
    weaknesses: ['Frontend skills are basic', 'Minimal team management exposure'],
    submissionDate: '11 May, 2026'
  },
  { 
    id: 3, 
    name: 'Sheetanshu Mohan', 
    college: 'IIT Delhi', 
    branch: 'Computer Science', 
    cgpa: 8.8, 
    year: 2025, 
    score: 91, 
    skills: ['React', 'Tailwind', 'Next.js'],
    appliedDays: 1, 
    status: 'Applied',
    email: 'sheetanshu.m@iitd.ac.in',
    phone: '+91 98765 43212',
    summary: 'Solid frontend developer with a deep understanding of React and modern CSS frameworks. Great eye for design and performance optimization.',
    matchData: [
      { category: 'Technical Skills', score: 96 },
      { category: 'DSA', score: 88 },
      { category: 'Experience', score: 80 },
      { category: 'Projects', score: 94 },
    ],
    strengths: ['Excellent UI/UX implementation', 'Performance optimization expert', 'Modern CSS wizardry'],
    weaknesses: ['Backend knowledge could be deeper', 'Relatively new to Node.js ecosystems'],
    submissionDate: '13 May, 2026'
  },
  { 
    id: 4, 
    name: 'Rahul Deshmukh', 
    college: 'NIT Trichy', 
    branch: 'Computer Science', 
    cgpa: 8.9, 
    year: 2025, 
    score: 88, 
    skills: ['Java', 'Spring Boot', 'SQL'],
    appliedDays: 5, 
    status: 'Rejected',
    email: 'rahul.d@nitt.edu',
    phone: '+91 98765 43213',
    summary: 'Proficient in Java/Spring ecosystem. Experience with database optimization. Slightly lower scores in frontend fundamentals.',
    matchData: [
      { category: 'Technical Skills', score: 85 },
      { category: 'DSA', score: 90 },
      { category: 'Experience', score: 88 },
      { category: 'Projects', score: 82 },
    ],
    strengths: ['Solid Java foundation', 'Database optimization expert', 'Strong enterprise pattern knowledge'],
    weaknesses: ['Weak React/Frontend fundamentals', 'Communication style is too technical'],
    submissionDate: '10 May, 2026'
  }
];

const CandidatePool = () => {
  const [selectedId, setSelectedId] = useState(1);
  const [activeTab, setActiveTab] = useState('AI Summary');
  const [stage, setStage] = useState('All');
  const [selectedCandidates, setSelectedCandidates] = useState([]);
  const [sortBy, setSortBy] = useState('AI Score');

  const currentCandidate = candidates.find(c => c.id === selectedId);

  const toggleSelect = (id) => {
    setSelectedCandidates(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const stages = ['All', 'Applied', 'Shortlisted', 'Assessment Sent', 'Interview', 'Offer', 'Rejected'];

  return (
    <div className="flex h-screen bg-slate-50 font-body overflow-hidden">
      <RecruiterSidebar />
      
      <main className="flex-1 ml-64 flex flex-col h-full relative">
        <TopBar userName="Sarah" companyName="Google" />
        
        {/* Header Section */}
        <header className="bg-white border-b border-slate-200 px-8 py-6 shrink-0">
          <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">
            <span className="hover:text-primary cursor-pointer">Dashboard</span>
            <ChevronRight size={10} />
            <span className="hover:text-primary cursor-pointer">My Jobs</span>
            <ChevronRight size={10} />
            <span className="text-emerald-600">Senior Software Engineer</span>
            <ChevronRight size={10} />
            <span>Candidates</span>
          </div>

          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center text-white">
                <Building2 size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-heading font-extrabold text-primary">Senior Software Engineer</h1>
                <p className="text-xs font-bold text-slate-400">Google • Mountain View, CA</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-center px-4 border-r border-slate-100 last:border-0">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Applied</p>
                <p className="text-lg font-black text-primary">248</p>
              </div>
              <div className="text-center px-4 border-r border-slate-100 last:border-0">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Shortlisted</p>
                <p className="text-lg font-black text-emerald-500">43</p>
              </div>
              <div className="text-center px-4 border-r border-slate-100 last:border-0">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Interviewed</p>
                <p className="text-lg font-black text-indigo-500">12</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-6">
              <div className="flex bg-slate-100 p-1 rounded-xl overflow-x-auto no-scrollbar">
                {stages.map(s => (
                  <button 
                    key={s} 
                    onClick={() => setStage(s)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${stage === s ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-primary'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input 
                  type="text" 
                  placeholder="Search by name, college, skills..."
                  className="w-full pl-12 pr-4 py-2.5 bg-slate-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
              <div className="flex items-center gap-2">
                <div className="relative group">
                  <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all">
                    <ArrowUpDown size={14} /> Sort: {sortBy}
                  </button>
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl p-2 hidden group-hover:block z-50">
                    {['AI Score ↓', 'CGPA ↓', 'Applied Date', 'Name'].map(option => (
                      <button 
                        key={option}
                        onClick={() => setSortBy(option)}
                        className="w-full text-left px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 rounded-lg transition-all"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
                <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-primary transition-all">
                  <Filter size={18} />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mr-2">Quick Filters:</span>
              <button className="px-3 py-1.5 bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase rounded-lg border border-emerald-100 hover:bg-emerald-100 transition-all">CGPA &gt; 7.5</button>
              <button className="px-3 py-1.5 bg-amber-50 text-amber-600 text-[10px] font-black uppercase rounded-lg border border-amber-100 hover:bg-amber-100 transition-all">No backlogs</button>
              <button className="px-3 py-1.5 bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase rounded-lg border border-indigo-100 hover:bg-indigo-100 transition-all">CS/IT only</button>
              <button className="px-3 py-1.5 bg-rose-50 text-rose-600 text-[10px] font-black uppercase rounded-lg border border-rose-100 hover:bg-rose-100 transition-all">Score &gt; 80%</button>
            </div>
          </div>
        </header>

        {/* Main Content Panels */}
        <div className="flex-1 flex overflow-hidden">
          
          {/* Left Panel: List */}
          <div className="w-[40%] border-r border-slate-200 overflow-y-auto custom-scrollbar bg-white">
            <div className="p-4 space-y-3">
              {candidates.map((can) => (
                <div 
                  key={can.id}
                  onClick={() => setSelectedId(can.id)}
                  className={`p-4 rounded-[24px] border transition-all cursor-pointer relative group ${selectedId === can.id ? 'bg-emerald-50 border-emerald-500 ring-4 ring-emerald-500/5' : 'bg-white border-slate-100 hover:border-emerald-200'}`}
                >
                  <div className="flex gap-4">
                    <div className="relative">
                      <input 
                        type="checkbox" 
                        className="absolute -left-2 -top-2 w-5 h-5 rounded-md border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer opacity-0 group-hover:opacity-100 checked:opacity-100 transition-opacity z-10"
                        checked={selectedCandidates.includes(can.id)}
                        onChange={(e) => { e.stopPropagation(); toggleSelect(can.id); }}
                      />
                      <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-slate-400 text-lg">
                        {can.name.charAt(0)}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-sm font-bold text-primary">{can.name}</h4>
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                          can.status === 'Shortlisted' ? 'bg-emerald-50 text-emerald-600' : 
                          can.status === 'Rejected' ? 'bg-rose-50 text-rose-600' : 'bg-slate-100 text-slate-500'
                        }`}>
                          {can.status}
                        </span>
                      </div>
                      <p className="text-[10px] font-bold text-slate-400 truncate mb-1">
                        {can.college} | {can.branch} | CGPA: {can.cgpa} | {can.year}
                      </p>
                      <p className="text-[10px] font-medium text-slate-400 mb-3 flex items-center gap-1">
                        <Clock size={10} /> Applied: {can.appliedDays} days ago
                      </p>
                      
                      <div className="flex items-center gap-3 mb-3">
                        <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${can.score}%` }}
                            className={`h-full ${can.score > 90 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                          />
                        </div>
                        <span className={`text-[10px] font-black ${can.score > 90 ? 'text-emerald-600' : 'text-amber-600'}`}>AI Match: {can.score}%</span>
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {can.skills.slice(0, 3).map(skill => (
                          <span key={skill} className="px-2 py-0.5 bg-slate-50 text-slate-500 text-[8px] font-black uppercase rounded-md border border-slate-100">{skill}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="absolute right-4 bottom-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1.5 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-amber-500 hover:border-amber-200" title="Star"><Star size={14} /></button>
                    <button className="p-1.5 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-emerald-500 hover:border-emerald-200" title="Shortlist"><CheckCircle size={14} /></button>
                    <button className="p-1.5 bg-white border border-slate-200 rounded-lg text-slate-400 hover:text-rose-500 hover:border-rose-200" title="Reject"><XCircle size={14} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Panel: Detail */}
          <div className="flex-1 overflow-y-auto custom-scrollbar bg-slate-50">
            <AnimatePresence mode="wait">
              {currentCandidate ? (
                <motion.div 
                  key={currentCandidate.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-8 space-y-8"
                >
                  {/* Detail Header */}
                  <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm flex items-start justify-between">
                    <div className="flex gap-6">
                      <div className="w-20 h-20 rounded-3xl bg-indigo-50 text-accent flex items-center justify-center font-black text-3xl">
                        {currentCandidate.name.charAt(0)}
                      </div>
                      <div className="space-y-3">
                        <div>
                          <h2 className="text-2xl font-bold text-primary">{currentCandidate.name}</h2>
                          <p className="text-sm font-medium text-slate-500">{currentCandidate.college} | Class of {currentCandidate.year}</p>
                        </div>
                        <div className="flex gap-4">
                          <span className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                            <Mail size={14} /> {currentCandidate.email}
                          </span>
                          <span className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                            <Phone size={14} /> {currentCandidate.phone}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2 pt-2">
                          <button className="px-4 py-2 bg-emerald-500 text-white text-xs font-bold rounded-xl hover:bg-emerald-600 transition-all">Shortlist</button>
                          <button className="px-4 py-2 bg-indigo-500 text-white text-xs font-bold rounded-xl hover:bg-indigo-600 transition-all">Send Assessment</button>
                          <button className="px-4 py-2 bg-amber-500 text-white text-xs font-bold rounded-xl hover:bg-amber-600 transition-all">Schedule Interview</button>
                          <button className="px-4 py-2 bg-rose-50 text-rose-600 text-xs font-bold rounded-xl hover:bg-rose-100 transition-all">Reject</button>
                        </div>
                      </div>
                    </div>
                    <div className="text-right space-y-4">
                      <div className="inline-block">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Current Status</p>
                        <select className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-primary outline-none">
                          <option>{currentCandidate.status}</option>
                          {stages.filter(s => s !== 'All' && s !== currentCandidate.status).map(s => (
                            <option key={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                      <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition-all">
                        <Download size={14} /> Download Resume
                      </button>
                    </div>
                  </div>

                  {/* Tabs Section */}
                  <div className="space-y-6">
                    <div className="flex border-b border-slate-200 overflow-x-auto no-scrollbar">
                      {['AI Summary', 'Resume', 'Assessments', 'Notes'].map(tab => (
                        <button 
                          key={tab}
                          onClick={() => setActiveTab(tab)}
                          className={`px-8 py-4 text-xs font-black uppercase tracking-widest relative transition-all whitespace-nowrap ${activeTab === tab ? 'text-emerald-600' : 'text-slate-400 hover:text-primary'}`}
                        >
                          {tab}
                          {activeTab === tab && (
                            <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-1 bg-emerald-500 rounded-t-full" />
                          )}
                        </button>
                      ))}
                    </div>

                    <div className="min-h-[400px]">
                      {activeTab === 'AI Summary' && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                          <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm space-y-6">
                            <div className="flex items-center gap-2 text-emerald-600">
                              <ShieldCheck size={20} />
                              <h3 className="text-lg font-bold">AI Candidate Verdict</h3>
                            </div>
                            <p className="text-sm font-medium text-slate-600 leading-relaxed italic border-l-4 border-emerald-500 pl-4 py-2">
                              "{currentCandidate.summary}"
                            </p>
                            <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                              <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest">Recommended for role?</span>
                              <span className="px-4 py-1.5 bg-emerald-600 text-white text-[10px] font-black uppercase rounded-lg">Yes - Strong Match</span>
                            </div>
                            <div className="grid grid-cols-1 gap-6">
                              <div className="space-y-4">
                                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Strengths</h4>
                                <ul className="space-y-2">
                                  {currentCandidate.strengths.map((s, i) => (
                                    <li key={i} className="flex items-center gap-2 text-xs font-bold text-slate-700">
                                      <CheckCircle2 size={14} className="text-emerald-500" /> {s}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div className="space-y-4">
                                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Potential Weaknesses</h4>
                                <ul className="space-y-2">
                                  {currentCandidate.weaknesses.map((w, i) => (
                                    <li key={i} className="flex items-center gap-2 text-xs font-bold text-slate-700">
                                      <AlertTriangle size={14} className="text-amber-500" /> {w}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>

                          <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm">
                            <h3 className="text-lg font-bold text-primary mb-8">AI Match Score Breakdown</h3>
                            <div className="h-[250px] w-full">
                              <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={currentCandidate.matchData} layout="vertical" margin={{ left: -20, right: 30 }}>
                                  <XAxis type="number" domain={[0, 100]} hide />
                                  <YAxis dataKey="category" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }} width={100} />
                                  <Tooltip cursor={{ fill: 'transparent' }} />
                                  <Bar dataKey="score" radius={[0, 10, 10, 0]} barSize={20}>
                                    {currentCandidate.matchData.map((entry, index) => (
                                      <Cell key={`cell-${index}`} fill={entry.score > 90 ? '#10b981' : '#6366f1'} />
                                    ))}
                                  </Bar>
                                </BarChart>
                              </ResponsiveContainer>
                            </div>
                          </div>
                        </div>
                      )}

                      {activeTab === 'Resume' && (
                        <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden h-[600px] relative flex flex-col items-center justify-center text-center p-12 space-y-4">
                          <FileText size={64} className="text-slate-200" />
                          <h3 className="text-xl font-bold text-primary">Resume Viewer</h3>
                          <p className="text-sm text-slate-500 max-w-sm">Embedding PDF rendering engine... Preview will appear here. For now, you can download the file.</p>
                          <button className="px-8 py-4 bg-primary text-white font-bold rounded-2xl hover:bg-slate-900 transition-all flex items-center gap-2">
                            <Download size={20} /> Download PDF
                          </button>
                          {/* Placeholder for iframe */}
                          <div className="absolute inset-4 bg-slate-100 rounded-2xl border-2 border-dashed border-slate-200 flex items-center justify-center opacity-50 pointer-events-none">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">PDF Content Emulation Area</p>
                          </div>
                        </div>
                      )}

                      {activeTab === 'Assessments' && (
                        <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm space-y-8">
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Score</p>
                              <h4 className="text-2xl font-black text-emerald-500">94/100</h4>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Time Taken</p>
                              <h4 className="text-2xl font-black text-primary">42m</h4>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Status</p>
                              <h4 className="text-2xl font-black text-indigo-500">Passed</h4>
                            </div>
                            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Submitted</p>
                              <h4 className="text-lg font-black text-slate-600">{currentCandidate.submissionDate}</h4>
                            </div>
                          </div>
                          
                          <div className="space-y-4">
                            <h3 className="text-sm font-bold text-primary uppercase tracking-wider">Sectional Performance</h3>
                            {[
                              { label: 'Data Structures', score: '100%' },
                              { label: 'Algorithms', score: '92%' },
                              { label: 'System Design', score: '85%' },
                              { label: 'General Aptitude', score: '96%' },
                            ].map((sec, i) => (
                              <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                                <span className="text-xs font-bold text-slate-700">{sec.label}</span>
                                <span className="text-xs font-black text-emerald-600">{sec.score}</span>
                              </div>
                            ))}
                          </div>
                          
                          <button className="w-full py-4 bg-white border border-slate-200 text-primary font-bold rounded-2xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                            View Detailed Proctored Report <ExternalLink size={16} />
                          </button>
                        </div>
                      )}

                      {activeTab === 'Notes' && (
                        <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm space-y-8">
                          <div className="space-y-4">
                            <h3 className="text-sm font-bold text-primary uppercase tracking-wider">Internal Recruiter Notes</h3>
                            <textarea 
                              placeholder="Add your internal notes here..."
                              className="w-full p-6 bg-slate-50 border border-slate-200 rounded-[24px] focus:outline-none focus:border-emerald-500 transition-all text-sm font-medium min-h-[150px] resize-none"
                            />
                            <div className="flex justify-end">
                              <button className="px-8 py-3 bg-emerald-500 text-white font-bold rounded-xl hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-100">
                                Save Note
                              </button>
                            </div>
                          </div>
                          
                          <div className="space-y-4">
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">History</h4>
                            {[
                              { author: 'Sarah Chen', date: 'Today, 11:30 AM', content: 'Candidate was very confident in the resume screening call. Deep knowledge of React internals.' },
                              { author: 'Sarah Chen', date: '12 May, 04:15 PM', content: 'Skills match looks very promising. Need to verify system design depth in the next round.' },
                            ].map((note, i) => (
                              <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-xs font-bold text-primary">{note.author}</span>
                                  <span className="text-[10px] text-slate-400 font-medium">{note.date}</span>
                                </div>
                                <p className="text-xs text-slate-600 leading-relaxed">{note.content}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-12 space-y-4">
                  <Users size={64} className="text-slate-200" />
                  <h3 className="text-xl font-bold text-primary">Select a candidate to review</h3>
                  <p className="text-sm text-slate-500">Choose a profile from the left list to see detailed AI insights and resumes.</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Bulk Actions Bar */}
        <AnimatePresence>
          {selectedCandidates.length > 0 && (
            <motion.div 
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[60] bg-slate-900 text-white px-8 py-4 rounded-3xl shadow-2xl flex items-center gap-8 border border-white/10 backdrop-blur-xl"
            >
              <div className="flex items-center gap-3 pr-8 border-r border-white/10">
                <span className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center font-black text-sm">{selectedCandidates.length}</span>
                <span className="text-sm font-bold">Candidates Selected</span>
              </div>
              <div className="flex gap-4">
                <button className="px-5 py-2 bg-white text-primary text-xs font-bold rounded-xl hover:bg-slate-100 transition-all flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-500" /> Shortlist Selected
                </button>
                <button className="px-5 py-2 bg-indigo-500 text-white text-xs font-bold rounded-xl hover:bg-indigo-600 transition-all flex items-center gap-2">
                  <Send size={16} /> Send Assessment
                </button>
                <button className="px-5 py-2 bg-rose-500 text-white text-xs font-bold rounded-xl hover:bg-rose-600 transition-all flex items-center gap-2">
                  <XCircle size={16} /> Reject Selected
                </button>
                <button className="px-5 py-2 bg-white/10 text-white text-xs font-bold rounded-xl hover:bg-white/20 transition-all flex items-center gap-2">
                  <FileText size={16} /> Export CSV
                </button>
              </div>
              <button 
                onClick={() => setSelectedCandidates([])}
                className="p-2 hover:bg-white/10 rounded-lg transition-all"
              >
                <X size={20} className="text-slate-400" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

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
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default CandidatePool;
