import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Clock, 
  ChevronLeft, 
  ChevronRight, 
  Flag, 
  CheckCircle2, 
  AlertTriangle, 
  Camera, 
  Maximize2,
  Minimize2,
  RotateCcw,
  Play,
  Send,
  X,
  User,
  Settings
} from 'lucide-react';
import toast from 'react-hot-toast';

const TestPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('MCQ');
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(3600); // 60 minutes
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [responses, setResponses] = useState({}); // { qId: answer }
  const [visited, setVisited] = useState(new Set([0]));
  const [marked, setMarked] = useState(new Set());
  const [tabSwitches, setTabSwitches] = useState(0);

  const questions = [
    { id: 1, type: 'MCQ', text: 'What is the time complexity of searching an element in a balanced Binary Search Tree (BST)?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], correct: 'O(log n)' },
    { id: 2, type: 'MCQ', text: 'Which of the following hooks is used to handle side effects in React?', options: ['useState', 'useMemo', 'useEffect', 'useCallback'], correct: 'useEffect' },
    { id: 3, type: 'MCQ', text: 'In Node.js, which module is used to handle file paths?', options: ['fs', 'http', 'path', 'url'], correct: 'path' },
    { id: 4, type: 'Coding', title: 'Two Sum', difficulty: 'Easy', description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.', input: '[2,7,11,15], target = 9', output: '[0,1]', constraints: '2 <= nums.length <= 10^4', starterCode: 'function twoSum(nums, target) {\n  // Write your code here\n}' },
  ];

  // Timer logic
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Tab switch detection
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setTabSwitches(prev => {
          const newVal = prev + 1;
          toast.error(`⚠️ Tab switch detected! (${newVal}/3 Warnings)`, { 
            duration: 5000,
            style: { background: '#EF4444', color: '#fff', fontWeight: 'bold' }
          });
          if (newVal >= 3) {
            toast.error('Test auto-submitted due to multiple violations.');
            handleSubmit();
          }
          return newVal;
        });
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleAnswer = (qId, ans) => {
    setResponses(prev => ({ ...prev, [qId]: ans }));
  };

  const toggleMark = (idx) => {
    setMarked(prev => {
      const newMarked = new Set(prev);
      if (newMarked.has(idx)) newMarked.delete(idx);
      else newMarked.add(idx);
      return newMarked;
    });
  };

  const navigateTo = (idx) => {
    setCurrentQuestionIdx(idx);
    setVisited(prev => new Set(prev).add(idx));
    setActiveSection(questions[idx].type);
  };

  const handleSubmit = () => {
    setShowSubmitModal(false);
    toast.success('Test submitted successfully!');
    navigate('/student/dashboard');
  };

  const getQuestionStatus = (idx) => {
    if (marked.has(idx)) return 'bg-purple-500 text-white border-purple-500';
    if (responses[questions[idx].id]) return 'bg-emerald-500 text-white border-emerald-500';
    if (visited.has(idx)) return 'bg-amber-400 text-white border-amber-400';
    return 'bg-white text-slate-400 border-slate-200';
  };

  return (
    <div className="fixed inset-0 bg-slate-50 flex flex-col z-[1000] overflow-hidden font-body select-none">
      
      {/* TOP BAR */}
      <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 shadow-sm relative z-50">
        <div className="flex items-center gap-6">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-slate-200">G</div>
          <div>
            <h1 className="text-lg font-heading font-extrabold text-primary">Software Engineering Test</h1>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Google • SWE - Backend</p>
          </div>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
          {['MCQ', 'Coding', 'Subjective'].map(section => (
            <button 
              key={section}
              onClick={() => setActiveSection(section)}
              className={`px-6 py-2 text-xs font-bold rounded-lg transition-all ${activeSection === section ? 'bg-white text-accent shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
            >
              {section} {section === 'MCQ' ? '(3)' : section === 'Coding' ? '(1)' : '(0)'}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-8">
          <div className={`flex items-center gap-3 px-6 py-2.5 rounded-2xl border-2 transition-colors ${timeLeft < 300 ? 'bg-rose-50 border-rose-200 text-rose-500' : 'bg-slate-50 border-slate-100 text-primary'}`}>
            <Clock size={20} className={timeLeft < 300 ? 'animate-pulse' : ''} />
            <span className="text-xl font-heading font-extrabold tabular-nums">{formatTime(timeLeft)}</span>
          </div>
          <button 
            onClick={() => setShowSubmitModal(true)}
            className="px-8 py-3 bg-primary text-white rounded-xl font-bold hover:bg-slate-800 shadow-xl shadow-slate-200 transition-all"
          >
            Submit Test
          </button>
        </div>
      </header>

      {/* MAIN LAYOUT */}
      <div className="flex-1 flex min-h-0">
        
        {/* LEFT PANEL: NAVIGATOR */}
        <aside className="w-80 bg-white border-r border-slate-200 flex flex-col shrink-0">
          <div className="p-6 flex-1 overflow-y-auto">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Question Navigator</h3>
            <div className="grid grid-cols-5 gap-3">
              {questions.map((_, i) => (
                <button 
                  key={i}
                  onClick={() => navigateTo(i)}
                  className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center font-bold text-sm transition-all hover:scale-105 ${getQuestionStatus(i)} ${currentQuestionIdx === i ? 'ring-4 ring-accent/10 scale-110' : ''}`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <div className="mt-12 space-y-4">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Legend</h4>
              <div className="grid grid-cols-2 gap-4">
                <LegendItem color="bg-white border-slate-200" label="Not Visited" />
                <LegendItem color="bg-amber-400" label="Visited" />
                <LegendItem color="bg-emerald-500" label="Answered" />
                <LegendItem color="bg-purple-500" label="Marked" />
              </div>
            </div>
          </div>

          {/* Proctors / Anti-cheat */}
          <div className="p-6 bg-slate-50 border-t border-slate-200 space-y-4">
            <div className="relative group">
              <div className="w-full h-40 bg-slate-800 rounded-2xl overflow-hidden shadow-2xl relative">
                {/* Simulated Camera Feed */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <User size={48} className="text-white opacity-20" />
                </div>
                <div className="absolute bottom-3 left-3 flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-[10px] font-bold text-white uppercase tracking-widest">Live Proctoring</span>
                </div>
              </div>
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white shadow-sm" title="Face Detected" />
            </div>
            
            <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-slate-200 shadow-sm">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Full Screen</span>
              <button className="text-accent hover:scale-110 transition-transform"><Maximize2 size={16} /></button>
            </div>
          </div>
        </aside>

        {/* RIGHT PANEL: QUESTION AREA */}
        <main className="flex-1 flex flex-col bg-slate-50 overflow-hidden">
          
          <div className="p-8 flex-1 overflow-y-auto custom-scrollbar">
            {questions[currentQuestionIdx].type === 'MCQ' ? (
              <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
                <div className="flex items-center justify-between">
                  <span className="px-4 py-1.5 bg-accent/10 text-accent text-xs font-bold rounded-lg border border-accent/20">Question {currentQuestionIdx + 1}</span>
                  <div className="flex gap-4">
                    <button onClick={() => toggleMark(currentQuestionIdx)} className={`flex items-center gap-2 text-xs font-bold transition-colors ${marked.has(currentQuestionIdx) ? 'text-purple-600' : 'text-slate-400 hover:text-slate-600'}`}>
                      <Flag size={16} fill={marked.has(currentQuestionIdx) ? 'currentColor' : 'none'} /> {marked.has(currentQuestionIdx) ? 'Unmark' : 'Mark for Review'}
                    </button>
                    <button onClick={() => handleAnswer(questions[currentQuestionIdx].id, null)} className="text-xs font-bold text-slate-400 hover:text-rose-500 transition-colors">Clear Response</button>
                  </div>
                </div>

                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-primary leading-relaxed">{questions[currentQuestionIdx].text}</h2>
                  
                  <div className="grid grid-cols-1 gap-4">
                    {questions[currentQuestionIdx].options.map((option, i) => (
                      <button 
                        key={i}
                        onClick={() => handleAnswer(questions[currentQuestionIdx].id, option)}
                        className={`p-6 rounded-[24px] border-2 text-left transition-all flex items-center gap-4 group ${responses[questions[currentQuestionIdx].id] === option ? 'bg-white border-accent shadow-xl shadow-indigo-100 ring-4 ring-accent/5' : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'}`}
                      >
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm transition-colors ${responses[questions[currentQuestionIdx].id] === option ? 'bg-accent text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200'}`}>
                          {String.fromCharCode(65 + i)}
                        </div>
                        <span className={`text-lg font-medium ${responses[questions[currentQuestionIdx].id] === option ? 'text-primary' : 'text-slate-600'}`}>{option}</span>
                        {responses[questions[currentQuestionIdx].id] === option && (
                          <div className="ml-auto w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-emerald-100">
                            <CheckCircle2 size={14} />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* CODING INTERFACE */
              <div className="h-full flex flex-col lg:flex-row gap-6 animate-in fade-in duration-500">
                {/* Problem Statement */}
                <div className="lg:w-[40%] space-y-6 bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm overflow-y-auto custom-scrollbar">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-heading font-extrabold text-primary">{questions[currentQuestionIdx].title}</h2>
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-full border border-emerald-100 uppercase">Easy</span>
                  </div>
                  <div className="space-y-4">
                    <p className="text-slate-600 leading-relaxed text-sm">{questions[currentQuestionIdx].description}</p>
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Example</p>
                      <div className="p-4 bg-slate-50 rounded-xl font-mono text-xs border border-slate-100">
                        <p><span className="text-slate-400">Input:</span> {questions[currentQuestionIdx].input}</p>
                        <p><span className="text-slate-400">Output:</span> {questions[currentQuestionIdx].output}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Constraints</p>
                      <p className="text-xs font-medium text-slate-500 italic">{questions[currentQuestionIdx].constraints}</p>
                    </div>
                  </div>
                </div>

                {/* Code Editor Placeholder */}
                <div className="lg:w-[60%] flex flex-col bg-slate-900 rounded-[32px] overflow-hidden shadow-2xl">
                  <div className="h-14 bg-slate-800 flex items-center justify-between px-6 border-b border-slate-700">
                    <div className="flex items-center gap-4">
                      <select className="bg-slate-700 text-white text-[10px] font-bold rounded-lg px-3 py-1.5 border border-slate-600 outline-none">
                        <option>JavaScript</option>
                        <option>Python 3</option>
                        <option>C++</option>
                        <option>Java</option>
                      </select>
                      <button className="text-slate-400 hover:text-white transition-colors"><RotateCcw size={16} /></button>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-all"><Settings size={16} /></button>
                    </div>
                  </div>
                  
                  <div className="flex-1 p-6 font-mono text-sm">
                    <pre className="text-emerald-400">
                      {questions[currentQuestionIdx].starterCode}
                    </pre>
                  </div>

                  <div className="h-20 bg-slate-800 flex items-center justify-between px-8 border-t border-slate-700">
                    <div className="flex gap-4">
                      <button className="px-6 py-2 bg-slate-700 text-white text-xs font-bold rounded-xl hover:bg-slate-600 transition-all flex items-center gap-2">
                        <Play size={14} /> Run Code
                      </button>
                    </div>
                    <button className="px-8 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl hover:bg-emerald-500 shadow-lg shadow-emerald-900/20 transition-all flex items-center gap-2">
                      <Send size={14} /> Submit Solution
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* QUESTION FOOTER NAV */}
          <footer className="h-20 bg-white border-t border-slate-200 flex items-center justify-between px-12 shrink-0">
            <button 
              disabled={currentQuestionIdx === 0}
              onClick={() => navigateTo(currentQuestionIdx - 1)}
              className="px-6 py-3 border border-slate-200 text-slate-600 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-50 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={20} /> Previous
            </button>
            <div className="flex gap-1.5">
              {questions.map((_, i) => (
                <div key={i} className={`w-2 h-2 rounded-full transition-all duration-300 ${currentQuestionIdx === i ? 'bg-accent w-6' : 'bg-slate-200'}`} />
              ))}
            </div>
            <button 
              disabled={currentQuestionIdx === questions.length - 1}
              onClick={() => navigateTo(currentQuestionIdx + 1)}
              className="px-8 py-3 bg-primary text-white rounded-xl font-bold flex items-center gap-2 hover:bg-slate-800 shadow-xl shadow-slate-200 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Next Question <ChevronRight size={20} />
            </button>
          </footer>
        </main>
      </div>

      {/* SUBMIT MODAL */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setShowSubmitModal(false)} />
          <div className="relative w-full max-w-md bg-white rounded-[32px] shadow-2xl p-10 text-center animate-in zoom-in duration-300">
            <div className="w-20 h-20 bg-amber-50 rounded-3xl flex items-center justify-center text-amber-500 mx-auto mb-6 border border-amber-100">
              <AlertTriangle size={40} />
            </div>
            <h2 className="text-2xl font-heading font-extrabold text-primary mb-2">Finish Test?</h2>
            <p className="text-sm text-slate-500 mb-8">You have answered <span className="font-bold text-accent">{Object.keys(responses).length}</span> out of <span className="font-bold">{questions.length}</span> questions. You cannot change your answers after submission.</p>
            
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setShowSubmitModal(false)}
                className="py-4 border border-slate-200 text-slate-500 font-bold rounded-2xl hover:bg-slate-50 transition-all"
              >
                Go Back
              </button>
              <button 
                onClick={handleSubmit}
                className="py-4 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all"
              >
                Yes, Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const LegendItem = ({ color, label }) => (
  <div className="flex items-center gap-3">
    <div className={`w-4 h-4 rounded-md border ${color}`} />
    <span className="text-[10px] font-bold text-slate-500 uppercase">{label}</span>
  </div>
);

export default TestPage;
