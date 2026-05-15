import React, { useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import TopBar from '../../components/dashboard/TopBar';
import { 
  Search, 
  MapPin, 
  Briefcase, 
  DollarSign, 
  Calendar, 
  Bookmark, 
  BookmarkCheck,
  Filter,
  ChevronDown,
  Sparkles,
  ExternalLink,
  Share2,
  Clock,
  Building2,
  Globe,
  Users,
  Target,
  Zap,
  CheckCircle2
} from 'lucide-react';
import toast from 'react-hot-toast';

const mockJobs = [
  {
    id: 1,
    title: "Software Engineer",
    company: "Google",
    location: "Bangalore, India",
    ctc: "24-32 LPA",
    lastDate: "20 May 2026",
    tags: ["React", "Node.js", "System Design"],
    matchScore: 92,
    isSaved: true,
    applied: false,
    daysLeft: 3,
    type: "Full-time",
    domain: "IT",
    exp: "Fresher",
    description: "Google is looking for a Software Engineer to join our Core Infrastructure team. You will be responsible for building scalable systems that power our search and ads products.",
    responsibilities: [
      "Design, develop, test, and deploy software systems",
      "Optimize performance and reliability of large-scale distributed systems",
      "Collaborate with cross-functional teams to define product requirements"
    ],
    requirements: [
      "Bachelor's degree in CS or equivalent",
      "Strong proficiency in JavaScript, TypeScript, or Go",
      "Knowledge of cloud infrastructure (GCP/AWS)"
    ]
  },
  {
    id: 2,
    title: "Product Manager Intern",
    company: "Meta",
    location: "Remote",
    ctc: "1.2L / month",
    lastDate: "18 May 2026",
    tags: ["Product Strategy", "Agile", "SQL"],
    matchScore: 87,
    isSaved: false,
    applied: true,
    daysLeft: 1,
    type: "Internship",
    domain: "IT",
    exp: "Fresher",
    description: "Meta is seeking a Product Manager Intern to help us build the next generation of social experiences. You'll work closely with engineers and designers to define and execute product visions.",
    responsibilities: [
      "Conduct user research and competitive analysis",
      "Define product roadmaps and feature requirements",
      "Track and analyze key product metrics"
    ],
    requirements: [
      "Currently pursuing MBA or equivalent",
      "Excellent communication and analytical skills",
      "Passion for social technology"
    ]
  },
  {
    id: 3,
    title: "Data Analyst",
    company: "Amazon",
    location: "Hyderabad, India",
    ctc: "18-24 LPA",
    lastDate: "25 May 2026",
    tags: ["Python", "SQL", "Tableau"],
    matchScore: 74,
    isSaved: false,
    applied: false,
    daysLeft: 8,
    type: "Full-time",
    domain: "IT",
    exp: "0-1 yr",
    description: "Amazon is looking for a Data Analyst to join our Retail analytics team. You will use data to drive business decisions and improve customer experiences.",
    responsibilities: [
      "Build and maintain automated dashboards and reports",
      "Perform deep-dive analysis to identify trends and patterns",
      "Communicate insights to stakeholders through data storytelling"
    ],
    requirements: [
      "Strong proficiency in SQL and Excel",
      "Experience with data visualization tools (Tableau, PowerBI)",
      "Background in Statistics or Mathematics"
    ]
  },
  {
    id: 4,
    title: "Marketing Associate",
    company: "Netflix",
    location: "Mumbai, India",
    ctc: "12-16 LPA",
    lastDate: "30 May 2026",
    tags: ["SEO", "Content Marketing", "Analytics"],
    matchScore: 61,
    isSaved: false,
    applied: false,
    daysLeft: 12,
    type: "Full-time",
    domain: "Marketing",
    exp: "0-1 yr",
    description: "Netflix is looking for a Marketing Associate to help us grow our audience in India. You will be responsible for executing marketing campaigns and analyzing their performance.",
    responsibilities: [
      "Develop and execute multi-channel marketing campaigns",
      "Manage social media accounts and content calendars",
      "Monitor and report on campaign ROI"
    ],
    requirements: [
      "Degree in Marketing or Communications",
      "Strong creative and analytical skills",
      "Knowledge of digital marketing trends"
    ]
  }
];

const Jobs = () => {
  const [selectedJob, setSelectedJob] = useState(mockJobs[0]);
  const [activeDetailTab, setActiveDetailTab] = useState('Overview');
  const [aiRecommendations, setAiRecommendations] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [savedJobs, setSavedJobs] = useState(mockJobs.filter(j => j.isSaved).map(j => j.id));

  const toggleSave = (id) => {
    if (savedJobs.includes(id)) {
      setSavedJobs(savedJobs.filter(jid => jid !== id));
      toast.success('Job removed from saved');
    } else {
      setSavedJobs([...savedJobs, id]);
      toast.success('Job saved successfully!');
    }
  };

  const getMatchColor = (score) => {
    if (score >= 85) return 'text-emerald-600 bg-emerald-50 border-emerald-100';
    if (score >= 70) return 'text-amber-600 bg-amber-50 border-amber-100';
    return 'text-rose-600 bg-rose-50 border-rose-100';
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-body">
      <Sidebar />
      
      <main className="flex-1 ml-64 min-h-screen flex flex-col">
        <TopBar userName="Sheetanshu" />
        
        {/* Page Container */}
        <div className="p-8 flex-1 flex flex-col gap-6">
          
          {/* SEARCH & TOGGLE */}
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="relative flex-1 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-accent transition-colors" size={20} />
              <input 
                type="text" 
                placeholder="Search jobs, companies, skills..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-accent/10 focus:border-accent outline-none shadow-sm transition-all text-sm font-medium"
              />
            </div>
            
            <div className="flex items-center gap-3 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
              <span className={`text-xs font-bold px-3 py-2 rounded-xl transition-all ${aiRecommendations ? 'text-accent' : 'text-slate-400'}`}>
                <Sparkles size={14} className="inline mr-1" /> AI Sort
              </span>
              <button 
                onClick={() => setAiRecommendations(!aiRecommendations)}
                className={`relative w-12 h-6 rounded-full transition-all duration-300 ${aiRecommendations ? 'bg-accent' : 'bg-slate-200'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 ${aiRecommendations ? 'left-7' : 'left-1'}`} />
              </button>
            </div>
          </div>

          {/* FILTERS ROW */}
          <div className="flex flex-wrap items-center gap-3">
            <FilterButton label="Location" icon={<MapPin size={14} />} />
            <div className="flex items-center gap-2 bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
              {['Full-time', 'Internship', 'Part-time'].map(type => (
                <button key={type} className="px-4 py-1.5 text-xs font-bold text-slate-500 hover:text-accent rounded-lg transition-all">{type}</button>
              ))}
            </div>
            <FilterButton label="CTC Range" icon={<DollarSign size={14} />} />
            <FilterButton label="Experience" icon={<Briefcase size={14} />} />
            <FilterButton label="Domain" icon={<ChevronDown size={14} />} />
            <div className="ml-auto">
              <select className="bg-transparent border-none text-xs font-bold text-slate-500 outline-none cursor-pointer hover:text-accent">
                <option>Sort By: Newest</option>
                <option>Highest CTC</option>
                <option>Best Match (AI)</option>
              </select>
            </div>
          </div>

          {/* TWO-PANEL LAYOUT */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-0">
            
            {/* LEFT PANEL: JOB LIST */}
            <div className="lg:col-span-4 flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar max-h-[calc(100vh-280px)]">
              {mockJobs.map((job) => (
                <div 
                  key={job.id}
                  onClick={() => setSelectedJob(job)}
                  className={`p-5 rounded-2xl border-2 transition-all cursor-pointer group relative ${selectedJob?.id === job.id ? 'bg-white border-accent shadow-lg shadow-indigo-100 ring-4 ring-accent/5' : 'bg-white border-slate-100 hover:border-slate-200 shadow-sm'}`}
                >
                  {selectedJob?.id === job.id && (
                    <div className="absolute left-0 top-6 bottom-6 w-1 bg-accent rounded-r-full" />
                  )}
                  
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center font-bold text-slate-400 group-hover:bg-white transition-colors border border-slate-100">
                        {job.company[0]}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-primary group-hover:text-accent transition-colors">{job.title}</h3>
                        <p className="text-[11px] font-bold text-slate-500">{job.company}</p>
                      </div>
                    </div>
                    <button 
                      onClick={(e) => { e.stopPropagation(); toggleSave(job.id); }}
                      className={`p-2 rounded-lg transition-all ${savedJobs.includes(job.id) ? 'text-accent bg-indigo-50' : 'text-slate-300 hover:text-accent hover:bg-slate-50'}`}
                    >
                      {savedJobs.includes(job.id) ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
                    </button>
                  </div>

                  <div className="flex flex-col gap-2 mb-4">
                    <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      <span className="flex items-center gap-1"><MapPin size={12} /> {job.location}</span>
                      <span className="flex items-center gap-1"><DollarSign size={12} /> {job.ctc}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      <Calendar size={12} /> Apply by: {job.lastDate}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex gap-1.5">
                      {job.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="px-2 py-1 bg-slate-50 text-slate-500 text-[9px] font-bold rounded-md border border-slate-100">{tag}</span>
                      ))}
                    </div>
                    <div className={`px-2 py-1 border rounded-full text-[10px] font-bold flex items-center gap-1 ${getMatchColor(job.matchScore)}`}>
                      <Zap size={10} fill="currentColor" /> {job.matchScore}%
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT PANEL: DETAIL VIEW */}
            <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col overflow-hidden animate-in fade-in slide-in-from-right-4 duration-500">
              {selectedJob ? (
                <>
                  {/* Detail Header */}
                  <div className="p-8 pb-4 border-b border-slate-100">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center gap-6">
                        <div className="w-20 h-20 rounded-2xl bg-slate-50 flex items-center justify-center text-3xl font-bold text-slate-400 border border-slate-100">
                          {selectedJob.company[0]}
                        </div>
                        <div className="space-y-2">
                          <h2 className="text-3xl font-heading font-extrabold text-primary">{selectedJob.title}</h2>
                          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                            <p className="text-lg font-bold text-accent flex items-center gap-2">
                              <Building2 size={20} /> {selectedJob.company}
                            </p>
                            <p className="text-sm font-medium text-slate-500 flex items-center gap-1.5">
                              <MapPin size={18} className="text-slate-400" /> {selectedJob.location}
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-end gap-3">
                        {selectedJob.applied ? (
                          <div className="px-6 py-3 bg-emerald-50 text-emerald-600 rounded-xl font-bold flex items-center gap-2 border border-emerald-100">
                            <CheckCircle2 size={18} /> Already Applied
                          </div>
                        ) : (
                          <div className="text-right">
                            <div className={`flex items-center gap-1.5 text-xs font-bold mb-2 uppercase tracking-widest ${selectedJob.daysLeft < 7 ? 'text-rose-500' : 'text-slate-400'}`}>
                              <Clock size={14} /> {selectedJob.daysLeft} days left
                            </div>
                            <button 
                              onClick={() => toast.success('Application submitted!')}
                              className="px-10 py-3.5 bg-accent text-white rounded-xl font-bold hover:bg-indigo-600 transition-all shadow-xl shadow-indigo-100"
                            >
                              Apply Now
                            </button>
                          </div>
                        )}
                        <div className="flex gap-2">
                          <button className="p-3 bg-slate-50 text-slate-500 rounded-xl hover:bg-slate-100 transition-all border border-slate-100"><Bookmark size={18} /></button>
                          <button className="p-3 bg-slate-50 text-slate-500 rounded-xl hover:bg-slate-100 transition-all border border-slate-100"><Share2 size={18} /></button>
                        </div>
                      </div>
                    </div>

                    {/* Tabs inside detail */}
                    <div className="flex gap-8">
                      {['Overview', 'Company', 'AI Insights'].map(tab => (
                        <button 
                          key={tab}
                          onClick={() => setActiveDetailTab(tab)}
                          className={`pb-4 text-sm font-bold transition-all relative ${activeDetailTab === tab ? 'text-accent' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                          {tab}
                          {activeDetailTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent rounded-full" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Detail Scrollable Content */}
                  <div className="p-8 flex-1 overflow-y-auto custom-scrollbar">
                    {activeDetailTab === 'Overview' && (
                      <div className="space-y-8 animate-in fade-in duration-500">
                        <section className="space-y-4">
                          <h4 className="text-lg font-bold text-primary flex items-center gap-2 border-l-4 border-accent pl-4">Job Description</h4>
                          <p className="text-slate-600 leading-relaxed">{selectedJob.description}</p>
                        </section>

                        <section className="space-y-4">
                          <h4 className="text-lg font-bold text-primary flex items-center gap-2 border-l-4 border-accent pl-4">Key Responsibilities</h4>
                          <ul className="grid grid-cols-1 gap-3">
                            {selectedJob.responsibilities.map((item, i) => (
                              <li key={i} className="flex gap-3 text-slate-600 text-sm">
                                <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </section>

                        <section className="space-y-4">
                          <h4 className="text-lg font-bold text-primary flex items-center gap-2 border-l-4 border-accent pl-4">Requirements</h4>
                          <ul className="grid grid-cols-1 gap-3">
                            {selectedJob.requirements.map((item, i) => (
                              <li key={i} className="flex gap-3 text-slate-600 text-sm">
                                <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </section>
                      </div>
                    )}

                    {activeDetailTab === 'Company' && (
                      <div className="space-y-8 animate-in fade-in duration-500">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                            <Users size={20} className="text-accent" />
                            <p className="text-[10px] font-bold text-slate-400 uppercase">Company Size</p>
                            <p className="text-sm font-bold text-primary">10,000+ Employees</p>
                          </div>
                          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                            <Target size={20} className="text-accent" />
                            <p className="text-[10px] font-bold text-slate-400 uppercase">Industry</p>
                            <p className="text-sm font-bold text-primary">Technology & Services</p>
                          </div>
                          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                            <Globe size={20} className="text-accent" />
                            <p className="text-[10px] font-bold text-slate-400 uppercase">Website</p>
                            <a href="#" className="text-sm font-bold text-accent hover:underline flex items-center gap-1">company.com <ExternalLink size={12} /></a>
                          </div>
                        </div>
                        <section className="space-y-4">
                          <h4 className="text-lg font-bold text-primary flex items-center gap-2 border-l-4 border-accent pl-4">About the Company</h4>
                          <p className="text-slate-600 leading-relaxed">
                            {selectedJob.company} is a global leader in {selectedJob.domain.toLowerCase()}, committed to innovation and excellence. We pride ourselves on our inclusive culture and our mission to empower individuals through technology.
                          </p>
                        </section>
                      </div>
                    )}

                    {activeDetailTab === 'AI Insights' && (
                      <div className="space-y-8 animate-in fade-in duration-500">
                        <div className="p-8 bg-gradient-to-br from-indigo-600 to-primary rounded-[32px] text-white relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                            <div className="relative w-32 h-32 flex-shrink-0">
                              <svg className="w-full h-full -rotate-90">
                                <circle className="text-white/10" strokeWidth="8" stroke="currentColor" fill="transparent" r="58" cx="64" cy="64" />
                                <circle 
                                  className="text-white" 
                                  strokeWidth="8" 
                                  strokeDasharray={2 * Math.PI * 58} 
                                  strokeDashoffset={2 * Math.PI * 58 * (1 - selectedJob.matchScore / 100)} 
                                  strokeLinecap="round" 
                                  stroke="currentColor" 
                                  fill="transparent" 
                                  r="58" 
                                  cx="64" 
                                  cy="64" 
                                />
                              </svg>
                              <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-3xl font-heading font-extrabold">{selectedJob.matchScore}%</span>
                                <span className="text-[10px] font-bold uppercase text-indigo-200">Match Score</span>
                              </div>
                            </div>
                            <div className="space-y-4">
                              <h5 className="text-xl font-bold">Why you're a great fit!</h5>
                              <p className="text-sm text-indigo-100 leading-relaxed">Your profile matches 90% of the technical requirements for this role. You have strong experience in React and Node.js which are critical for this position.</p>
                              <div className="flex flex-wrap gap-2">
                                <span className="px-3 py-1 bg-white/20 rounded-full text-[10px] font-bold">Expert: React</span>
                                <span className="px-3 py-1 bg-white/20 rounded-full text-[10px] font-bold">Matching Degree: B.Tech CS</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-6">
                          <h4 className="text-lg font-bold text-primary flex items-center gap-2">
                            <Zap size={20} className="text-accent" /> Skill Gaps to Address
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                              { skill: "System Design", gap: "Intermediate level required" },
                              { skill: "TypeScript", gap: "Basic knowledge expected" }
                            ].map((item, i) => (
                              <div key={i} className="p-4 rounded-2xl bg-rose-50 border border-rose-100 flex items-start gap-3">
                                <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-rose-500 shadow-sm">
                                  <Filter size={14} />
                                </div>
                                <div>
                                  <p className="text-sm font-bold text-rose-700">{item.skill}</p>
                                  <p className="text-[11px] font-medium text-rose-500">{item.gap}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-4">
                          <h5 className="text-sm font-bold text-primary">Recommended for you:</h5>
                          <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-slate-100">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-indigo-50 text-accent flex items-center justify-center font-bold text-xs">M</div>
                              <p className="text-xs font-bold text-slate-700">Software Engineer @ Microsoft</p>
                            </div>
                            <span className="text-[10px] font-bold text-accent">89% Match</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-12">
                  <div className="w-48 h-48 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                    <Briefcase size={64} className="text-slate-200" />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-2">Select a job to view details</h3>
                  <p className="text-slate-500 max-w-sm">Click on any job from the list on the left to see full descriptions, company info, and AI insights.</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

const FilterButton = ({ label, icon }) => (
  <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:border-accent hover:text-accent hover:bg-indigo-50/20 transition-all shadow-sm">
    {icon} {label} <ChevronDown size={14} className="ml-1 opacity-50" />
  </button>
);

export default Jobs;
