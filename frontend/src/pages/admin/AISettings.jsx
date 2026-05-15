import React, { useState, useEffect, useRef } from 'react';
import AdminSidebar from '../../components/dashboard/AdminSidebar';
import TopBar from '../../components/dashboard/TopBar';
import { 
  Bot, 
  Briefcase, 
  TrendingUp, 
  Target, 
  Trophy, 
  Mic, 
  ShieldAlert, 
  Settings, 
  Save, 
  RotateCcw, 
  Info, 
  AlertTriangle,
  ChevronRight,
  ExternalLink,
  CheckCircle2,
  XCircle,
  Database,
  BarChart3,
  Clock,
  LayoutDashboard
} from 'lucide-react';
import toast from 'react-hot-toast';
import './AISettings.css';

const AISettings = () => {
  const [activeSection, setActiveSection] = useState('resume');
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const contentRef = useRef(null);

  // Settings State
  const [settings, setSettings] = useState({
    global: { enabled: true },
    resume: {
      enabled: true,
      weights: { skills: 30, experience: 20, education: 20, projects: 15, certifications: 10, completeness: 5 },
      thresholds: { strong: 80, good: 60 },
      atsCheck: true,
      flagVisuals: true,
      autoAnalyze: true,
      notifyStudent: true
    },
    jobRec: {
      enabled: true,
      weights: { skills: 35, cgpa: 15, branch: 20, pastApps: 10, completeness: 10, location: 10 },
      rules: { ignoreCgpa: false, includeApplied: false, showInternships: true },
      display: { maxRecs: 5, frequency: 'Daily' },
      minMatch: 50
    },
    prediction: {
      enabled: true,
      factors: { cgpa: true, skills: true, projects: true, internship: true, certs: true, assessments: true, completeness: true, mock: true, attendance: false, extra: false },
      confidence: 70,
      ctcEnabled: true,
      ctcBasis: 'Both',
      access: { studentSee: true, recruiterSee: true, showOnDash: true },
      refresh: 'Weekly'
    },
    skillGap: {
      enabled: true,
      sources: { platform: true, industry: true, external: false },
      apiKeys: { linkedin: '', naukri: '' },
      report: { autoGen: true, notify: true, maxSkills: 10 },
      learning: { showCourses: true, platforms: ['Coursera', 'Udemy', 'YouTube'] }
    },
    ranking: {
      enabled: true,
      weights: { resume: 30, assessment: 30, cgpa: 20, overlap: 10, completeness: 10 },
      rules: { autoShortlist: true, shortlistCount: 20, excludeCgpa: true, excludeBacklogs: true },
      visibility: { showRecruiter: true, showStudent: false, showReasoning: true },
      triggers: { newApp: true, scoreUpdate: true, profileUpdate: true }
    },
    mock: {
      enabled: true,
      types: { behavioral: true, technical: true, dsa: true, system: true, gd: false },
      weights: { technical: 35, communication: 25, confidence: 20, structure: 10, time: 10 },
      limits: { maxPerDay: 3, maxDuration: 30 },
      report: { fillerWords: true, transcription: true, email: true }
    },
    antiCheat: {
      enabled: true,
      methods: { tab: true, faceNone: true, faceMulti: true, copyPaste: true, unfocus: true, screenshot: true, eyeGaze: false, audio: false },
      sensitivity: { flagAfter: 3, terminateAfter: 5, faceSens: 'Medium' },
      actions: { warn: true, notifyAdmin: true, takeScreenshot: true, retention: '30 days' },
      requirements: { camera: true, mic: true, fullscreen: true },
      report: { autoGen: true, includeScreenshots: true, shareRecruiter: true }
    },
    general: {
      dataUsage: true,
      anonymized: true,
      shareAggregated: false,
      logging: true,
      logRetention: '90 days',
      performance: { responseTime: 5, accuracy: 75, alertMethod: 'Both' }
    }
  });

  const sections = [
    { id: 'resume', label: 'Resume Intelligence', icon: <Bot size={18} /> },
    { id: 'jobRec', label: 'Job Recommendation', icon: <Briefcase size={18} /> },
    { id: 'prediction', label: 'Placement Prediction', icon: <TrendingUp size={18} /> },
    { id: 'skillGap', label: 'Skill Gap Analyzer', icon: <Target size={18} /> },
    { id: 'ranking', label: 'Candidate Ranking', icon: <Trophy size={18} /> },
    { id: 'mock', label: 'Mock Interview', icon: <Mic size={18} /> },
    { id: 'antiCheat', label: 'Anti-Cheat System', icon: <ShieldAlert size={18} /> },
    { id: 'general', label: 'General AI Config', icon: <Settings size={18} /> },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sectionElements = sections.map(s => document.getElementById(s.id));
      const scrollPosition = window.scrollY + 150;

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        if (sectionElements[i] && scrollPosition >= sectionElements[i].offsetTop) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggle = (path, value) => {
    const keys = path.split('.');
    setSettings(prev => {
      const newSettings = { ...prev };
      let current = newSettings;
      for (let i = 0; i < keys.length - 1; i++) {
        current = current[keys[i]];
      }
      current[keys[keys.length - 1]] = value;
      return newSettings;
    });
    setHasUnsavedChanges(true);
  };

  const handleWeightChange = (section, key, value) => {
    setSettings(prev => {
      const newSettings = { ...prev };
      newSettings[section].weights[key] = parseInt(value);
      return newSettings;
    });
    setHasUnsavedChanges(true);
  };

  const calculateTotal = (weights) => {
    return Object.values(weights).reduce((a, b) => a + b, 0);
  };

  const saveChanges = () => {
    toast.success('AI settings updated successfully ✓');
    setHasUnsavedChanges(false);
  };

  const resetToDefaults = () => {
    if (window.confirm('Reset all AI settings to default values? This cannot be undone.')) {
      // In a real app, this would fetch defaults from an API or constant
      toast.success('Settings reset to defaults');
      setHasUnsavedChanges(false);
    }
  };

  const renderSlider = (section, key, label) => (
    <div className="setting-item" key={key}>
      <div className="setting-label">
        <span>{label}</span>
        <span>{settings[section].weights[key]}%</span>
      </div>
      <input 
        type="range" 
        className="range-slider" 
        min="0" max="100" 
        value={settings[section].weights[key]} 
        onChange={(e) => handleWeightChange(section, key, e.target.value)}
      />
    </div>
  );

  const renderToggle = (path, label, desc = '') => {
    const keys = path.split('.');
    let current = settings;
    keys.forEach(k => current = current[k]);
    
    return (
      <div className="checkbox-item" onClick={() => handleToggle(path, !current)}>
        <label className="switch">
          <input type="checkbox" checked={current} onChange={() => {}} />
          <span className="slider"></span>
        </label>
        <div>
          <span style={{ display: 'block' }}>{label}</span>
          {desc && <span className="helper-text">{desc}</span>}
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      
      <main className="flex-1 ml-64 flex flex-col h-full relative">
        <TopBar userName="Admin Panel" companyName="IIT Delhi" />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="ai-settings-container">
            {/* Page Header */}
            <header className="ai-header">
              <div className="ai-header-left">
                <h1>AI Settings</h1>
                <p>Configure how AI features behave across the platform</p>
              </div>
              <div className="header-actions">
                <button className="btn-reset" onClick={resetToDefaults}>
                  <RotateCcw size={18} style={{ marginRight: '8px' }} /> Reset to Defaults
                </button>
                <button className="btn-save" onClick={saveChanges}>
                  <Save size={18} style={{ marginRight: '8px' }} /> Save All Changes
                </button>
              </div>
            </header>

            <div className="info-banner">
              <Info size={20} />
              <span>Changes to AI settings apply platform-wide and affect all students and recruiters. Review carefully before saving.</span>
            </div>

            <div className="settings-layout">
              {/* Left Nav */}
              <nav className="settings-nav">
                {sections.map(s => (
                  <div 
                    key={s.id} 
                    className={`nav-item ${activeSection === s.id ? 'active' : ''}`}
                    onClick={() => document.getElementById(s.id).scrollIntoView()}
                  >
                    {s.icon} {s.label}
                  </div>
                ))}
              </nav>

              {/* Content Area */}
              <div className="settings-content" ref={contentRef}>
                
                {/* Resume Intelligence */}
                <section id="resume" className="settings-section">
                  <div className="section-header">
                    <div className="section-title-box">
                      <h2>🤖 Resume Intelligence</h2>
                      <p>AI scans and scores student resumes against job descriptions</p>
                    </div>
                    <div className="master-toggle">
                      <label className="switch">
                        <input type="checkbox" checked={settings.resume.enabled} onChange={(e) => handleToggle('resume.enabled', e.target.checked)} />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>
                  <div className={`section-body ${!settings.resume.enabled ? 'section-disabled' : ''}`}>
                    {!settings.resume.enabled && <div className="disabled-overlay">Feature Disabled</div>}
                    
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Resume Scoring Weights</h3>
                    <div className="sub-settings-grid">
                      {renderSlider('resume', 'skills', 'Skills Match')}
                      {renderSlider('resume', 'experience', 'Experience')}
                      {renderSlider('resume', 'education', 'Education')}
                      {renderSlider('resume', 'projects', 'Projects')}
                      {renderSlider('resume', 'certifications', 'Certifications')}
                      {renderSlider('resume', 'completeness', 'Profile Completeness')}
                    </div>
                    
                    {(() => {
                      const total = calculateTotal(settings.resume.weights);
                      return (
                        <div className={`total-indicator ${total === 100 ? 'total-success' : 'total-error'}`}>
                          Total: {total}% {total === 100 ? '✅' : `❌ Must equal 100% (Current: ${total}%)`}
                        </div>
                      );
                    })()}

                    <div className="sub-settings-grid" style={{ marginTop: '40px' }}>
                      <div className="input-group">
                        <label>Minimum score for "Strong Match"</label>
                        <input type="number" value={settings.resume.thresholds.strong} onChange={(e) => handleToggle('resume.thresholds.strong', e.target.value)} />
                      </div>
                      <div className="input-group">
                        <label>Minimum score for "Good Match"</label>
                        <input type="number" value={settings.resume.thresholds.good} onChange={(e) => handleToggle('resume.thresholds.good', e.target.value)} />
                      </div>
                    </div>

                    <div className="checkbox-list" style={{ marginTop: '32px' }}>
                      {renderToggle('resume.atsCheck', 'Enable ATS compatibility check')}
                      {renderToggle('resume.flagVisuals', 'Flag resumes with tables or images')}
                      {renderToggle('resume.autoAnalyze', 'Auto-analyze resume on upload')}
                      {renderToggle('resume.notifyStudent', 'Notify student when ready')}
                    </div>
                  </div>
                </section>

                {/* Job Recommendation */}
                <section id="jobRec" className="settings-section">
                  <div className="section-header">
                    <div className="section-title-box">
                      <h2>💼 Job Recommendation</h2>
                      <p>AI suggests relevant jobs to students based on their profile</p>
                    </div>
                    <div className="master-toggle">
                      <label className="switch">
                        <input type="checkbox" checked={settings.jobRec.enabled} onChange={(e) => handleToggle('jobRec.enabled', e.target.checked)} />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>
                  <div className={`section-body ${!settings.jobRec.enabled ? 'section-disabled' : ''}`}>
                    {!settings.jobRec.enabled && <div className="disabled-overlay">Feature Disabled</div>}
                    
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Recommendation Algorithm Weights</h3>
                    <div className="sub-settings-grid">
                      {renderSlider('jobRec', 'skills', 'Skills Match')}
                      {renderSlider('jobRec', 'cgpa', 'CGPA')}
                      {renderSlider('jobRec', 'branch', 'Branch Eligibility')}
                      {renderSlider('jobRec', 'pastApps', 'Past Applications')}
                      {renderSlider('jobRec', 'completeness', 'Profile Completeness')}
                      {renderSlider('jobRec', 'location', 'Location Preference')}
                    </div>

                    <div className="checkbox-list" style={{ marginTop: '32px' }}>
                      {renderToggle('jobRec.rules.ignoreCgpa', 'Show jobs even if CGPA is below minimum')}
                      {renderToggle('jobRec.rules.includeApplied', 'Include jobs already applied to')}
                      {renderToggle('jobRec.rules.showInternships', 'Show internships to final year students')}
                    </div>

                    <div className="sub-settings-grid" style={{ marginTop: '32px' }}>
                      <div className="input-group">
                        <label>Max recommendations on dashboard</label>
                        <select value={settings.jobRec.display.maxRecs} onChange={(e) => handleToggle('jobRec.display.maxRecs', e.target.value)}>
                          {[3, 5, 8, 10].map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                      </div>
                      <div className="input-group">
                        <label>Refresh frequency</label>
                        <select value={settings.jobRec.display.frequency} onChange={(e) => handleToggle('jobRec.display.frequency', e.target.value)}>
                          {['Real-time', 'Daily', 'Weekly'].map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Placement Prediction */}
                <section id="prediction" className="settings-section">
                  <div className="section-header">
                    <div className="section-title-box">
                      <h2>📈 Placement Prediction</h2>
                      <p>AI predicts placement probability and expected CTC range</p>
                    </div>
                    <div className="master-toggle">
                      <label className="switch">
                        <input type="checkbox" checked={settings.prediction.enabled} onChange={(e) => handleToggle('prediction.enabled', e.target.checked)} />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>
                  <div className={`section-body ${!settings.prediction.enabled ? 'section-disabled' : ''}`}>
                    {!settings.prediction.enabled && <div className="disabled-overlay">Feature Disabled</div>}
                    
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Prediction Model Inputs</h3>
                    <div className="checkbox-list">
                      {Object.keys(settings.prediction.factors).map(factor => (
                        <label key={factor} className="checkbox-item">
                          <input 
                            type="checkbox" 
                            checked={settings.prediction.factors[factor]} 
                            onChange={(e) => handleToggle(`prediction.factors.${factor}`, e.target.checked)} 
                          />
                          {factor.charAt(0).toUpperCase() + factor.slice(1)}
                        </label>
                      ))}
                    </div>

                    <div className="setting-item" style={{ marginTop: '32px' }}>
                      <div className="setting-label">
                        <span>Confidence Threshold</span>
                        <span>{settings.prediction.confidence}%</span>
                      </div>
                      <input 
                        type="range" 
                        className="range-slider" 
                        value={settings.prediction.confidence} 
                        onChange={(e) => handleToggle('prediction.confidence', e.target.value)} 
                      />
                      <span className="helper-text">Below this confidence, prediction is hidden from student.</span>
                    </div>

                    <div className="checkbox-list" style={{ marginTop: '32px' }}>
                      {renderToggle('prediction.ctcEnabled', 'Enable CTC range prediction')}
                      {renderToggle('prediction.access.studentSee', 'Allow students to see their own prediction')}
                      {renderToggle('prediction.access.recruiterSee', 'Allow recruiters to see prediction scores')}
                    </div>
                  </div>
                </section>

                {/* Skill Gap Analyzer */}
                <section id="skillGap" className="settings-section">
                  <div className="section-header">
                    <div className="section-title-box">
                      <h2>🎯 Skill Gap Analyzer</h2>
                      <p>AI compares student skills against job market demands</p>
                    </div>
                    <div className="master-toggle">
                      <label className="switch">
                        <input type="checkbox" checked={settings.skillGap.enabled} onChange={(e) => handleToggle('skillGap.enabled', e.target.checked)} />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>
                  <div className={`section-body ${!settings.skillGap.enabled ? 'section-disabled' : ''}`}>
                    {!settings.skillGap.enabled && <div className="disabled-overlay">Feature Disabled</div>}
                    
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Data Sources</h3>
                    <div className="checkbox-list">
                      {renderToggle('skillGap.sources.platform', 'Active job postings on platform')}
                      {renderToggle('skillGap.sources.industry', 'Industry benchmarks')}
                      {renderToggle('skillGap.sources.external', 'External job boards (API)')}
                    </div>

                    {settings.skillGap.sources.external && (
                      <div className="sub-settings-grid" style={{ marginTop: '24px' }}>
                        <div className="input-group">
                          <label>LinkedIn API Key</label>
                          <div className="api-key-input">
                            <input type="password" placeholder="••••••••••••••••" />
                            <button className="btn-verify">Verify</button>
                          </div>
                        </div>
                        <div className="input-group">
                          <label>Naukri API Key</label>
                          <div className="api-key-input">
                            <input type="password" placeholder="••••••••••••••••" />
                            <button className="btn-verify">Verify</button>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="setting-item" style={{ marginTop: '32px' }}>
                      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Preferred Learning Platforms</h3>
                      <div className="chip-group">
                        {['Coursera', 'Udemy', 'YouTube', 'edX', 'NPTEL', 'freeCodeCamp'].map(p => (
                          <div 
                            key={p} 
                            className={`chip ${settings.skillGap.learning.platforms.includes(p) ? 'active' : ''}`}
                            onClick={() => {
                              const current = settings.skillGap.learning.platforms;
                              const next = current.includes(p) ? current.filter(x => x !== p) : [...current, p];
                              handleToggle('skillGap.learning.platforms', next);
                            }}
                          >
                            {p}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>

                {/* Candidate Ranking */}
                <section id="ranking" className="settings-section">
                  <div className="section-header">
                    <div className="section-title-box">
                      <h2>🏆 Candidate Ranking</h2>
                      <p>AI auto-ranks applicants for recruiters</p>
                    </div>
                    <div className="master-toggle">
                      <label className="switch">
                        <input type="checkbox" checked={settings.ranking.enabled} onChange={(e) => handleToggle('ranking.enabled', e.target.checked)} />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>
                  <div className={`section-body ${!settings.ranking.enabled ? 'section-disabled' : ''}`}>
                    {!settings.ranking.enabled && <div className="disabled-overlay">Feature Disabled</div>}
                    
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Default Ranking Weights</h3>
                    <div className="sub-settings-grid">
                      {renderSlider('ranking', 'resume', 'Resume Match')}
                      {renderSlider('ranking', 'assessment', 'Assessment Score')}
                      {renderSlider('ranking', 'cgpa', 'CGPA')}
                      {renderSlider('ranking', 'overlap', 'Skills Overlap')}
                      {renderSlider('ranking', 'completeness', 'Profile Completeness')}
                    </div>

                    <div className="checkbox-list" style={{ marginTop: '32px' }}>
                      {renderToggle('ranking.rules.autoShortlist', 'Automatically shortlist top candidates')}
                      {renderToggle('ranking.rules.excludeCgpa', 'Exclude candidates below min CGPA')}
                      {renderToggle('ranking.visibility.showRecruiter', 'Show AI rank to recruiters')}
                      {renderToggle('ranking.visibility.showReasoning', 'Show AI reasoning/explanation')}
                    </div>
                  </div>
                </section>

                {/* Mock Interview */}
                <section id="mock" className="settings-section">
                  <div className="section-header">
                    <div className="section-title-box">
                      <h2>🎤 Mock Interview</h2>
                      <p>AI conducts simulated interviews and evaluations</p>
                    </div>
                    <div className="master-toggle">
                      <label className="switch">
                        <input type="checkbox" checked={settings.mock.enabled} onChange={(e) => handleToggle('mock.enabled', e.target.checked)} />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>
                  <div className={`section-body ${!settings.mock.enabled ? 'section-disabled' : ''}`}>
                    {!settings.mock.enabled && <div className="disabled-overlay">Feature Disabled</div>}
                    
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Evaluation Criteria Weights</h3>
                    <div className="sub-settings-grid">
                      {renderSlider('mock', 'technical', 'Technical Accuracy')}
                      {renderSlider('mock', 'communication', 'Communication')}
                      {renderSlider('mock', 'confidence', 'Confidence')}
                      {renderSlider('mock', 'structure', 'Answer Structure')}
                      {renderSlider('mock', 'time', 'Time Management')}
                    </div>

                    <div className="checkbox-list" style={{ marginTop: '32px' }}>
                      {Object.keys(settings.mock.types).map(type => (
                        <label key={type} className="checkbox-item">
                          <input type="checkbox" checked={settings.mock.types[type]} onChange={(e) => handleToggle(`mock.types.${type}`, e.target.checked)} />
                          {type.charAt(0).toUpperCase() + type.slice(1)} Round
                        </label>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Anti-Cheat System */}
                <section id="antiCheat" className="settings-section">
                  <div className="section-header">
                    <div className="section-title-box">
                      <h2>🛡️ Anti-Cheat System</h2>
                      <p>AI monitors students during assessments for suspicious behavior</p>
                    </div>
                    <div className="master-toggle">
                      <label className="switch">
                        <input type="checkbox" checked={settings.antiCheat.enabled} onChange={(e) => handleToggle('antiCheat.enabled', e.target.checked)} />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>
                  <div className={`section-body ${!settings.antiCheat.enabled ? 'section-disabled' : ''}`}>
                    {!settings.antiCheat.enabled && <div className="disabled-overlay">Feature Disabled</div>}
                    
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Detection Methods</h3>
                    <div className="checkbox-list">
                      {renderToggle('antiCheat.methods.tab', 'Tab switch detection')}
                      {renderToggle('antiCheat.methods.faceNone', 'Face not detected alert')}
                      {renderToggle('antiCheat.methods.copyPaste', 'Copy-paste attempt')}
                      {renderToggle('antiCheat.methods.screenshot', 'Screenshot attempt')}
                    </div>

                    <div className="sub-settings-grid" style={{ marginTop: '32px' }}>
                      <div className="input-group">
                        <label>Flag after X violations</label>
                        <input type="number" value={settings.antiCheat.sensitivity.flagAfter} onChange={(e) => handleToggle('antiCheat.sensitivity.flagAfter', e.target.value)} />
                      </div>
                      <div className="input-group">
                        <label>Face detection sensitivity</label>
                        <select value={settings.antiCheat.sensitivity.faceSens} onChange={(e) => handleToggle('antiCheat.sensitivity.faceSens', e.target.value)}>
                          {['Low', 'Medium', 'High'].map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>
                </section>

                {/* General AI Config */}
                <section id="general" className="settings-section">
                  <div className="section-header">
                    <div className="section-title-box">
                      <h2>⚙️ General AI Config</h2>
                      <p>Core platform-wide AI behavior and model status</p>
                    </div>
                  </div>
                  <div className="section-body">
                    <div className="info-card">
                      <div className="info-card-grid">
                        <div className="info-card-item">
                          <label>Model Version</label>
                          <p>CampusHire AI v2.1</p>
                        </div>
                        <div className="info-card-item">
                          <label>Last Updated</label>
                          <p>April 30, 2026</p>
                        </div>
                        <div className="info-card-item">
                          <label>System Status</label>
                          <p className="status-online">✅ All systems operational</p>
                        </div>
                        <div className="info-card-item">
                          <label>Log Retention</label>
                          <p>{settings.general.logRetention}</p>
                        </div>
                      </div>
                    </div>

                    <div className="global-toggle-box">
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="text-lg font-black text-rose-900">Enable All AI Features</h3>
                          <p className="text-rose-700/70 text-sm">Turning this OFF disables all AI features platform-wide instantly.</p>
                        </div>
                        <label className="switch">
                          <input type="checkbox" checked={settings.global.enabled} onChange={(e) => handleToggle('global.enabled', e.target.checked)} />
                          <span className="slider"></span>
                        </label>
                      </div>
                      {!settings.global.enabled && (
                        <p className="warning-text">⚠️ Warning: All AI components are currently suspended.</p>
                      )}
                    </div>

                    <div className="checkbox-list" style={{ marginTop: '32px' }}>
                      {renderToggle('general.dataUsage', 'Use student data to improve models')}
                      {renderToggle('general.logging', 'Enable AI activity logging')}
                      {renderToggle('general.shareAggregated', 'Share aggregated insights')}
                    </div>
                  </div>
                </section>

              </div>
            </div>
          </div>
        </div>

        {/* Sticky Footer */}
        <footer className="ai-footer">
          <div className="footer-left">
            <span className="last-saved">Last saved: May 14, 2026 at 3:22 PM</span>
            {hasUnsavedChanges && (
              <div className="flex items-center gap-2">
                <div className="unsaved-dot"></div>
                <span className="text-amber-600 text-xs font-bold uppercase tracking-widest">Unsaved Changes</span>
              </div>
            )}
          </div>
          <div className="footer-right flex gap-4">
            <button className="btn-reset" onClick={resetToDefaults}>Reset to Defaults</button>
            <button className="btn-save" onClick={saveChanges}>Save All Changes</button>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default AISettings;
