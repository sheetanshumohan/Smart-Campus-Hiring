import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ChevronLeft, 
  Trophy, 
  Clock, 
  Target, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  BrainCircuit, 
  Code2, 
  FileText, 
  ChevronDown, 
  ChevronUp,
  Share2,
  Download,
  Mail,
  Zap
} from 'lucide-react';

const TestResult = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [expandedExplanation, setExpandedExplanation] = useState(null);

  const mockResult = {
    score: 74,
    total: 100,
    status: 'Passed',
    percentile: 88,
    timeTaken: '48 min 20 sec',
    company: 'Google',
    role: 'SWE - Backend',
    sections: {
      mcq: { score: 15, total: 20, accuracy: 75 },
      coding: { score: 40, total: 50, testsPassed: '8/10' },
      subjective: { score: 19, total: 30 }
    },
    mcqAnalysis: [
      { id: 1, your: 'O(log n)', correct: 'O(log n)', result: 'Correct', time: '45s', explanation: 'Binary Search Tree operations like search, insert, and delete take O(log n) time in a balanced tree because each step halves the remaining nodes.' },
      { id: 2, your: 'useMemo', correct: 'useEffect', result: 'Wrong', time: '12s', explanation: 'The useEffect hook is specifically designed for side effects like API calls, subscriptions, or manual DOM mutations. useMemo is for memoizing values.' },
      { id: 3, your: 'path', correct: 'path', result: 'Correct', time: '30s', explanation: 'The path module provides utilities for working with file and directory paths in a way that is compatible across different operating systems.' }
    ],
    codingSummary: {
      problem: 'Two Sum',
      passed: '8 / 10',
      complexity: 'O(n)',
      memory: '42 MB',
      codeSnippet: 'function twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n}'
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-body pb-20 overflow-x-hidden">
      
      {/* HEADER */}
      <header className="bg-white border-b border-slate-200 px-8 py-4 sticky top-0 z-50 flex items-center justify-between">
        <button 
          onClick={() => navigate('/student/dashboard')}
          className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-accent transition-all"
        >
          <ChevronLeft size={20} /> Back to Dashboard
        </button>
        <div className="flex gap-4">
          <button className="p-2.5 text-slate-400 hover:bg-slate-50 rounded-xl border border-slate-100 transition-all"><Share2 size={18} /></button>
          <button className="p-2.5 text-slate-400 hover:bg-slate-50 rounded-xl border border-slate-100 transition-all"><Download size={18} /></button>
          <button className="px-6 py-2.5 bg-primary text-white rounded-xl font-bold text-sm shadow-lg shadow-slate-200 hover:bg-slate-800 transition-all flex items-center gap-2">
            <Mail size={18} /> Get PDF Report
          </button>
        </div>
      </header>

      {/* HERO SECTION - SCORE OVERVIEW */}
      <section className="max-w-6xl mx-auto px-8 py-16 text-center space-y-10">
        <div className="space-y-4 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="relative w-56 h-56 mx-auto mb-8">
            <svg className="w-full h-full -rotate-90">
              <circle className="text-slate-200" strokeWidth="12" stroke="currentColor" fill="transparent" r="90" cx="112" cy="112" />
              <circle 
                className={mockResult.status === 'Passed' ? 'text-emerald-500' : 'text-rose-500'} 
                strokeWidth="12" 
                strokeDasharray={2 * Math.PI * 90} 
                strokeDashoffset={2 * Math.PI * 90 * (1 - mockResult.score / 100)} 
                strokeLinecap="round" 
                stroke="currentColor" 
                fill="transparent" 
                r="90" 
                cx="112" 
                cy="112" 
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-6xl font-heading font-extrabold text-primary">{mockResult.score}</span>
              <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">/ 100</span>
            </div>
          </div>
          
          <div className="flex flex-col items-center gap-4">
            <div className={`px-8 py-2 rounded-full text-sm font-bold uppercase tracking-widest border-2 shadow-sm ${mockResult.status === 'Passed' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 'bg-rose-50 text-rose-600 border-rose-200'}`}>
              Assessment {mockResult.status}
            </div>
            <h1 className="text-4xl font-heading font-extrabold text-primary">Excellent Performance, {mockResult.status === 'Passed' ? 'Sheetanshu!' : 'Keep pushing!'}</h1>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">
              You scored better than <span className="font-extrabold text-accent">{mockResult.percentile}%</span> of candidates who took this test for the <span className="font-bold text-primary">{mockResult.role}</span> role at <span className="font-bold text-primary">{mockResult.company}</span>.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto animate-in fade-in duration-1000 delay-300">
          <StatMini label="Time Taken" value={mockResult.timeTaken} icon={<Clock size={20} />} />
          <StatMini label="Accuracy" value="78%" icon={<Target size={20} />} />
          <StatMini label="Global Rank" value="#42" icon={<Trophy size={20} />} />
          <StatMini label="Match Level" value="High" icon={<BrainCircuit size={20} />} />
        </div>
      </section>

      {/* SECTION-WISE BREAKDOWN */}
      <section className="max-w-6xl mx-auto px-8 py-12 space-y-8">
        <h2 className="text-2xl font-heading font-extrabold text-primary border-l-4 border-accent pl-6">Section-wise Breakdown</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <BreakdownCard 
            title="MCQ" 
            score={`${mockResult.sections.mcq.score}/${mockResult.sections.mcq.total}`} 
            detail={`Accuracy: ${mockResult.sections.mcq.accuracy}%`} 
            icon={<FileText className="text-blue-500" />} 
          />
          <BreakdownCard 
            title="Coding" 
            score={`${mockResult.sections.coding.score}/${mockResult.sections.coding.total}`} 
            detail={`Tests Passed: ${mockResult.sections.coding.testsPassed}`} 
            icon={<Code2 className="text-emerald-500" />} 
          />
          <BreakdownCard 
            title="Subjective" 
            score={`${mockResult.sections.subjective.score}/${mockResult.sections.subjective.total}`} 
            detail="Graded by AI & Peer" 
            icon={<FileText className="text-purple-500" />} 
          />
        </div>
      </section>

      {/* MCQ ANALYSIS */}
      <section className="max-w-6xl mx-auto px-8 py-12 space-y-8">
        <h2 className="text-2xl font-heading font-extrabold text-primary border-l-4 border-accent pl-6">MCQ Analysis</h2>
        <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Q#</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Your Answer</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Correct Answer</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Result</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest">Time Spent</th>
                <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {mockResult.mcqAnalysis.map((item) => (
                <React.Fragment key={item.id}>
                  <tr className={`transition-colors group ${item.result === 'Correct' ? 'hover:bg-emerald-50/30' : 'hover:bg-rose-50/30'}`}>
                    <td className="px-8 py-5 font-bold text-primary">{item.id}</td>
                    <td className={`px-8 py-5 text-sm font-bold ${item.result === 'Correct' ? 'text-emerald-600' : 'text-rose-600'}`}>{item.your}</td>
                    <td className="px-8 py-5 text-sm font-bold text-slate-700">{item.correct}</td>
                    <td className="px-8 py-5">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold border flex w-fit items-center gap-1 ${item.result === 'Correct' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'}`}>
                        {item.result === 'Correct' ? <CheckCircle2 size={12} /> : <XCircle size={12} />} {item.result}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-sm text-slate-400 font-medium">{item.time}</td>
                    <td className="px-8 py-5 text-right">
                      <button 
                        onClick={() => setExpandedExplanation(expandedExplanation === item.id ? null : item.id)}
                        className="text-xs font-bold text-accent hover:underline flex items-center gap-1 ml-auto"
                      >
                        {expandedExplanation === item.id ? 'Hide Explanation' : 'Show Explanation'}
                        {expandedExplanation === item.id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </button>
                    </td>
                  </tr>
                  {expandedExplanation === item.id && (
                    <tr className="bg-slate-50/50">
                      <td colSpan="6" className="px-8 py-6">
                        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Detailed Explanation</p>
                          <p className="text-sm text-slate-600 leading-relaxed">{item.explanation}</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* CODING SUBMISSION SUMMARY */}
      <section className="max-w-6xl mx-auto px-8 py-12 space-y-8">
        <h2 className="text-2xl font-heading font-extrabold text-primary border-l-4 border-accent pl-6">Coding Submission Summary</h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-8">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-primary">{mockResult.codingSummary.problem}</h3>
                <p className="text-xs font-bold text-emerald-600 uppercase">Status: Fully Accepted</p>
              </div>
              <div className="space-y-6">
                <MetricLine label="Test Cases Passed" value={mockResult.codingSummary.passed} />
                <MetricLine label="Time Complexity" value={mockResult.codingSummary.complexity} />
                <MetricLine label="Memory Used" value={mockResult.codingSummary.memory} />
              </div>
              <button className="w-full py-4 bg-slate-50 text-slate-600 rounded-xl font-bold text-sm hover:bg-slate-100 transition-all flex items-center justify-center gap-2">
                View Full Logs <ArrowRight size={18} />
              </button>
            </div>
          </div>
          <div className="lg:col-span-8 bg-slate-900 rounded-[32px] overflow-hidden shadow-2xl relative group">
            <div className="absolute top-6 right-6 px-3 py-1.5 bg-slate-800 text-slate-400 text-[10px] font-bold rounded-lg border border-slate-700">
              JavaScript
            </div>
            <pre className="p-10 font-mono text-sm leading-relaxed text-emerald-400 overflow-x-auto">
              {mockResult.codingSummary.codeSnippet}
            </pre>
          </div>
        </div>
      </section>

      {/* AI FEEDBACK */}
      <section className="max-w-6xl mx-auto px-8 py-12">
        <div className="bg-gradient-to-br from-indigo-600 to-primary rounded-[48px] p-12 text-white relative overflow-hidden shadow-2xl shadow-indigo-200">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full border border-white/20">
                <Zap size={20} className="text-indigo-300" />
                <span className="text-sm font-bold uppercase tracking-widest">AI Performance Insights</span>
              </div>
              <h2 className="text-4xl font-heading font-extrabold leading-tight">Based on your performance, we suggest improving:</h2>
              <div className="space-y-4">
                {['Dynamic Programming (Optimization)', 'SQL Complex Joins', 'Microservices Architecture'].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 bg-white/5 p-5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all cursor-default group">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/50 flex items-center justify-center font-bold text-sm group-hover:scale-110 transition-transform">{i+1}</div>
                    <span className="text-lg font-bold text-indigo-50">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-xl p-10 rounded-[40px] border border-white/20 space-y-8 text-center">
              <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center text-indigo-600 mx-auto shadow-xl">
                <BrainCircuit size={48} />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">Bridge your Skill Gaps</h3>
                <p className="text-indigo-100 text-sm">We've curated a personalized learning path based on your incorrect answers in this test.</p>
              </div>
              <button 
                onClick={() => navigate('/student/dashboard')}
                className="w-full py-5 bg-white text-indigo-600 rounded-2xl font-extrabold text-lg shadow-xl hover:bg-indigo-50 transition-all transform hover:-translate-y-1"
              >
                Start Skill Gap Analysis →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT HAPPENS NEXT */}
      <section className="max-w-4xl mx-auto px-8 py-20 text-center space-y-6">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
          <Clock size={32} />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-heading font-extrabold text-primary">What happens next?</h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            The recruiting team at <span className="font-bold text-primary">{mockResult.company}</span> will now review your coding patterns and subjective responses. You'll be notified via email within <span className="font-bold text-accent">3–5 business days</span> regarding the next interview round.
          </p>
        </div>
        <Link to="/student/dashboard" className="inline-flex items-center gap-2 text-sm font-bold text-accent hover:underline">
          Go back to my dashboard <ArrowRight size={16} />
        </Link>
      </section>

    </div>
  );
};

const StatMini = ({ label, value, icon }) => (
  <div className="bg-white p-6 rounded-[28px] border border-slate-200 shadow-sm flex items-center gap-4 group hover:border-accent transition-all">
    <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all shadow-sm">
      {icon}
    </div>
    <div className="text-left">
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">{label}</p>
      <p className="text-lg font-extrabold text-primary">{value}</p>
    </div>
  </div>
);

const BreakdownCard = ({ title, score, detail, icon }) => (
  <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-6 hover:shadow-xl transition-all group">
    <div className="flex items-center justify-between">
      <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center transition-transform group-hover:rotate-12">
        {icon}
      </div>
      <span className="text-2xl font-heading font-extrabold text-primary">{score}</span>
    </div>
    <div className="space-y-1">
      <h3 className="text-xl font-bold text-primary">{title}</h3>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{detail}</p>
    </div>
    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
      <div className="h-full bg-accent w-3/4 rounded-full" />
    </div>
  </div>
);

const MetricLine = ({ label, value }) => (
  <div className="flex items-center justify-between py-1 border-b border-slate-50">
    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{label}</span>
    <span className="text-sm font-extrabold text-primary">{value}</span>
  </div>
);

export default TestResult;
