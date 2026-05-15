import React, { useState } from 'react';
import { 
  FileText, 
  Upload, 
  ChevronRight, 
  CheckCircle2, 
  AlertCircle, 
  Target, 
  Zap, 
  Briefcase, 
  GraduationCap, 
  Layout, 
  Search,
  Download,
  RotateCcw,
  ExternalLink,
  Table as TableIcon,
  Heading
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import Sidebar from '../../components/dashboard/Sidebar';
import TopBar from '../../components/dashboard/TopBar';
import './ResumeAnalysis.css';

const ResumeAnalysis = () => {
  const [step, setStep] = useState('upload'); // upload | analyzing | results
  const [targetRole, setTargetRole] = useState('');
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
    } else {
      toast.error('Please upload a PDF file');
    }
  };

  const startAnalysis = () => {
    if (!file) return toast.error('Please upload your resume');
    setStep('analyzing');
    setTimeout(() => setStep('results'), 3000);
  };

  const renderUpload = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }}
      className="ra-upload-box"
    >
      <h1 className="text-4xl font-black text-slate-900 mb-2">Resume Intelligence</h1>
      <p className="text-slate-500 mb-10">AI-powered resume analysis to help you land your dream job.</p>

      <div className="ra-drop-zone" onClick={() => document.getElementById('resume-input').click()}>
        <input type="file" id="resume-input" hidden accept=".pdf" onChange={handleFileChange} />
        <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
          {file ? <FileText size={40} /> : <Upload size={40} />}
        </div>
        <h3>{file ? file.name : "Drop your resume here (PDF only)"}</h3>
        <p>Or click to browse files from your computer</p>
      </div>

      <div className="space-y-6 text-left max-w-md mx-auto">
        <div className="form-group">
          <label className="form-label text-slate-900">What role are you applying for?</label>
          <div className="relative">
            <Target size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-indigo-500 font-bold"
              placeholder="e.g. Full Stack Developer"
              value={targetRole}
              onChange={e => setTargetRole(e.target.value)}
            />
          </div>
        </div>

        <button 
          onClick={startAnalysis}
          disabled={!file}
          className="w-full py-5 bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all disabled:opacity-50"
        >
          Analyze Resume
        </button>
        
        <button className="w-full py-4 text-indigo-600 font-bold hover:bg-indigo-50 rounded-2xl transition-all">
          Analyze my uploaded profile resume
        </button>
      </div>
    </motion.div>
  );

  const renderAnalyzing = () => (
    <div className="ra-loader">
      <motion.div 
        animate={{ rotate: 360 }} 
        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
        className="w-24 h-24 border-8 border-slate-100 border-t-indigo-600 rounded-full mb-8"
      />
      <h2 className="text-2xl font-black text-slate-900 mb-2">AI is analyzing your resume...</h2>
      <p className="text-slate-500">Checking keywords, formatting, and ATS compatibility</p>
      <div className="w-64 h-2 bg-slate-100 rounded-full mt-8 overflow-hidden">
        <motion.div 
          initial={{ width: 0 }} 
          animate={{ width: "100%" }} 
          transition={{ duration: 2.8 }}
          className="h-full bg-indigo-600" 
        />
      </div>
    </div>
  );

  const renderResults = () => (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="animate-in fade-in duration-700">
      
      {/* Hero Score */}
      <div className="ra-hero">
        <div className="ra-score-circle">
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle cx="90" cy="90" r="80" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="12" />
            <motion.circle 
              cx="90" cy="90" r="80" fill="none" stroke="#10b981" strokeWidth="12" strokeDasharray="502"
              initial={{ strokeDashoffset: 502 }}
              animate={{ strokeDashoffset: 502 - (502 * 0.74) }}
              transition={{ duration: 2, ease: "easeOut" }}
            />
          </svg>
          <div className="ra-score-value">
            <h2>74</h2>
            <span>/ 100</span>
          </div>
        </div>
        <div>
          <div className="ra-grade-badge">Grade: B+</div>
          <h2 className="text-4xl font-black mt-4 mb-2">Overall Resume Health</h2>
          <p className="text-slate-400 max-w-md">Your resume is looking good, but there's room for improvement in "Experience" and "Projects" sections.</p>
        </div>
      </div>

      {/* Granular Scores */}
      <div className="ra-section-grid">
        {[
          { label: 'Contact Info', score: '10/10', icon: <CheckCircle2 className="text-emerald-500" /> },
          { label: 'Summary', score: '6/10', icon: <AlertCircle className="text-amber-500" /> },
          { label: 'Experience', score: '18/25', icon: <Briefcase className="text-indigo-500" /> },
          { label: 'Skills', score: '14/20', icon: <Zap className="text-amber-500" /> },
          { label: 'Education', score: '15/15', icon: <CheckCircle2 className="text-emerald-500" /> },
          { label: 'Projects', score: '11/15', icon: <Layout className="text-indigo-500" /> }
        ].map((s, i) => (
          <div key={i} className="ra-score-card">
            <div className="ra-card-info">
              <h4>{s.label}</h4>
              <p>{s.score}</p>
            </div>
            {s.icon}
          </div>
        ))}
      </div>

      {/* JD Match Section */}
      <div className="ra-match-card">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h3 className="text-xl font-black text-slate-900">JD Match: {targetRole || "Full Stack Developer"}</h3>
            <p className="text-sm text-slate-500 mt-1">Your resume matches 68% of the typical requirements for this role.</p>
          </div>
          <div className="px-6 py-2 bg-indigo-50 text-indigo-600 rounded-xl font-black text-xl">68%</div>
        </div>
        
        <div className="ra-keyword-grid">
          <div>
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Keywords Found</h4>
            <div className="ra-keyword-list">
              {['React', 'Node.js', 'SQL', 'REST API', 'JavaScript', 'Git', 'Agile'].map(k => (
                <span key={k} className="ra-chip matched">{k}</span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Keywords Missing</h4>
            <div className="ra-keyword-list">
              {['Docker', 'Kubernetes', 'AWS', 'Redis', 'Unit Testing'].map(k => (
                <span key={k} className="ra-chip missing">{k}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AI Suggestions */}
      <div className="mb-12">
        <h3 className="text-xl font-black text-slate-900 mb-6">AI Optimization Suggestions</h3>
        <div className="space-y-4">
          {[
            { cat: 'Content', issue: 'Your summary is too generic', fix: 'Add quantified achievements like "Improved API response time by 40%".', impact: 'High' },
            { cat: 'Format', issue: 'Missing standard section headers', fix: 'Use "Work Experience" instead of "Professional Journey".', impact: 'Medium' },
            { cat: 'ATS', issue: 'Uses tables (ATS unfriendly)', fix: 'Remove nested tables and use simple lists for better readability.', impact: 'High' },
            { cat: 'Keywords', issue: 'Cloud skills not highlighted', fix: 'Add a dedicated section for Cloud Tools like AWS/Azure.', impact: 'Medium' }
          ].map((s, i) => (
            <div key={i} className="ra-suggestion-item">
              <div className="ra-suggestion-header">
                <div>
                  <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2 py-1 rounded-md">{s.cat}</span>
                  <h4 className="font-bold text-slate-900 mt-2 flex items-center gap-2">
                    <AlertCircle size={16} className={s.impact === 'High' ? 'text-rose-500' : 'text-amber-500'} /> {s.issue}
                  </h4>
                </div>
                <span className={`ra-impact-badge ${s.impact === 'High' ? 'impact-high' : 'impact-medium'}`}>Impact: {s.impact}</span>
              </div>
              <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 italic">
                <span className="font-black text-slate-900 not-italic mr-2">Fix:</span> {s.fix}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ATS Check Section */}
      <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white mb-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h3 className="text-2xl font-black">ATS Compatibility Check</h3>
            <p className="text-slate-400 mt-1">Based on common industry standards for Applicant Tracking Systems.</p>
          </div>
          <div className="text-right">
            <p className="text-5xl font-black text-emerald-400">82%</p>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">ATS Score</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm font-bold"><CheckCircle2 className="text-emerald-400" size={18} /> Standard font family detected</div>
            <div className="flex items-center gap-3 text-sm font-bold"><CheckCircle2 className="text-emerald-400" size={18} /> No complex graphics found</div>
            <div className="flex items-center gap-3 text-sm font-bold text-rose-400"><AlertCircle size={18} /> Table structure might block parsing</div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm font-bold"><CheckCircle2 className="text-emerald-400" size={18} /> Valid PDF structure</div>
            <div className="flex items-center gap-3 text-sm font-bold text-rose-400"><AlertCircle size={18} /> Missing "Skills" standard header</div>
            <div className="flex items-center gap-3 text-sm font-bold"><CheckCircle2 className="text-emerald-400" size={18} /> Clear contact information</div>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="flex justify-between items-center pt-8 border-t border-slate-200">
        <button className="flex items-center gap-2 text-indigo-600 font-bold hover:underline">
          <ExternalLink size={18} /> Improvement Tips & Articles
        </button>
        <div className="flex gap-4">
          <button onClick={() => setStep('upload')} className="flex items-center gap-2 px-6 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-all">
            <RotateCcw size={18} /> Re-analyze
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-100">
            <Download size={18} /> Download Analysis PDF
          </button>
        </div>
      </div>

    </motion.div>
  );

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="flex-1 ml-64 flex flex-col h-full relative">
        <TopBar userName="Sheetanshu" />
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="ra-container">
            {step === 'upload' && renderUpload()}
            {step === 'analyzing' && renderAnalyzing()}
            {step === 'results' && renderResults()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ResumeAnalysis;
