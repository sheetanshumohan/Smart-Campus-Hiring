import React, { useState, useMemo } from 'react';
import { 
  TrendingUp, 
  Target, 
  Award, 
  ShieldCheck, 
  ArrowUpRight, 
  ArrowDownRight, 
  Info,
  ChevronRight,
  Briefcase,
  Users,
  CheckCircle2,
  AlertCircle,
  Zap
} from 'lucide-react';
import { motion } from 'framer-motion';
import Sidebar from '../../components/dashboard/Sidebar';
import TopBar from '../../components/dashboard/TopBar';
import './PlacementPrediction.css';

const PlacementPrediction = () => {
  const [cgpa, setCgpa] = useState(7.2);
  const [hasInternship, setHasInternship] = useState(false);
  const [completion, setCompletion] = useState(72);
  const [skillsCount, setSkillsCount] = useState(5);

  // Mock formula for real-time update
  const prediction = useMemo(() => {
    let score = 50;
    score += (cgpa - 5) * 5; // CGPA impact
    score += hasInternship ? 12 : 0;
    score += (completion / 100) * 10;
    score += skillsCount * 2;
    return Math.min(Math.round(score), 99);
  }, [cgpa, hasInternship, completion, skillsCount]);

  const ctcRange = useMemo(() => {
    const base = 4;
    const multi = (prediction / 100) * 10;
    return `₹${Math.max(base, Math.round(multi - 2))} LPA – ₹${Math.round(multi + 2)} LPA`;
  }, [prediction]);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="flex-1 ml-64 flex flex-col h-full relative">
        <TopBar userName="Sheetanshu" />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="pp-container">
            
            {/* Header */}
            <div className="mb-10">
              <h1 className="text-4xl font-black text-slate-900 mb-2">Placement Prediction Engine</h1>
              <p className="text-slate-500">AI analyzes your complete profile to predict placement likelihood and estimated CTC.</p>
            </div>

            {/* Main Result */}
            <div className="pp-hero">
              <div className="pp-gauge-container">
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle cx="100" cy="100" r="90" fill="none" stroke="#f1f5f9" strokeWidth="12" />
                  <motion.circle 
                    cx="100" cy="100" r="90" fill="none" stroke={prediction > 75 ? "#10b981" : "#6366f1"} strokeWidth="12" strokeDasharray="565"
                    initial={{ strokeDashoffset: 565 }}
                    animate={{ strokeDashoffset: 565 - (565 * prediction / 100) }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  />
                </svg>
                <div className="pp-gauge-value">
                  <h2>{prediction}%</h2>
                  <p>Probability</p>
                </div>
              </div>

              <div className="pp-hero-info">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${prediction > 75 ? 'bg-emerald-100 text-emerald-600' : 'bg-indigo-100 text-indigo-600'}`}>
                    {prediction > 75 ? 'High Confidence' : 'Moderate Confidence'}
                  </span>
                  <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                    <Info size={14} /> Based on 10k+ similar profiles
                  </span>
                </div>
                <h1>Your Career Outlook</h1>
                <div className="pp-ctc-box">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Predicted CTC Range</p>
                    <p className="text-2xl font-black text-slate-900">{ctcRange}</p>
                  </div>
                  <div className="w-px h-10 bg-slate-200" />
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Market Demand</p>
                    <p className="text-2xl font-black text-emerald-500">High</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Factors & Simulator */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
              
              {/* Factor Analysis */}
              <div className="pp-section h-full">
                <h3 className="pp-section-title">Factors Influencing Your Score</h3>
                <div className="space-y-6">
                  {[
                    { label: 'Academic (CGPA)', impact: 15, positive: true },
                    { label: 'Skills Match', impact: 12, positive: true },
                    { label: 'Project Portfolio', impact: 8, positive: true },
                    { label: 'Internships', impact: hasInternship ? 12 : -8, positive: hasInternship },
                    { label: 'Assessment Performance', impact: -5, positive: false },
                  ].map((f, i) => (
                    <div key={i} className="pp-factor-row">
                      <div className="pp-factor-label">{f.label}</div>
                      <div className="pp-factor-bar-bg">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.abs(f.impact) * 4}%` }}
                          className={`pp-factor-bar-fill ${f.positive ? 'bg-emerald-500' : 'bg-rose-500'}`} 
                        />
                      </div>
                      <div className={`pp-factor-value ${f.positive ? 'text-emerald-500' : 'text-rose-500'}`}>
                        {f.positive ? '+' : ''}{f.impact}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* "What If" Simulator */}
              <div className="pp-section h-full">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="pp-section-title mb-0">"What If" Simulator</h3>
                  <button className="text-xs font-bold text-indigo-600 hover:underline">Reset Values</button>
                </div>
                
                <div className="pp-control-group">
                  <div className="pp-control-header">
                    <label className="pp-control-label">Current CGPA</label>
                    <span className="pp-control-value">{cgpa}</span>
                  </div>
                  <input 
                    type="range" min="5" max="10" step="0.1" 
                    className="pp-slider" value={cgpa} onChange={e => setCgpa(parseFloat(e.target.value))} 
                  />
                </div>

                <div className="pp-control-group">
                  <div className="pp-control-header">
                    <label className="pp-control-label">Profile Completion</label>
                    <span className="pp-control-value">{completion}%</span>
                  </div>
                  <input 
                    type="range" min="50" max="100" step="1" 
                    className="pp-slider" value={completion} onChange={e => setCompletion(parseInt(e.target.value))} 
                  />
                </div>

                <div className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Add 2-Month Internship</h4>
                    <p className="text-xs text-slate-500">Industry experience boosts probability significantly</p>
                  </div>
                  <div 
                    className={`pp-toggle ${hasInternship ? 'active' : ''}`}
                    onClick={() => setHasInternship(!hasInternship)}
                  >
                    <div className="pp-toggle-handle" />
                  </div>
                </div>

                <div className="mt-8 p-4 bg-indigo-50 border border-indigo-100 rounded-xl flex items-center gap-3">
                  <Zap size={20} className="text-indigo-600" />
                  <p className="text-xs font-bold text-indigo-700">Live Prediction: Adjust the sliders above to see how your future actions impact your placement chances!</p>
                </div>
              </div>

            </div>

            {/* Recommendations */}
            <div className="pp-section">
              <h3 className="pp-section-title">Top Recommendations to Improve Your Chances</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: 'Complete your profile', desc: 'A 100% complete profile gets 3x more views.', link: '/student/profile' },
                  { title: 'Take Skill Assessments', desc: 'Verify your React and SQL skills to boost score.', link: '/student/assessments' },
                  { title: 'Upload latest projects', desc: 'Your project count is currently below average.', link: '/student/profile' },
                  { title: 'Attend Mock Interviews', desc: 'Improve your communication and confidence.', link: '/student/mock-interview' },
                  { title: 'Apply to early jobs', desc: 'Applying early increases placement rate by 22%.', link: '/student/jobs' },
                ].map((rec, i) => (
                  <div key={i} className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:bg-white transition-all cursor-pointer group">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-4 text-indigo-600 shadow-sm">
                      <span className="font-black">{i + 1}</span>
                    </div>
                    <h4 className="font-bold text-slate-900 mb-2">{rec.title}</h4>
                    <p className="text-xs text-slate-500 mb-4">{rec.desc}</p>
                    <button className="text-[10px] font-black text-indigo-600 uppercase tracking-widest flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Action Item <ChevronRight size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Similar Student Profiles */}
            <div className="mb-10">
              <div className="flex justify-between items-end mb-6">
                <h3 className="text-xl font-black text-slate-900">Similar Student Profiles</h3>
                <p className="text-sm font-bold text-slate-400">Anonymized data from 2025 batch</p>
              </div>
              <div className="pp-profile-grid">
                {[
                  { cgpa: '7.5', skills: 'React, Node, SQL', company: 'Google', placed: true },
                  { cgpa: '8.2', skills: 'Java, Python, ML', company: 'Microsoft', placed: true },
                  { cgpa: '6.8', skills: 'HTML, CSS, JS', company: 'Incomplete', placed: false },
                ].map((p, i) => (
                  <div key={i} className="pp-profile-card">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-slate-300">
                        <Users size={20} />
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${p.placed ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                        {p.placed ? 'Placed' : 'Not Placed'}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-400 font-bold">CGPA</span>
                        <span className="text-slate-900 font-black">{p.cgpa}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-400 font-bold">Top Skills</span>
                        <span className="text-slate-900 font-black">{p.skills}</span>
                      </div>
                      {p.placed && (
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-400 font-bold">Offer From</span>
                          <span className="text-indigo-600 font-black">{p.company}</span>
                        </div>
                      )}
                    </div>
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

export default PlacementPrediction;
