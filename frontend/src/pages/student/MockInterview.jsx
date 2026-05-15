import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Video, 
  Mic, 
  MicOff, 
  Camera, 
  ChevronRight, 
  X, 
  Play, 
  CheckCircle2, 
  MessageSquare, 
  BrainCircuit, 
  Trophy, 
  Activity, 
  Clock, 
  AlertCircle,
  MoreHorizontal,
  ChevronLeft,
  Settings,
  Volume2,
  Minimize2,
  Maximize2,
  User,
  Zap
} from 'lucide-react';
import toast from 'react-hot-toast';

const MockInterview = () => {
  const navigate = useNavigate();
  const [screen, setScreen] = useState('setup'); // 'setup' | 'interview' | 'report'
  const [setupStep, setSetupStep] = useState(1);
  const [isAnswering, setIsAnswering] = useState(false);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [interviewType, setInterviewType] = useState('Technical Interview');

  const questions = [
    { id: 1, type: 'Technical', text: 'Explain the difference between Virtual DOM and Shadow DOM in the context of React.', duration: 120 },
    { id: 2, type: 'Behavioral', text: 'Tell me about a time you had a conflict with a team member. How did you resolve it?', duration: 180 },
    { id: 3, type: 'Technical', text: 'How does the Event Loop work in Node.js?', duration: 150 },
  ];

  const reportData = {
    score: 68,
    communication: 7.2,
    technical: 6.5,
    confidence: 8.0,
    fillers: { umm: 12, like: 8 },
    avgLength: '2 min 10 sec',
    evaluations: [
      { q: "What is Virtual DOM?", answer: "The virtual DOM is a light-weight copy of the real DOM...", feedback: "Good conceptual clarity. Could have explained the reconciliation process in more detail.", score: 7 },
      { q: "Conflict Resolution", answer: "In my last project, we had a disagreement over the database schema...", feedback: "Used the STAR method effectively. Strong emphasis on resolution and outcome.", score: 8 },
    ]
  };

  useEffect(() => {
    let timer;
    if (screen === 'interview' && isAnswering) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [screen, isAnswering]);

  const handleStartInterview = () => {
    setScreen('interview');
    setTimeLeft(0);
    setCurrentQuestionIdx(0);
    toast.success('Interview started! Prepare to answer.');
  };

  const handleNextQuestion = () => {
    if (currentQuestionIdx < questions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      setIsAnswering(false);
      setTimeLeft(0);
      toast.success('Next question!');
    } else {
      setScreen('report');
      toast.success('Interview completed! Generating report...');
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950 text-white z-[2000] flex flex-col font-body overflow-hidden">
      
      {/* MINIMAL TOP BAR */}
      <header className="h-16 border-b border-white/10 flex items-center justify-between px-8 bg-slate-900/50 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-500/20">AI</div>
          <h1 className="text-sm font-heading font-extrabold tracking-wider uppercase">AI Mock Assistant</h1>
        </div>
        
        {screen === 'interview' && (
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 px-4 py-1.5 bg-rose-500/10 text-rose-500 border border-rose-500/20 rounded-full text-[10px] font-bold uppercase tracking-widest">
              <div className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse" /> Live Recording
            </div>
            <button onClick={() => setScreen('report')} className="text-xs font-bold text-slate-400 hover:text-white transition-all">End Interview</button>
          </div>
        )}
        
        <button onClick={() => navigate('/student/dashboard')} className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-full transition-all">
          <X size={20} />
        </button>
      </header>

      {/* SCREEN CONTENT */}
      <div className="flex-1 overflow-y-auto">
        
        {/* 1. PRE-INTERVIEW SETUP */}
        {screen === 'setup' && (
          <div className="max-w-6xl mx-auto px-8 py-20 animate-in fade-in zoom-in-95 duration-700">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-10">
                <div className="space-y-4">
                  <h2 className="text-5xl font-heading font-extrabold leading-tight">Mock Interview <br /><span className="text-indigo-500">Simulator</span></h2>
                  <p className="text-slate-400 text-lg max-w-md">Master your interview skills with our real-time AI evaluator. Get instant feedback on your tone, content, and confidence.</p>
                </div>

                <div className="space-y-8">
                  <div className="space-y-4">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Step 1: Select Interview Type</p>
                    <div className="flex flex-wrap gap-3">
                      {['HR Interview', 'Technical Interview', 'DSA Round', 'System Design'].map(type => (
                        <button 
                          key={type}
                          onClick={() => setInterviewType(type)}
                          className={`px-6 py-3 rounded-2xl text-xs font-bold border-2 transition-all ${interviewType === type ? 'bg-indigo-600 border-indigo-600 shadow-xl shadow-indigo-600/20' : 'bg-slate-900 border-slate-800 hover:border-slate-700'}`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Step 2: Domain/Role</label>
                      <select className="w-full bg-slate-900 border-2 border-slate-800 rounded-2xl px-4 py-3.5 text-sm font-bold outline-none focus:border-indigo-600 transition-all">
                        <option>Full Stack Developer</option>
                        <option>Backend Engineer</option>
                        <option>Product Manager</option>
                        <option>Data Scientist</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Step 3: Difficulty</label>
                      <select className="w-full bg-slate-900 border-2 border-slate-800 rounded-2xl px-4 py-3.5 text-sm font-bold outline-none focus:border-indigo-600 transition-all">
                        <option>Medium</option>
                        <option>Easy</option>
                        <option>Hard</option>
                        <option>Random</option>
                      </select>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={handleStartInterview}
                  className="px-12 py-5 bg-white text-slate-950 rounded-2xl font-extrabold text-lg hover:bg-indigo-50 shadow-xl shadow-white/5 transition-all transform hover:-translate-y-1 flex items-center gap-3"
                >
                  Start Interview <ChevronRight size={24} />
                </button>
              </div>

              {/* Hardware Test Section */}
              <div className="bg-slate-900 rounded-[48px] p-10 border border-white/5 space-y-8 shadow-2xl">
                <div className="relative w-full aspect-video bg-slate-800 rounded-[32px] overflow-hidden border border-white/10 shadow-inner group">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <User size={64} className="text-white opacity-10" />
                  </div>
                  {/* Simulated Camera Feed Overlay */}
                  <div className="absolute bottom-6 left-6 flex items-center gap-3 px-4 py-2 bg-slate-950/60 backdrop-blur-md rounded-full border border-white/10">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Camera Ready</span>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-600/20 text-indigo-500 rounded-xl flex items-center justify-center">
                        <Mic size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-bold">Microphone Test</p>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest italic">Speak to test levels</p>
                      </div>
                    </div>
                    <div className="flex gap-1 h-8 items-end">
                      {[1,2,3,4,5,6,7,8].map(i => (
                        <div key={i} className="w-1.5 bg-indigo-500 rounded-full animate-bounce" style={{ height: `${Math.random() * 100}%`, animationDelay: `${i * 0.1}s` }} />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-2xl border border-white/5">
                    <span className="text-xs font-bold text-slate-400">Environment Scan</span>
                    <span className="text-[10px] font-bold text-emerald-500 uppercase flex items-center gap-1"><CheckCircle2 size={12} /> Quiet & Well Lit</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. INTERVIEW SCREEN */}
        {screen === 'interview' && (
          <div className="h-full flex flex-col p-8 gap-8 animate-in fade-in duration-1000 relative">
            
            <div className="flex-1 flex gap-8 min-h-0">
              {/* AI Interviewer Area */}
              <div className="flex-1 bg-slate-900 rounded-[48px] border border-white/5 shadow-2xl relative overflow-hidden flex flex-col items-center justify-center group">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 to-slate-900/0 pointer-events-none" />
                <div className="w-48 h-48 bg-indigo-600 rounded-full flex items-center justify-center text-6xl font-bold shadow-[0_0_80px_rgba(79,70,229,0.4)] animate-pulse mb-8 border-4 border-indigo-500/50">
                  <BrainCircuit size={80} className="text-white" />
                </div>
                <div className="text-center space-y-2">
                  <p className="text-indigo-400 font-bold tracking-widest uppercase text-xs">AI Interviewer</p>
                  <h3 className="text-2xl font-bold text-slate-300">Evaluating Response...</h3>
                </div>

                {/* Question Overlay */}
                <div className="absolute top-12 left-12 right-12 bg-slate-950/40 backdrop-blur-xl p-8 rounded-[32px] border border-white/10 shadow-2xl animate-in slide-in-from-top duration-500">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-4 py-1 bg-indigo-600/20 text-indigo-400 text-[10px] font-bold rounded-full border border-indigo-600/30 uppercase tracking-widest">Question {currentQuestionIdx + 1} of {questions.length}</span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2"><Clock size={14} /> Time: {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
                  </div>
                  <h4 className="text-2xl font-bold text-white leading-relaxed">{questions[currentQuestionIdx].text}</h4>
                </div>

                {/* User PIP Feed */}
                <div className="absolute bottom-12 right-12 w-64 aspect-video bg-slate-800 rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl">
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-900/50">
                    <User size={32} className="text-white/10" />
                  </div>
                  <div className="absolute bottom-3 left-3 px-2 py-1 bg-black/40 backdrop-blur-md rounded-lg text-[8px] font-bold text-white uppercase">You</div>
                </div>
              </div>
            </div>

            {/* RESPONSE CONTROLS */}
            <div className="h-48 shrink-0 flex items-center justify-center relative">
              <div className="flex flex-col items-center gap-6">
                
                {/* Waveform Animation */}
                <div className="flex items-center gap-1.5 h-12">
                  {[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(i => (
                    <div 
                      key={i} 
                      className={`w-1 rounded-full transition-all duration-200 ${isAnswering ? 'bg-indigo-500 animate-pulse' : 'bg-slate-700'}`} 
                      style={{ 
                        height: isAnswering ? `${20 + Math.random() * 80}%` : '8px',
                        animationDelay: `${i * 0.05}s`
                      }} 
                    />
                  ))}
                </div>

                <div className="flex items-center gap-8">
                  {!isAnswering ? (
                    <button 
                      onClick={() => setIsAnswering(true)}
                      className="w-20 h-20 bg-indigo-600 rounded-full flex items-center justify-center shadow-xl shadow-indigo-600/20 hover:scale-110 transition-all group"
                    >
                      <Mic size={32} className="group-hover:scale-110 transition-transform" />
                    </button>
                  ) : (
                    <button 
                      onClick={handleNextQuestion}
                      className="px-10 py-5 bg-emerald-600 text-white rounded-[24px] font-extrabold text-lg shadow-xl shadow-emerald-600/20 hover:bg-emerald-500 transition-all flex items-center gap-3"
                    >
                      Stop & Next <ChevronRight size={24} />
                    </button>
                  )}
                  
                  <div className="flex items-center gap-4">
                    <button className="p-4 bg-slate-900 rounded-2xl border border-white/5 text-slate-400 hover:text-white transition-all"><MessageSquare size={20} /></button>
                    <button className="p-4 bg-slate-900 rounded-2xl border border-white/5 text-slate-400 hover:text-white transition-all"><Settings size={20} /></button>
                  </div>
                </div>
                
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{isAnswering ? "Transcribing your answer in real-time..." : "Click the microphone to start answering"}</p>
              </div>
            </div>
          </div>
        )}

        {/* 3. POST-INTERVIEW REPORT */}
        {screen === 'report' && (
          <div className="max-w-6xl mx-auto px-8 py-16 space-y-16 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 bg-slate-900 rounded-[48px] p-12 border border-white/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="space-y-6 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600/10 rounded-full border border-indigo-600/20 text-indigo-400">
                  <Trophy size={20} />
                  <span className="text-xs font-bold uppercase tracking-widest">Interview Report</span>
                </div>
                <h2 className="text-5xl font-heading font-extrabold">Overall Score: <span className="text-indigo-500">{reportData.score}/100</span></h2>
                <p className="text-slate-400 max-w-md text-lg">Great progress, Sheetanshu! You demonstrated strong technical knowledge. Improving your eye contact and reducing filler words will take you to the next level.</p>
                <div className="flex gap-4 justify-center md:justify-start">
                  <button onClick={() => setScreen('setup')} className="px-8 py-3.5 bg-indigo-600 rounded-xl font-bold hover:bg-indigo-500 shadow-xl shadow-indigo-600/20 transition-all">Try Again</button>
                  <button onClick={() => navigate('/student/dashboard')} className="px-8 py-3.5 bg-slate-800 rounded-xl font-bold hover:bg-slate-700 transition-all">Back to Dashboard</button>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
                <MetricCard label="Communication" value="7.2/10" color="indigo" />
                <MetricCard label="Technical" value="6.5/10" color="emerald" />
                <MetricCard label="Confidence" value="8.0/10" color="amber" />
                <MetricCard label="Avg Answer" value="2m 10s" color="rose" />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Detailed Evaluation */}
              <div className="lg:col-span-8 space-y-8">
                <h3 className="text-2xl font-heading font-extrabold text-white flex items-center gap-3"><Activity size={28} className="text-indigo-500" /> Question Breakdown</h3>
                <div className="space-y-6">
                  {reportData.evaluations.map((item, i) => (
                    <div key={i} className="bg-slate-900/50 rounded-[32px] p-8 border border-white/5 space-y-6 hover:bg-slate-900 transition-all group">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Question {i+1}</p>
                          <h4 className="text-xl font-bold text-white leading-snug">{item.q}</h4>
                        </div>
                        <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center font-bold text-indigo-500 shadow-lg border border-white/5">{item.score}/10</div>
                      </div>
                      <div className="space-y-4">
                        <div className="p-5 bg-slate-950 rounded-2xl border border-white/5 italic text-slate-500 text-sm leading-relaxed">
                          "{item.answer}"
                        </div>
                        <div className="p-6 bg-indigo-600/5 rounded-2xl border border-indigo-600/10 flex gap-4">
                          <BrainCircuit size={20} className="text-indigo-500 shrink-0 mt-1" />
                          <p className="text-sm text-indigo-100/70 leading-relaxed"><span className="font-bold text-indigo-400">AI Feedback:</span> {item.feedback}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Side Insights */}
              <div className="lg:col-span-4 space-y-8">
                <div className="bg-slate-900 rounded-[40px] p-8 border border-white/5 space-y-8">
                  <h3 className="text-xl font-bold">Linguistic Analysis</h3>
                  <div className="space-y-6">
                    <div className="p-6 bg-slate-800/50 rounded-3xl border border-white/5 text-center space-y-2">
                      <p className="text-sm font-bold text-slate-400">Filler Words Used</p>
                      <div className="flex items-center justify-center gap-6">
                        <div className="flex flex-col">
                          <span className="text-3xl font-heading font-extrabold text-rose-500">12</span>
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">"Umm"</span>
                        </div>
                        <div className="w-px h-10 bg-white/10" />
                        <div className="flex flex-col">
                          <span className="text-3xl font-heading font-extrabold text-amber-500">8</span>
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">"Like"</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
                        <span>Pace (Words/min)</span>
                        <span>142 (Optimal)</span>
                      </div>
                      <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 w-[85%] rounded-full shadow-[0_0_10px_rgba(16,185,129,0.4)]" />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
                        <span>Grammar Accuracy</span>
                        <span>92%</span>
                      </div>
                      <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500 w-[92%] rounded-full shadow-[0_0_10px_rgba(99,102,241,0.4)]" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-[40px] p-8 text-white space-y-6 shadow-2xl shadow-indigo-500/20">
                  <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                    <Zap size={24} />
                  </div>
                  <h4 className="text-xl font-bold">Ready for the real thing?</h4>
                  <p className="text-indigo-100 text-sm leading-relaxed">Your confidence score is in the top 10% for your domain. We recommend applying for senior positions!</p>
                  <button onClick={() => navigate('/student/jobs')} className="w-full py-4 bg-white text-indigo-600 rounded-2xl font-bold hover:bg-indigo-50 transition-all">View Recommended Jobs</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const MetricCard = ({ label, value, color }) => {
  const colors = {
    indigo: "text-indigo-500 bg-indigo-500/10 border-indigo-500/20",
    emerald: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    amber: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    rose: "text-rose-500 bg-rose-500/10 border-rose-500/20"
  };
  return (
    <div className={`p-6 rounded-3xl border flex flex-col items-center justify-center text-center space-y-1 min-w-[140px] ${colors[color]}`}>
      <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">{label}</p>
      <p className="text-2xl font-heading font-extrabold">{value}</p>
    </div>
  );
};

export default MockInterview;
