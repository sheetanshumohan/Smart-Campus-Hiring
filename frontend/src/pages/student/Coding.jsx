import React, { useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import TopBar from '../../components/dashboard/TopBar';
import { 
  Code2, 
  Search, 
  Filter, 
  ChevronRight, 
  Terminal, 
  CheckCircle2, 
  Clock, 
  Trophy, 
  Zap, 
  BookOpen, 
  Play, 
  RotateCcw, 
  Save, 
  Settings, 
  ChevronDown,
  Layout,
  Columns,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const MockCodingProblems = [
  { id: 1, title: 'Reverse a Linked List', difficulty: 'Easy', category: 'Data Structures', solved: true, accuracy: 94, tags: ['Linked List', 'Recursion'] },
  { id: 2, title: 'Median of Two Sorted Arrays', difficulty: 'Hard', category: 'Algorithms', solved: false, accuracy: 42, tags: ['Binary Search', 'Divide & Conquer'] },
  { id: 3, title: 'Validate Binary Search Tree', difficulty: 'Medium', category: 'Trees', solved: true, accuracy: 88, tags: ['BST', 'DFS'] },
  { id: 4, title: 'Longest Palindromic Substring', difficulty: 'Medium', category: 'Strings', solved: false, accuracy: 65, tags: ['Dynamic Programming', 'Strings'] },
  { id: 5, title: 'Merge K Sorted Lists', difficulty: 'Hard', category: 'Heaps', solved: false, accuracy: 51, tags: ['Heap', 'Merge Sort'] },
];

const CodingPractice = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All Problems');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProblem, setSelectedProblem] = useState(null);

  const handleStartSolving = (problem) => {
    setSelectedProblem(problem);
    toast.success(`Launching environment for: ${problem.title}`);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-body">
      <Sidebar />
      
      <main className="flex-1 ml-64 min-h-screen flex flex-col">
        <TopBar userName="Sheetanshu" />
        
        <div className="p-8 space-y-10 animate-in fade-in duration-700">
          
          {/* HEADER SECTION */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <h1 className="text-4xl font-heading font-extrabold text-primary">Coding Practice</h1>
              <p className="text-slate-500">Sharpen your skills with company-specific coding challenges.</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-emerald-50 px-6 py-3 rounded-2xl border border-emerald-100 flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
                  <Trophy size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Global Rank</p>
                  <p className="text-xl font-heading font-extrabold text-emerald-700">#1,248</p>
                </div>
              </div>
              <div className="bg-amber-50 px-6 py-3 rounded-2xl border border-amber-100 flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-amber-200">
                  <Zap size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-amber-600 uppercase tracking-widest">Streak</p>
                  <p className="text-xl font-heading font-extrabold text-amber-700">12 Days</p>
                </div>
              </div>
            </div>
          </div>

          {/* SEARCH & FILTERS */}
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1 relative group">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-accent transition-colors" size={20} />
              <input 
                type="text" 
                placeholder="Search problems, topics, or companies..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-14 pr-6 py-4 bg-white border border-slate-200 rounded-2xl text-sm font-medium outline-none focus:ring-4 focus:ring-accent/5 focus:border-accent transition-all shadow-sm"
              />
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-6 py-4 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
                <Filter size={18} /> Difficulty <ChevronDown size={16} />
              </button>
              <button className="flex items-center gap-2 px-6 py-4 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
                <BookOpen size={18} /> Topic <ChevronDown size={16} />
              </button>
            </div>
          </div>

          {/* TWO COLUMN CONTENT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* LEFT: PROBLEM LIST */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex gap-4">
                  {['All Problems', 'Solved', 'Unsolved', 'Recommended'].map(tab => (
                    <button 
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`text-sm font-bold transition-all relative py-2 ${activeTab === tab ? 'text-accent' : 'text-slate-400 hover:text-slate-600'}`}
                    >
                      {tab}
                      {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-1 bg-accent rounded-full animate-in slide-in-from-left duration-300" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50/50 border-b border-slate-100">
                      <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                      <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Problem Title</th>
                      <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Difficulty</th>
                      <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Accuracy</th>
                      <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {MockCodingProblems.map((problem) => (
                      <tr key={problem.id} className="group hover:bg-slate-50/50 transition-colors">
                        <td className="px-8 py-6">
                          {problem.solved ? (
                            <div className="w-6 h-6 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center">
                              <CheckCircle2 size={16} />
                            </div>
                          ) : (
                            <div className="w-6 h-6 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center border border-slate-100">
                              <div className="w-2 h-2 bg-slate-300 rounded-full" />
                            </div>
                          )}
                        </td>
                        <td className="px-8 py-6">
                          <div className="space-y-1">
                            <p className="font-bold text-primary group-hover:text-accent transition-colors">{problem.title}</p>
                            <div className="flex gap-2">
                              {problem.tags.map(tag => (
                                <span key={tag} className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter bg-slate-100 px-1.5 py-0.5 rounded">{tag}</span>
                              ))}
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${problem.difficulty === 'Easy' ? 'bg-emerald-50 text-emerald-600' : problem.difficulty === 'Medium' ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'}`}>
                            {problem.difficulty}
                          </span>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-3">
                            <div className="flex-1 h-1.5 w-16 bg-slate-100 rounded-full overflow-hidden">
                              <div className={`h-full rounded-full ${problem.accuracy > 80 ? 'bg-emerald-500' : problem.accuracy > 50 ? 'bg-amber-500' : 'bg-rose-500'}`} style={{ width: `${problem.accuracy}%` }} />
                            </div>
                            <span className="text-xs font-bold text-slate-500">{problem.accuracy}%</span>
                          </div>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <button 
                            onClick={() => handleStartSolving(problem)}
                            className="p-2.5 bg-slate-50 text-slate-400 rounded-xl hover:bg-accent hover:text-white transition-all shadow-sm group-hover:shadow-lg group-hover:scale-110"
                          >
                            <ChevronRight size={20} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* RIGHT: STATS & AI RECOMMENDATIONS */}
            <div className="lg:col-span-4 space-y-8">
              
              {/* STATS CARD */}
              <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm space-y-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <h3 className="text-xl font-heading font-extrabold text-primary">Your Activity</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <p className="text-3xl font-heading font-extrabold text-primary">142</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Solved</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-3xl font-heading font-extrabold text-accent">84%</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Avg Accuracy</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between text-xs font-bold text-slate-500">
                    <span>Monthly Goal</span>
                    <span>18 / 30 Solved</span>
                  </div>
                  <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden p-0.5">
                    <div className="h-full bg-gradient-to-r from-accent to-indigo-400 w-[60%] rounded-full shadow-[0_0_10px_rgba(99,102,241,0.3)]" />
                  </div>
                </div>
              </div>

              {/* AI RECOMMENDATION */}
              <div className="bg-slate-900 rounded-[40px] p-8 text-white space-y-8 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4">
                  <Sparkles size={24} className="text-indigo-400 animate-pulse" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold">AI Skill Booster</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">Based on your recent failures in **Dynamic Programming**, we recommend mastering these first:</p>
                </div>
                <div className="space-y-3">
                  {[
                    { title: 'Climbing Stairs', difficulty: 'Easy' },
                    { title: 'Coin Change', difficulty: 'Medium' },
                    { title: 'Longest Common Subsequence', difficulty: 'Medium' }
                  ].map((rec, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all cursor-pointer">
                      <div className="space-y-0.5">
                        <p className="text-sm font-bold">{rec.title}</p>
                        <p className={`text-[9px] font-bold uppercase ${rec.difficulty === 'Easy' ? 'text-emerald-400' : 'text-amber-400'}`}>{rec.difficulty}</p>
                      </div>
                      <Play size={16} className="text-indigo-400" />
                    </div>
                  ))}
                </div>
                <button className="w-full py-4 bg-indigo-600 rounded-2xl font-bold text-sm hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-950/20">
                  Generate Custom Plan
                </button>
              </div>

              {/* UPCOMING CONTESTS */}
              <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm space-y-6">
                <h3 className="text-xl font-heading font-extrabold text-primary">Upcoming Contests</h3>
                <div className="space-y-4">
                  <div className="flex gap-4 items-center group cursor-pointer">
                    <div className="w-12 h-12 rounded-xl bg-rose-50 flex flex-col items-center justify-center text-rose-500 shrink-0">
                      <span className="text-xs font-bold leading-none">15</span>
                      <span className="text-[8px] font-bold uppercase">May</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-primary group-hover:text-accent transition-colors">Weekly Contest 344</p>
                      <p className="text-xs text-slate-400">10:30 AM • 90 Mins</p>
                    </div>
                    <ChevronRight size={16} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <div className="flex gap-4 items-center group cursor-pointer">
                    <div className="w-12 h-12 rounded-xl bg-indigo-50 flex flex-col items-center justify-center text-indigo-500 shrink-0">
                      <span className="text-xs font-bold leading-none">22</span>
                      <span className="text-[8px] font-bold uppercase">May</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-primary group-hover:text-accent transition-colors">Google Kickstart</p>
                      <p className="text-xs text-slate-400">02:00 PM • 3 Hours</p>
                    </div>
                    <ChevronRight size={16} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CodingPractice;
