import React, { useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import TopBar from '../../components/dashboard/TopBar';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer,
  Legend,
  Tooltip
} from 'recharts';
import { 
  Search, 
  Target, 
  TrendingUp, 
  ExternalLink, 
  BookOpen, 
  ChevronRight,
  ChevronDown,
  Download,
  RefreshCw,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const jobRoles = [
  { id: 'swe', title: 'Software Engineer', icon: <Target className="text-blue-500" /> },
  { id: 'ds', title: 'Data Scientist', icon: <Target className="text-emerald-500" /> },
  { id: 'devops', title: 'DevOps Engineer', icon: <Target className="text-purple-500" /> },
  { id: 'pm', title: 'Product Manager', icon: <Target className="text-orange-500" /> },
  { id: 'ml', title: 'ML Engineer', icon: <Target className="text-rose-500" /> },
];

const mockAnalysisData = {
  matchPercentage: 63,
  status: 'Needs Work',
  statusColor: 'text-amber-500',
  radarData: [
    { subject: 'DSA', A: 85, B: 90, fullMark: 100 },
    { subject: 'System Design', A: 40, B: 80, fullMark: 100 },
    { subject: 'Frontend', A: 70, B: 85, fullMark: 100 },
    { subject: 'Backend', A: 60, B: 90, fullMark: 100 },
    { subject: 'Database', A: 75, B: 80, fullMark: 100 },
    { subject: 'DevOps', A: 30, B: 70, fullMark: 100 },
  ],
  skillGaps: [
    { skill: 'System Design', yours: 40, required: 80, gap: 'Medium', status: 'partial', resources: [
      { name: 'Grokking System Design', url: '#' },
      { name: 'System Design Interview (YouTube)', url: '#' }
    ]},
    { skill: 'DevOps (Docker/K8s)', yours: 30, required: 70, gap: 'High', status: 'missing', resources: [
      { name: 'Docker for Beginners', url: '#' },
      { name: 'Kubernetes Crash Course', url: '#' }
    ]},
    { skill: 'DSA', yours: 85, required: 90, gap: 'Low', status: 'met', resources: [
      { name: 'LeetCode Premium', url: '#' }
    ]},
    { skill: 'React.js', yours: 70, required: 85, gap: 'Medium', status: 'partial', resources: [
      { name: 'Advanced React Docs', url: '#' }
    ]},
  ],
  roadmap: [
    { 
      week: 'Week 1–2', 
      title: 'Master System Design Fundamentals', 
      topics: ['Scalability', 'Load Balancing', 'Caching Strategies'],
      links: [{ name: 'System Design Primer', url: '#' }]
    },
    { 
      week: 'Week 3–4', 
      title: 'Containerization & Orchestration', 
      topics: ['Docker Fundamentals', 'Kubernetes Basics', 'CI/CD Pipelines'],
      links: [{ name: 'Docker Docs', url: '#' }]
    },
    { 
      week: 'Week 5–6', 
      title: 'Build a Full-Stack Scalable Project', 
      topics: ['Microservices Architecture', 'Redis Integration', 'Performance Monitoring'],
      links: [{ name: 'Project Guide', url: '#' }]
    },
  ],
  courses: [
    { title: 'Mastering System Design', platform: 'Coursera', duration: '8 Weeks', rating: 4.8, image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=200' },
    { title: 'Docker & Kubernetes Mastery', platform: 'Udemy', duration: '6 Weeks', rating: 4.9, image: 'https://images.unsplash.com/photo-1605745341112-85968b193ef5?auto=format&fit=crop&q=80&w=200' },
    { title: 'Advanced React Patterns', platform: 'Frontend Masters', duration: '4 Weeks', rating: 4.7, image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=200' },
    { title: 'Database Optimization', platform: 'Pluralsight', duration: '5 Weeks', rating: 4.6, image: 'https://images.unsplash.com/photo-1544383335-c54786d522f8?auto=format&fit=crop&q=80&w=200' },
  ]
};

const SkillGap = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [selectedJob, setSelectedJob] = useState('');
  const [expandedRoadmapStep, setExpandedRoadmapStep] = useState(null);

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    // Simulate AI analysis delay
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
    }, 2000);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-body">
      <Sidebar />
      
      <main className="flex-1 ml-64 min-h-screen">
        <TopBar userName="Sheetanshu" />
        
        <div className="p-8 space-y-8 max-w-7xl mx-auto">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-3xl font-heading font-extrabold text-primary">Skill Gap Analyzer</h1>
            <p className="text-slate-500 font-medium italic">"Know exactly what skills you need to land your dream job"</p>
          </div>

          {/* Section 1: Target Job Selection */}
          {!showResults && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-xl shadow-slate-200/50"
            >
              <div className="max-w-2xl mx-auto space-y-8">
                <div className="text-center space-y-2">
                  <h2 className="text-xl font-bold text-primary">Choose Your Destination</h2>
                  <p className="text-sm text-slate-400">Tell us what role you're aiming for, and we'll analyze the path.</p>
                </div>

                <div className="relative group">
                  <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                    <Search className="text-slate-400 group-focus-within:text-accent transition-colors" size={20} />
                  </div>
                  <input 
                    type="text" 
                    placeholder="Enter your target job role"
                    className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all text-primary font-medium"
                    value={selectedJob}
                    onChange={(e) => setSelectedJob(e.target.value)}
                  />
                  <div className="absolute inset-y-2 right-2">
                    <button 
                      onClick={handleAnalyze}
                      disabled={!selectedJob || isAnalyzing}
                      className="h-full px-6 bg-accent text-white font-bold rounded-xl hover:bg-indigo-600 disabled:bg-slate-200 disabled:cursor-not-allowed transition-all flex items-center gap-2"
                    >
                      {isAnalyzing ? <RefreshCw className="animate-spin" size={18} /> : <Sparkles size={18} />}
                      {isAnalyzing ? 'Analyzing...' : 'Analyze My Skills'}
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">Or select from popular roles</p>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    {jobRoles.map((role) => (
                      <button 
                        key={role.id}
                        onClick={() => setSelectedJob(role.title)}
                        className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all ${selectedJob === role.title ? 'bg-indigo-50 border-accent' : 'bg-white border-slate-100 hover:border-accent/30'}`}
                      >
                        <div className="mb-2 p-3 bg-slate-50 rounded-xl group-hover:bg-white transition-colors">
                          {role.icon}
                        </div>
                        <span className="text-[10px] font-bold text-center leading-tight uppercase tracking-wide">{role.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Section 2: Results */}
          <AnimatePresence>
            {showResults && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-8"
              >
                {/* Summary Banner */}
                <div className="bg-gradient-to-r from-indigo-600 to-violet-700 rounded-[32px] p-8 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                  <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="space-y-4 flex-1">
                      <div className="inline-flex items-center gap-2 px-4 py-1 bg-white/20 rounded-full backdrop-blur-md">
                        <Sparkles size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-wider">AI Analysis Complete</span>
                      </div>
                      <h2 className="text-3xl font-bold">You match <span className="text-amber-300">{mockAnalysisData.matchPercentage}%</span> of requirements for {selectedJob}</h2>
                      <div className="space-y-2">
                        <div className="h-3 w-full bg-white/20 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${mockAnalysisData.matchPercentage}%` }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className="h-full bg-amber-400"
                          />
                        </div>
                        <div className="flex justify-between items-center text-sm font-bold">
                          <span>Growth Mindset Needed</span>
                          <span className="bg-amber-400 text-indigo-900 px-3 py-1 rounded-lg uppercase text-[10px] tracking-widest">{mockAnalysisData.status}</span>
                        </div>
                      </div>
                    </div>
                    <div className="w-48 h-48 bg-white/10 rounded-[32px] backdrop-blur-xl border border-white/20 flex flex-col items-center justify-center p-6 text-center">
                      <p className="text-[10px] font-bold uppercase opacity-60 mb-2">Estimated Readiness</p>
                      <span className="text-5xl font-black mb-1">~3m</span>
                      <p className="text-xs font-medium">To Bridge Gaps</p>
                    </div>
                  </div>
                </div>

                {/* Radar & Table Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Radar Chart */}
                  <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm flex flex-col items-center">
                    <h3 className="text-lg font-bold text-primary mb-8 self-start">Skill Match Analysis</h3>
                    <div className="w-full h-[350px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={mockAnalysisData.radarData}>
                          <PolarGrid stroke="#e2e8f0" />
                          <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12, fontWeight: 700 }} />
                          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                          <Radar
                            name="Your Skills"
                            dataKey="A"
                            stroke="#6366f1"
                            fill="#6366f1"
                            fillOpacity={0.6}
                          />
                          <Radar
                            name="Required Skills"
                            dataKey="B"
                            stroke="#e2e8f0"
                            fill="#94a3b8"
                            fillOpacity={0.1}
                          />
                          <Tooltip 
                            contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                          />
                          <Legend wrapperStyle={{ paddingTop: '20px', fontWeight: 700, fontSize: '12px' }} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Skill Gap Table */}
                  <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm overflow-hidden">
                    <h3 className="text-lg font-bold text-primary mb-6">Detailed Gap Breakdown</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="text-left border-b border-slate-100">
                            <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Skill</th>
                            <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Level</th>
                            <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Gap</th>
                            <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Resources</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {mockAnalysisData.skillGaps.map((item, i) => (
                            <tr key={i} className="group hover:bg-slate-50/50 transition-colors">
                              <td className="py-4">
                                <p className="text-sm font-bold text-primary">{item.skill}</p>
                                <span className="text-[10px] text-slate-400 font-medium">Req: {item.required}%</span>
                              </td>
                              <td className="py-4">
                                <div className="flex items-center gap-2">
                                  <div className="flex-1 h-1.5 w-16 bg-slate-100 rounded-full overflow-hidden">
                                    <div 
                                      className={`h-full rounded-full ${item.status === 'met' ? 'bg-emerald-500' : item.status === 'partial' ? 'bg-amber-500' : 'bg-rose-500'}`} 
                                      style={{ width: `${item.yours}%` }}
                                    />
                                  </div>
                                  <span className="text-xs font-bold text-slate-600">{item.yours}%</span>
                                </div>
                              </td>
                              <td className="py-4 text-center">
                                <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-tight ${item.status === 'met' ? 'bg-emerald-50 text-emerald-600' : item.status === 'partial' ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'}`}>
                                  {item.gap}
                                </span>
                              </td>
                              <td className="py-4 text-right">
                                <div className="flex flex-col items-end gap-1">
                                  {item.resources.slice(0, 1).map((res, idx) => (
                                    <a key={idx} href={res.url} className="text-[10px] font-bold text-accent hover:underline flex items-center gap-1">
                                      {res.name} <ExternalLink size={10} />
                                    </a>
                                  ))}
                                  {item.resources.length > 1 && <span className="text-[10px] text-slate-400">+{item.resources.length - 1} more</span>}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* Section 3: Learning Roadmap */}
                <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-sm">
                  <h3 className="text-xl font-bold text-primary mb-8 flex items-center gap-2">
                    <TrendingUp className="text-accent" /> Personalized Learning Roadmap
                  </h3>
                  
                  <div className="relative">
                    {/* Horizontal Line */}
                    <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 hidden md:block" />
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                      {mockAnalysisData.roadmap.map((step, i) => (
                        <div key={i} className="space-y-4">
                          <button 
                            onClick={() => setExpandedRoadmapStep(expandedRoadmapStep === i ? null : i)}
                            className={`w-full text-left p-6 rounded-2xl border transition-all ${expandedRoadmapStep === i ? 'bg-indigo-50 border-accent ring-4 ring-accent/5' : 'bg-white border-slate-100 hover:border-accent/30 shadow-sm'}`}
                          >
                            <div className="flex justify-between items-start mb-4">
                              <span className="px-3 py-1 bg-accent/10 text-accent text-[10px] font-black uppercase tracking-widest rounded-lg">{step.week}</span>
                              {expandedRoadmapStep === i ? <ChevronDown size={18} className="text-accent" /> : <ChevronRight size={18} className="text-slate-400" />}
                            </div>
                            <h4 className="font-bold text-primary mb-2">{step.title}</h4>
                            <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                              <BookOpen size={14} />
                              {step.topics.length} core topics
                            </div>
                          </button>

                          <AnimatePresence>
                            {expandedRoadmapStep === i && (
                              <motion.div 
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                              >
                                <div className="bg-slate-50/80 rounded-2xl p-4 border border-slate-100 space-y-3">
                                  <ul className="space-y-2">
                                    {step.topics.map((topic, idx) => (
                                      <li key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-600">
                                        <CheckCircle2 size={12} className="text-emerald-500" />
                                        {topic}
                                      </li>
                                    ))}
                                  </ul>
                                  <div className="pt-3 border-t border-slate-200">
                                    {step.links.map((link, idx) => (
                                      <a key={idx} href={link.url} className="text-xs font-bold text-accent hover:underline flex items-center gap-1">
                                        Resource: {link.name} <ExternalLink size={12} />
                                      </a>
                                    ))}
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Section 4: Recommended Courses */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-primary">Recommended Courses for You</h3>
                    <button className="text-sm font-bold text-accent hover:underline">View All Recommendations →</button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {mockAnalysisData.courses.map((course, i) => (
                      <div key={i} className="group bg-white rounded-3xl border border-slate-100 p-4 hover:border-accent hover:shadow-xl hover:shadow-indigo-500/10 transition-all">
                        <div className="relative h-32 rounded-2xl overflow-hidden mb-4">
                          <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                          <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-[10px] font-black text-primary">
                            ★ {course.rating}
                          </div>
                        </div>
                        <h4 className="font-bold text-primary text-sm mb-1 line-clamp-2">{course.title}</h4>
                        <p className="text-[10px] text-slate-400 font-bold uppercase mb-4">{course.platform} • {course.duration}</p>
                        <button className="w-full py-2.5 bg-slate-50 group-hover:bg-accent group-hover:text-white text-primary text-xs font-bold rounded-xl transition-all">
                          Start Learning
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="flex flex-col md:flex-row items-center justify-center gap-4 pt-8">
                  <button 
                    onClick={() => { setShowResults(false); setSelectedJob(''); }}
                    className="px-8 py-4 bg-white border border-slate-200 text-primary font-bold rounded-2xl hover:bg-slate-50 transition-all flex items-center gap-2"
                  >
                    <RefreshCw size={18} />
                    Re-analyze My Skills
                  </button>
                  <button className="px-8 py-4 bg-primary text-white font-bold rounded-2xl hover:bg-slate-900 transition-all flex items-center gap-2 shadow-lg shadow-primary/20">
                    <Download size={18} />
                    Download Report as PDF
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Tips Section */}
          {!showResults && !isAnalyzing && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
              {[
                { icon: <Target className="text-blue-500" />, title: "Market Precision", desc: "Our AI scans thousands of live job descriptions to give you real requirements." },
                { icon: <CheckCircle2 className="text-emerald-500" />, title: "Skill Validation", desc: "We compare your verified profile skills against industry benchmarks." },
                { icon: <AlertCircle className="text-rose-500" />, title: "Actionable Path", desc: "Don't just see gaps—get a week-by-week roadmap to bridge them." },
              ].map((tip, i) => (
                <div key={i} className="flex gap-4 p-6 rounded-[24px] bg-white border border-slate-100 shadow-sm">
                  <div className="p-3 bg-slate-50 rounded-xl h-fit">{tip.icon}</div>
                  <div>
                    <h4 className="font-bold text-sm text-primary mb-1">{tip.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{tip.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default SkillGap;
