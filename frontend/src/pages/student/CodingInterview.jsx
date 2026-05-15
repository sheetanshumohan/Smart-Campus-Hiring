import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Terminal, 
  Play, 
  Send, 
  MessageSquare, 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  User, 
  ChevronRight, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Info, 
  X,
  Settings,
  Monitor,
  Hash,
  Paperclip,
  Smile
} from 'lucide-react';
import toast from 'react-hot-toast';

const CodingInterview = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Output');
  const [isOutputOpen, setIsOutputOpen] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [messages, setMessages] = useState([
    { sender: 'System', text: 'Recruiter (John Doe) has joined the room.', type: 'system' },
    { sender: 'John Doe', text: 'Hello Sheetanshu! Ready for the technical round?', type: 'user' }
  ]);

  const [code, setCode] = useState('function findMedianSortedArrays(nums1, nums2) {\n  // Start coding here...\n}');

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedTime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    setMessages([...messages, { sender: 'You', text: chatMessage, type: 'user' }]);
    setChatMessage('');
  };

  const runCode = () => {
    setIsOutputOpen(true);
    toast.success('Executing code...');
  };

  return (
    <div className="fixed inset-0 bg-slate-900 text-white z-[2000] flex flex-col font-body overflow-hidden">
      
      {/* TOP BAR */}
      <header className="h-16 bg-slate-950 border-b border-white/10 flex items-center justify-between px-6 shrink-0 relative z-50">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-lg border border-white/10 text-slate-400">
            <Hash size={14} />
            <span className="text-xs font-bold font-mono tracking-wider uppercase">{roomId || 'ROOM-8241'}</span>
          </div>
          <div className="h-4 w-px bg-white/10" />
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-sm">G</div>
            <p className="text-sm font-bold">Interview with <span className="text-indigo-400">John Doe</span> • Google</p>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3 px-4 py-1.5 bg-white/5 rounded-full border border-white/10">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
            <span className="text-xs font-bold font-mono">{formatTime(elapsedTime)}</span>
          </div>
          <button 
            onClick={() => navigate('/student/dashboard')}
            className="px-6 py-2 bg-rose-600/10 text-rose-500 border border-rose-500/20 rounded-xl font-bold text-xs hover:bg-rose-500 hover:text-white transition-all"
          >
            End Session
          </button>
        </div>
      </header>

      {/* THREE PANEL LAYOUT */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        
        {/* LEFT PANEL: PROBLEM STATEMENT (25%) */}
        <aside className="w-[25%] bg-slate-950 border-r border-white/5 flex flex-col overflow-hidden">
          <div className="p-6 overflow-y-auto custom-scrollbar flex-1 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-heading font-extrabold text-white">Median of Two Sorted Arrays</h2>
                <span className="px-3 py-1 bg-rose-500/10 text-rose-500 text-[10px] font-bold rounded-full border border-rose-500/20 uppercase">Hard</span>
              </div>
              <div className="prose prose-invert prose-sm">
                <p className="text-slate-400 leading-relaxed">Given two sorted arrays <code className="text-indigo-400">nums1</code> and <code className="text-indigo-400">nums2</code> of size <code className="text-indigo-400">m</code> and <code className="text-indigo-400">n</code> respectively, return the median of the two sorted arrays.</p>
                <p className="text-slate-400 leading-relaxed">The overall run time complexity should be <code className="text-indigo-400">O(log (m+n))</code>.</p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Example 1</h3>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 font-mono text-xs space-y-2">
                <p><span className="text-slate-500">Input:</span> nums1 = [1,3], nums2 = [2]</p>
                <p><span className="text-slate-500">Output:</span> 2.00000</p>
                <p><span className="text-slate-500">Explanation:</span> merged array = [1,2,3] and median is 2.</p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Constraints</h3>
              <ul className="text-xs text-slate-400 list-disc pl-4 space-y-2">
                <li>nums1.length == m</li>
                <li>nums2.length == n</li>
                <li>0 &lt;= m, n &lt;= 1000</li>
                <li>-10^6 &lt;= nums1[i], nums2[i] &lt;= 10^6</li>
              </ul>
            </div>
          </div>

          <div className="p-6 bg-white/5 border-t border-white/5">
            <button className="w-full py-4 bg-white/5 text-white rounded-xl font-bold text-xs hover:bg-white/10 transition-all flex items-center justify-center gap-2 border border-white/10">
              <MessageSquare size={16} /> Ask Clarification
            </button>
          </div>
        </aside>

        {/* MIDDLE PANEL: CODE EDITOR (50%) */}
        <main className="flex-1 flex flex-col bg-slate-900 border-r border-white/5 overflow-hidden">
          <div className="h-12 bg-slate-950 flex items-center justify-between px-6 shrink-0 border-b border-white/5">
            <div className="flex items-center gap-4">
              <select className="bg-slate-800 text-white text-[10px] font-bold rounded-lg px-3 py-1.5 border border-white/10 outline-none">
                <option>JavaScript</option>
                <option>Python 3</option>
                <option>C++</option>
                <option>Java</option>
              </select>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Collaborative Mode Active</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                <div className="w-6 h-6 bg-indigo-600 rounded-full border-2 border-slate-950 flex items-center justify-center text-[8px] font-bold">SM</div>
                <div className="w-6 h-6 bg-emerald-600 rounded-full border-2 border-slate-950 flex items-center justify-center text-[8px] font-bold">JD</div>
              </div>
              <button className="p-2 text-slate-500 hover:text-white transition-all"><Settings size={16} /></button>
            </div>
          </div>

          <div className="flex-1 relative overflow-hidden bg-slate-900">
            {/* SIMULATED MONACO EDITOR */}
            <div className="absolute inset-0 p-8 font-mono text-sm leading-relaxed overflow-y-auto custom-scrollbar">
              <div className="flex gap-6">
                <div className="text-slate-700 text-right select-none w-6">
                  {Array.from({length: 20}).map((_, i) => <div key={i}>{i+1}</div>)}
                </div>
                <div className="flex-1 space-y-0.5 relative">
                  <pre className="text-emerald-400">{code}</pre>
                  {/* Simulated other user cursor */}
                  <div className="absolute top-[1.4em] left-[4ch] w-0.5 h-5 bg-emerald-500 animate-pulse">
                    <div className="absolute -top-4 left-0 bg-emerald-500 text-white text-[8px] px-1.5 py-0.5 rounded-sm whitespace-nowrap font-bold">John Doe</div>
                  </div>
                </div>
              </div>
            </div>

            {/* OUTPUT PANEL (Collapsible) */}
            {isOutputOpen && (
              <div className="absolute bottom-0 left-0 right-0 h-64 bg-slate-950 border-t border-white/10 flex flex-col z-10 animate-in slide-in-from-bottom duration-300">
                <div className="h-10 bg-slate-900 border-b border-white/5 flex items-center justify-between px-6 shrink-0">
                  <div className="flex gap-6 h-full">
                    <button className="text-[10px] font-bold text-white border-b-2 border-indigo-500 h-full uppercase tracking-widest">Console Output</button>
                    <button className="text-[10px] font-bold text-slate-500 h-full uppercase tracking-widest">Test Results</button>
                  </div>
                  <button onClick={() => setIsOutputOpen(false)} className="text-slate-500 hover:text-white transition-all"><ChevronDown size={18} /></button>
                </div>
                <div className="flex-1 p-6 overflow-y-auto custom-scrollbar font-mono text-xs space-y-2">
                  <p className="text-emerald-500 font-bold">✅ Code compiled successfully.</p>
                  <p className="text-slate-400">Running 3 test cases...</p>
                  <p className="text-slate-300">Test Case 1: <span className="text-emerald-500">Passed</span> (0.2ms)</p>
                  <p className="text-slate-300">Test Case 2: <span className="text-emerald-500">Passed</span> (0.1ms)</p>
                  <p className="text-slate-300">Test Case 3: <span className="text-emerald-500">Passed</span> (0.4ms)</p>
                  <p className="text-white mt-4 font-bold">Result: All tests passed.</p>
                </div>
              </div>
            )}
          </div>

          <div className="h-16 bg-slate-950 border-t border-white/5 flex items-center justify-between px-8 shrink-0 relative z-20">
            <div className="flex gap-4">
              <button 
                onClick={runCode}
                className="px-6 py-2 bg-slate-800 text-white text-xs font-bold rounded-xl hover:bg-slate-700 transition-all flex items-center gap-2 border border-white/10"
              >
                <Play size={14} /> Run Code
              </button>
            </div>
            <button className="px-10 py-2 bg-indigo-600 text-white text-xs font-bold rounded-xl hover:bg-indigo-500 shadow-xl shadow-indigo-950/20 transition-all flex items-center gap-2">
              <Send size={14} /> Submit Solution
            </button>
          </div>
        </main>

        {/* RIGHT PANEL: VIDEO + CHAT (25%) */}
        <aside className="w-[25%] bg-slate-950 border-l border-white/5 flex flex-col overflow-hidden">
          {/* VIDEO FEED */}
          <div className="h-[40%] bg-slate-900 relative overflow-hidden flex flex-col shrink-0">
            <div className="flex-1 flex items-center justify-center">
              <div className="w-24 h-24 bg-indigo-600 rounded-full flex items-center justify-center text-3xl font-bold shadow-2xl">JD</div>
            </div>
            <div className="absolute top-4 left-4 flex items-center gap-2 px-2 py-1 bg-black/40 backdrop-blur-md rounded-lg text-[8px] font-bold text-white uppercase border border-white/10">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> John Doe (Recruiter)
            </div>

            {/* YOUR PIP VIDEO */}
            <div className="absolute bottom-4 right-4 w-28 aspect-video bg-slate-800 rounded-xl overflow-hidden border-2 border-white/20 shadow-2xl">
              <div className="absolute inset-0 flex items-center justify-center bg-slate-900/50">
                <User size={16} className="text-white/10" />
              </div>
              <div className="absolute bottom-1 left-1 px-1 py-0.5 bg-black/40 backdrop-blur-md rounded text-[6px] font-bold text-white uppercase">You</div>
            </div>

            {/* MEDIA CONTROLS */}
            <div className="absolute bottom-4 left-4 flex gap-2">
              <button onClick={() => setIsMuted(!isMuted)} className={`p-2 rounded-lg transition-all ${isMuted ? 'bg-rose-500 text-white' : 'bg-black/40 text-white hover:bg-black/60'}`}>
                {isMuted ? <MicOff size={14} /> : <Mic size={14} />}
              </button>
              <button onClick={() => setIsCameraOff(!isCameraOff)} className={`p-2 rounded-lg transition-all ${isCameraOff ? 'bg-rose-500 text-white' : 'bg-black/40 text-white hover:bg-black/60'}`}>
                {isCameraOff ? <VideoOff size={14} /> : <Video size={14} />}
              </button>
            </div>
          </div>

          {/* CHAT PANEL */}
          <div className="flex-1 flex flex-col min-h-0 bg-slate-950">
            <div className="p-4 bg-white/5 border-b border-white/5 flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Interview Chat</span>
              <button className="text-slate-500 hover:text-white transition-all"><MoreHorizontal size={16} /></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
              {messages.map((msg, i) => (
                <div key={i} className={`space-y-1 ${msg.type === 'system' ? 'text-center py-2' : ''}`}>
                  {msg.type === 'system' ? (
                    <span className="text-[10px] font-bold text-slate-600 bg-white/5 px-3 py-1 rounded-full uppercase tracking-tighter">{msg.text}</span>
                  ) : (
                    <>
                      <div className="flex items-center justify-between">
                        <span className={`text-[10px] font-bold uppercase tracking-tighter ${msg.sender === 'You' ? 'text-indigo-400' : 'text-emerald-400'}`}>{msg.sender}</span>
                        <span className="text-[8px] font-bold text-slate-600 uppercase tracking-tighter">10:42 AM</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed bg-white/5 p-3 rounded-2xl rounded-tl-none">{msg.text}</p>
                    </>
                  )}
                </div>
              ))}
            </div>

            <form onSubmit={handleSendMessage} className="p-4 bg-white/5 border-t border-white/5 space-y-4">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Type a message..." 
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  className="w-full bg-slate-900 border border-white/10 rounded-2xl pl-4 pr-12 py-3 text-xs font-medium outline-none focus:border-indigo-600 transition-all"
                />
                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-indigo-500 hover:text-indigo-400">
                  <ChevronRight size={20} />
                </button>
              </div>
              <div className="flex items-center justify-between px-2">
                <div className="flex gap-3 text-slate-500">
                  <button type="button" className="hover:text-white transition-all"><Paperclip size={14} /></button>
                  <button type="button" className="hover:text-white transition-all"><Smile size={14} /></button>
                </div>
                <span className="text-[8px] font-bold text-slate-600 uppercase tracking-widest">Shift + Enter for new line</span>
              </div>
            </form>
          </div>
        </aside>
      </div>
    </div>
  );
};

const MoreHorizontal = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="1" />
    <circle cx="19" cy="12" r="1" />
    <circle cx="5" cy="12" r="1" />
  </svg>
);

export default CodingInterview;
