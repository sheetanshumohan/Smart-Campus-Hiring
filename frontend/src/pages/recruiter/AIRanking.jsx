import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ChevronRight, 
  ChevronDown, 
  Search, 
  RefreshCw, 
  Star, 
  CheckCircle, 
  XCircle, 
  ExternalLink,
  Target,
  Sparkles,
  Zap,
  Info,
  ShieldCheck,
  AlertTriangle,
  Award,
  Filter as FilterIcon,
  Check,
  TrendingUp,
  BrainCircuit,
  Settings2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import RecruiterSidebar from '../../components/dashboard/RecruiterSidebar';
import TopBar from '../../components/dashboard/TopBar';
import './AIRanking.css';

const initialRankingData = [
  {
    id: 1,
    rank: 1,
    name: 'Vikram Malhotra',
    college: 'IIT Bombay',
    score: 98,
    breakdown: { resume: 24, skills: 29, assessment: 35, profile: 10 },
    cgpa: 9.4,
    skills: ['React', 'System Design', 'Node.js'],
    predictedSuccess: 96,
    reasoning: "Exceptional match across all parameters. Technical assessment score is in the 99th percentile. CGPA significantly exceeds the required threshold.",
    recommendation: 'Strongly Recommended',
    missing: ['Kubernetes']
  },
  {
    id: 2,
    rank: 2,
    name: 'Ananya Iyer',
    college: 'BITS Pilani',
    score: 94,
    breakdown: { resume: 22, skills: 28, assessment: 34, profile: 10 },
    cgpa: 9.2,
    skills: ['Python', 'Django', 'AWS'],
    predictedSuccess: 92,
    reasoning: "Strong academic pedigree combined with high coding test performance. Relevant internship experience at Tier-1 firm demonstrates practical skill application.",
    recommendation: 'Strongly Recommended',
    missing: ['React', 'Next.js']
  },
  {
    id: 3,
    rank: 3,
    name: 'Sheetanshu Mohan',
    college: 'IIT Delhi',
    score: 89,
    breakdown: { resume: 20, skills: 24, assessment: 35, profile: 10 },
    cgpa: 8.8,
    skills: ['React', 'Tailwind', 'Next.js'],
    predictedSuccess: 88,
    reasoning: "Candidate matches 9/12 required skills perfectly. Technical assessment score is very high. Academic record is solid and consistent.",
    recommendation: 'Recommended',
    missing: ['Docker', 'Kubernetes']
  },
  {
    id: 4,
    rank: 4,
    name: 'Rahul Deshmukh',
    college: 'NIT Trichy',
    score: 85,
    breakdown: { resume: 20, skills: 20, assessment: 35, profile: 10 },
    cgpa: 8.9,
    skills: ['Java', 'Spring Boot', 'SQL'],
    predictedSuccess: 82,
    reasoning: "Perfect score in backend-specific assessment. CGPA is strong. However, limited experience with modern frontend frameworks requested in the JD.",
    recommendation: 'Recommended',
    missing: ['React', 'TypeScript']
  },
  {
    id: 5,
    rank: 5,
    name: 'Priya Verma',
    college: 'DTU',
    score: 78,
    breakdown: { resume: 18, skills: 25, assessment: 25, profile: 10 },
    cgpa: 8.5,
    skills: ['C++', 'DSA', 'Java'],
    predictedSuccess: 75,
    reasoning: "Solid fundamental knowledge and problem-solving skills. Assessment scores are good but lower than top candidates. Recommendation is to consider for interview.",
    recommendation: 'Consider',
    missing: ['System Design', 'Cloud Services']
  }
];

const AIRanking = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [rankingData, setRankingData] = useState(initialRankingData);
  const [expandedId, setExpandedId] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [weights, setWeights] = useState({
    resume: 25,
    assessment: 35,
    cgpa: 20,
    skills: 20
  });
  const [minScore, setMinScore] = useState(70);

  const totalWeight = Object.values(weights).reduce((a, b) => a + b, 0);

  const handleReAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      toast.success('AI Analysis Refreshed!');
    }, 2500);
  };

  const handleWeightChange = (key, val) => {
    setWeights(prev => ({ ...prev, [key]: parseInt(val) }));
  };

  const handleRecalculate = () => {
    if (totalWeight !== 100) {
      toast.error('Weights must sum to 100%');
      return;
    }
    setIsAnalyzing(true);
    setTimeout(() => {
      // Mock score recalculation based on weights
      const updatedData = rankingData.map(can => {
        const newScore = Math.floor((can.breakdown.resume * (weights.resume / 25)) + 
                         (can.breakdown.assessment * (weights.assessment / 35)) + 
                         (can.cgpa * 10 * (weights.cgpa / 20)) + 
                         (can.breakdown.skills * (weights.skills / 20)));
        return { ...can, score: Math.min(newScore, 100) };
      }).sort((a, b) => b.score - a.score).map((can, idx) => ({ ...can, rank: idx + 1 }));
      
      setRankingData(updatedData);
      setIsAnalyzing(false);
      toast.success('Rankings Recalculated!');
    }, 1500);
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'var(--ar-success)';
    if (score >= 80) return 'var(--ar-accent)';
    if (score >= 70) return 'var(--ar-warning)';
    return 'var(--ar-danger)';
  };

  const ScoreBadge = ({ score }) => {
    const radius = 24;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;
    const color = getScoreColor(score);

    return (
      <div className="ar-score-badge">
        <svg>
          <circle 
            cx="27" cy="27" r={radius} 
            stroke="#f1f5f9"
          />
          <circle 
            cx="27" cy="27" r={radius} 
            stroke={color}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <span style={{ color }}>{score}</span>
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <RecruiterSidebar />
      
      <main className="flex-1 ml-64 flex flex-col h-full relative">
        <TopBar userName="Sarah" companyName="Google" />
        
        <div className="flex-1 overflow-y-auto ar-container ar-fade-in">
          
          <header className="ar-header">
            <div className="ar-title-group">
              <div className="flex items-center gap-2 text-emerald-600 font-black text-[10px] uppercase tracking-widest mb-2">
                <BrainCircuit size={14} /> Neural Ranking Engine v2.0
              </div>
              <h1>AI Candidate Ranking</h1>
              <div className="ar-job-badge">
                <Target size={14} className="text-emerald-500" />
                Senior Software Engineer
                <span style={{ color: 'var(--ar-secondary)', opacity: 0.5 }}>•</span>
                Google Recruitment
              </div>
              <p className="ar-subtitle">
                Candidates ranked by AI based on JD match, skills, assessment scores, and profile completeness.
              </p>
            </div>
            
            <div className="flex gap-3">
              <button 
                onClick={() => setShowModal(true)}
                className="ar-action-btn"
                style={{ background: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <Zap size={16} className="text-amber-500" /> Auto-Shortlist Top 20
              </button>
              <button 
                onClick={handleReAnalyze}
                disabled={isAnalyzing}
                className="ar-action-btn shortlist"
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: '180px', justifyContent: 'center' }}
              >
                <RefreshCw size={16} className={isAnalyzing ? 'animate-spin' : ''} /> 
                {isAnalyzing ? 'Analyzing Engine...' : 'Re-run AI Analysis'}
              </button>
            </div>
          </header>

          <div className="ar-grid">
            <div className="ar-main-panel">
              <div className="ar-table-container">
                <table className="ar-table">
                  <thead>
                    <tr>
                      <th style={{ width: '80px' }}>Rank</th>
                      <th>Candidate Details</th>
                      <th style={{ textAlign: 'center' }}>Match Score</th>
                      <th>Score Breakdown</th>
                      <th style={{ textAlign: 'center' }}>CGPA</th>
                      <th style={{ textAlign: 'right' }}>Predicted Success</th>
                      <th style={{ textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rankingData.filter(c => c.score >= minScore).map(can => (
                      <React.Fragment key={can.id}>
                        <tr 
                          className={`ar-row ${expandedId === can.id ? 'expanded' : ''}`}
                          onClick={() => setExpandedId(expandedId === can.id ? null : can.id)}
                        >
                          <td style={{ paddingLeft: '1.5rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                              <span style={{ fontSize: '1.25rem', fontWeight: 900, color: can.rank <= 3 ? 'var(--ar-success)' : 'var(--ar-secondary)' }}>
                                #{can.rank}
                              </span>
                              {can.rank <= 3 && <Award size={12} style={{ color: 'var(--ar-warning)' }} />}
                            </div>
                          </td>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                              <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--ar-secondary)' }}>
                                {can.name.charAt(0)}
                              </div>
                              <div>
                                <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>{can.name}</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--ar-secondary)', fontWeight: 600 }}>{can.college}</div>
                              </div>
                            </div>
                            <div className="ar-skills-group">
                              {can.skills.map(s => <span key={s} className="ar-skill-tag">{s}</span>)}
                            </div>
                          </td>
                          <td style={{ textAlign: 'center' }}>
                            <ScoreBadge score={can.score} />
                          </td>
                          <td>
                            <div className="ar-breakdown" title={`Resume: ${can.breakdown.resume}% | Skills: ${can.breakdown.skills}% | Assessment: ${can.breakdown.assessment}% | Profile: ${can.breakdown.profile}%`}>
                              <div className="ar-breakdown-segment" style={{ width: '25%', background: 'var(--ar-accent)' }} />
                              <div className="ar-breakdown-segment" style={{ width: '30%', background: 'var(--ar-success)' }} />
                              <div className="ar-breakdown-segment" style={{ width: '35%', background: 'var(--ar-warning)' }} />
                              <div className="ar-breakdown-segment" style={{ width: '10%', background: 'var(--ar-primary)' }} />
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '8px', fontWeight: 800, color: 'var(--ar-secondary)', marginTop: '4px', textTransform: 'uppercase' }}>
                              <span>RES</span>
                              <span>SKL</span>
                              <span>ASM</span>
                              <span>PRO</span>
                            </div>
                          </td>
                          <td style={{ textAlign: 'center', fontWeight: 800 }}>{can.cgpa}</td>
                          <td style={{ textAlign: 'right' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                              <span style={{ fontWeight: 900, color: 'var(--ar-primary)' }}>{can.predictedSuccess}%</span>
                              <div style={{ width: '60px', height: '4px', background: '#f1f5f9', borderRadius: '2px', overflow: 'hidden' }}>
                                <div style={{ width: `${can.predictedSuccess}%`, height: '100%', background: 'linear-gradient(90deg, var(--ar-accent), var(--ar-success))' }} />
                              </div>
                            </div>
                          </td>
                          <td style={{ textAlign: 'right' }}>
                            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                              <button className="ar-action-btn" title="View Profile"><ExternalLink size={14} /></button>
                              <button className="ar-action-btn shortlist" title="Shortlist"><Check size={14} /></button>
                              <button className="ar-action-btn reject" title="Reject"><XCircle size={14} /></button>
                            </div>
                          </td>
                        </tr>
                        
                        <AnimatePresence>
                          {expandedId === can.id && (
                            <tr>
                              <td colSpan={7} style={{ padding: 0 }}>
                                <motion.div 
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="ar-expanded-content"
                                >
                                  <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }}>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '0.75rem', color: 'var(--ar-accent)', textTransform: 'uppercase' }}>
                                        <TrendingUp size={14} /> AI Insight & Reasoning
                                      </div>
                                      <div className="ar-reasoning">{can.reasoning}</div>
                                      <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                        <div>
                                          <div style={{ fontSize: '10px', fontWeight: 800, color: 'var(--ar-secondary)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Missing Keywords</div>
                                          <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            {can.missing.map(m => <span key={m} className="ar-skill-tag" style={{ background: '#fef2f2', color: 'var(--ar-danger)' }}>{m}</span>)}
                                          </div>
                                        </div>
                                        <div>
                                          <div style={{ fontSize: '10px', fontWeight: 800, color: 'var(--ar-secondary)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>AI Recommendation</div>
                                          <span className={`ar-verdict-badge ${can.recommendation.toLowerCase().replace(' ', '-')}`}>
                                            <Sparkles size={12} /> {can.recommendation}
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                    
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '0.75rem', color: 'var(--ar-success)', textTransform: 'uppercase' }}>
                                        <Target size={14} /> Competency Mapping
                                      </div>
                                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                        {[
                                          { label: 'Technical Depth', score: 95 },
                                          { label: 'Problem Solving', score: 88 },
                                          { label: 'Experience Relevance', score: 92 },
                                          { label: 'Cultural Fit', score: 85 }
                                        ].map(item => (
                                          <div key={item.label}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: 700, marginBottom: '0.25rem' }}>
                                              <span>{item.label}</span>
                                              <span>{item.score}%</span>
                                            </div>
                                            <div style={{ height: '6px', background: '#f1f5f9', borderRadius: '3px', overflow: 'hidden' }}>
                                              <div style={{ width: `${item.score}%`, height: '100%', background: 'var(--ar-success)' }} />
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                </motion.div>
                              </td>
                            </tr>
                          )}
                        </AnimatePresence>
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <aside className="ar-sidebar">
              <div className="ar-filter-card">
                <h3><Settings2 size={20} className="text-indigo-500" /> Analysis Configuration</h3>
                
                <div className="ar-slider-group">
                  <div className="ar-slider-label">
                    <span>Minimum Match Score</span>
                    <span style={{ color: 'var(--ar-success)' }}>{minScore}%</span>
                  </div>
                  <input 
                    type="range" 
                    className="ar-slider" 
                    min="0" max="100" 
                    value={minScore} 
                    onChange={e => setMinScore(e.target.value)} 
                  />
                </div>

                <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '1.5rem', marginTop: '1.5rem' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--ar-secondary)', textTransform: 'uppercase', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <TrendingUp size={14} /> Weight Customization
                  </div>
                  
                  {[
                    { key: 'resume', label: 'Resume Match' },
                    { key: 'assessment', label: 'Assessment Score' },
                    { key: 'cgpa', label: 'Academic (CGPA)' },
                    { key: 'skills', label: 'Skill Alignment' }
                  ].map(w => (
                    <div key={w.key} className="ar-slider-group">
                      <div className="ar-slider-label">
                        <span>{w.label}</span>
                        <span style={{ color: 'var(--ar-accent)' }}>{weights[w.key]}%</span>
                      </div>
                      <input 
                        type="range" 
                        className="ar-slider" 
                        min="0" max="100" 
                        value={weights[w.key]} 
                        onChange={e => handleWeightChange(w.key, e.target.value)} 
                      />
                    </div>
                  ))}

                  <div className={`ar-weight-total ${totalWeight !== 100 ? 'error' : ''}`}>
                    <span style={{ fontSize: '10px', fontWeight: 800, textTransform: 'uppercase' }}>Total Weight</span>
                    <span style={{ fontSize: '1.25rem', fontWeight: 900 }}>{totalWeight}%</span>
                  </div>
                  
                  {totalWeight !== 100 && (
                    <div style={{ fontSize: '9px', fontWeight: 700, color: 'var(--ar-danger)', textAlign: 'center', marginTop: '0.5rem', textTransform: 'uppercase' }}>
                      Weights must sum to 100%
                    </div>
                  )}

                  <button 
                    className="ar-action-btn shortlist" 
                    style={{ width: '100%', marginTop: '1.5rem', padding: '1rem' }}
                    onClick={handleRecalculate}
                    disabled={totalWeight !== 100 || isAnalyzing}
                  >
                    Recalculate Rankings
                  </button>
                </div>
              </div>

              <div className="ar-filter-card" style={{ padding: '1.5rem', background: 'var(--ar-primary)', color: 'white' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <ShieldCheck size={20} className="text-emerald-400" />
                  <span style={{ fontWeight: 800, fontSize: '0.875rem' }}>AI Governance</span>
                </div>
                <p style={{ fontSize: '0.7rem', lineHeight: '1.6', opacity: 0.8, fontWeight: 500 }}>
                  Ranking engine uses GPT-4o for semantic JD matching. Scores are based on normalized data inputs to ensure zero bias across gender and ethnicity.
                </p>
              </div>
            </aside>
          </div>
        </div>

        {/* Modal: Bulk Shortlist */}
        <AnimatePresence>
          {showModal && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowModal(false)}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              />
              <motion.div 
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                className="bg-white rounded-[40px] p-10 w-full max-w-md relative z-10 shadow-2xl border border-white/20"
              >
                <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-3xl flex items-center justify-center mb-6 mx-auto">
                  <Zap size={32} />
                </div>
                <h3 className="text-2xl font-black text-center text-primary mb-3">Auto-Shortlist Top 20</h3>
                <p className="text-sm text-slate-500 text-center leading-relaxed mb-8">
                  Moving top 20 candidates to the next stage will trigger automated interview invites. Continue?
                </p>
                <div className="flex gap-4">
                  <button 
                    onClick={() => setShowModal(false)}
                    className="flex-1 py-4 bg-slate-100 text-slate-600 font-black text-xs rounded-2xl hover:bg-slate-200 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={() => {
                      setShowModal(false);
                      toast.success('Successfully shortlisted top 20 candidates!');
                    }}
                    className="flex-1 py-4 bg-emerald-500 text-white font-black text-xs rounded-2xl hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-100"
                  >
                    Confirm Action
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </main>
    </div>
  );
};

export default AIRanking;
