import React, { useState, useEffect } from 'react';
import AdminSidebar from '../../components/dashboard/AdminSidebar';
import TopBar from '../../components/dashboard/TopBar';
import { 
  ShieldAlert, 
  Users, 
  CheckCircle, 
  AlertTriangle, 
  XCircle, 
  RefreshCw, 
  Power, 
  Camera, 
  Eye, 
  ExternalLink,
  MessageSquare,
  Trash2,
  Clock,
  LayoutGrid,
  List,
  ChevronRight,
  Maximize2,
  X
} from 'lucide-react';
import toast from 'react-hot-toast';
import './ProctoringDashboard.css';

const MOCK_CANDIDATES = [
  { id: 'C001', name: 'Aarav Sharma', roll: '2022CS101', status: 'Active', violations: 0, time: '38:12', logs: [], faceDetected: true, avatar: 'AS' },
  { id: 'C002', name: 'Ishani Gupta', roll: '2022CS102', status: 'Flagged', violations: 3, time: '37:45', logs: ['Tab switch x2', 'Face not detected x1'], faceDetected: false, avatar: 'IG' },
  { id: 'C003', name: 'Rohan Mehta', roll: '2022CS103', status: 'Active', violations: 0, time: '38:05', logs: [], faceDetected: true, avatar: 'RM' },
  { id: 'C004', name: 'Sanya Malhotra', roll: '2022CS104', status: 'Active', violations: 1, time: '36:20', logs: ['Copy-paste attempt x1'], faceDetected: true, avatar: 'SM' },
  { id: 'C005', name: 'Vikram Singh', roll: '2022CS105', status: 'Flagged', violations: 5, time: '35:10', logs: ['Multiple faces x1', 'Tab switch x4'], faceDetected: true, avatar: 'VS' },
  { id: 'C006', name: 'Kavya Reddy', roll: '2022CS106', status: 'Active', violations: 0, time: '38:30', logs: [], faceDetected: true, avatar: 'KR' },
  { id: 'C007', name: 'Arjun Das', roll: '2022CS107', status: 'Offline', violations: 2, time: '--:--', logs: ['Browser unfocused x2'], faceDetected: false, avatar: 'AD' },
  { id: 'C008', name: 'Neha Kapoor', roll: '2022CS108', status: 'Active', violations: 0, time: '38:15', logs: [], faceDetected: true, avatar: 'NK' },
];

const ProctoringDashboard = () => {
  const [activeTab, setActiveTab] = useState('grid');
  const [isAutoRefresh, setIsAutoRefresh] = useState(true);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [candidates, setCandidates] = useState(MOCK_CANDIDATES);
  const [lastRefreshed, setLastRefreshed] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    let interval;
    if (isAutoRefresh) {
      interval = setInterval(() => {
        setLastRefreshed(new Date().toLocaleTimeString());
        // Simulate a random violation update
        if (Math.random() > 0.7) {
          const randomIndex = Math.floor(Math.random() * candidates.length);
          const newCandidates = [...candidates];
          if (newCandidates[randomIndex].status !== 'Offline') {
            newCandidates[randomIndex].violations += 1;
            newCandidates[randomIndex].status = 'Flagged';
            toast.error(`New violation detected: ${newCandidates[randomIndex].name}`, {
              icon: '🛡️',
              style: { background: '#1e293b', color: '#f8fafc', border: '1px solid #ef4444' }
            });
            setCandidates(newCandidates);
          }
        }
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isAutoRefresh, candidates]);

  const handleEndAll = () => {
    if (window.confirm('Are you sure you want to terminate the assessment for ALL active candidates? This action is irreversible.')) {
      toast.success('Assessment ended for all candidates');
    }
  };

  const terminateCandidate = (id) => {
    if (window.confirm('Terminate test for this candidate?')) {
      setCandidates(prev => prev.map(c => c.id === id ? { ...c, status: 'Offline', time: '--:--' } : c));
      toast.success('Candidate test terminated');
      setSelectedCandidate(null);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950">
      <AdminSidebar />
      
      <main className="flex-1 ml-64 flex flex-col h-full relative">
        <TopBar userName="Proctoring Unit" companyName="IIT Delhi" />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="proc-container">
            {/* Top Bar */}
            <div className="proc-topbar">
              <div className="proc-info">
                <h1>Full-Stack Engineering Mid-Term</h1>
                <p>Started: 10:00 AM | Time Remaining: <span className="text-rose-500 font-bold">38:00</span></p>
              </div>
              <div className="proc-actions">
                <div className="refresh-toggle">
                  <span>Auto-refresh (30s)</span>
                  <div 
                    className={`switch ${isAutoRefresh ? 'active' : ''}`}
                    onClick={() => setIsAutoRefresh(!isAutoRefresh)}
                  ></div>
                </div>
                <button className="btn-terminate bg-rose-600 text-white border-none px-6 py-2.5 flex items-center gap-2 hover:bg-rose-700 transition-all" onClick={handleEndAll}>
                  <Power size={18} /> End Test for All
                </button>
              </div>
            </div>

            {/* Stats Row */}
            <div className="proc-stats">
              {[
                { label: 'Active', value: '143', color: '#10b981' },
                { label: 'Submitted', value: '12', color: '#4f46e5' },
                { label: 'Flagged', value: '8', color: '#ef4444' },
                { label: 'Not Started', value: '4', color: '#64748b' }
              ].map(stat => (
                <div key={stat.label} className="proc-stat-card">
                  <span className="stat-val" style={{ color: stat.color }}>{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="proc-tabs">
              <div 
                className={`proc-tab ${activeTab === 'grid' ? 'active' : ''}`}
                onClick={() => setActiveTab('grid')}
              >
                <LayoutGrid size={16} className="inline mr-2" /> Live Monitoring
              </div>
              <div 
                className={`proc-tab ${activeTab === 'flagged' ? 'active' : ''}`}
                onClick={() => setActiveTab('flagged')}
              >
                <AlertTriangle size={16} className="inline mr-2" /> Flagged Students
              </div>
            </div>

            {/* Main Content */}
            {activeTab === 'grid' ? (
              <div className="candidate-grid">
                {candidates.map(cand => (
                  <div key={cand.id} className={`candidate-card ${cand.status === 'Flagged' ? 'flagged' : ''}`}>
                    <div className={`camera-preview ${!cand.faceDetected ? 'no-face' : ''}`}>
                      <div className={`status-dot ${cand.status === 'Active' ? 'bg-emerald-500' : cand.status === 'Flagged' ? 'bg-rose-500' : 'bg-slate-500'}`}></div>
                      {cand.violations > 0 && <div className="violation-badge">⚠️ {cand.violations}</div>}
                      <div className="w-full h-full flex items-center justify-center text-slate-800 bg-slate-900/50">
                        <Camera size={48} className="opacity-20" />
                        <span className="absolute font-black text-white/10 text-4xl">{cand.avatar}</span>
                      </div>
                      {!cand.faceDetected && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
                          <span className="bg-rose-600 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">No Face Detected</span>
                        </div>
                      )}
                    </div>
                    <div className="candidate-info">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="cand-name">{cand.name}</h3>
                          <span className="cand-roll">{cand.roll}</span>
                        </div>
                        <span className="text-xs font-bold text-slate-400">{cand.time}</span>
                      </div>
                      <div className="cand-violations">
                        {cand.logs.slice(0, 2).map((log, i) => (
                          <span key={i} className="violation-tag">{log}</span>
                        ))}
                        {cand.logs.length > 2 && <span className="text-[10px] text-slate-500">+{cand.logs.length - 2} more</span>}
                      </div>
                      <div className="cand-actions">
                        <button className="btn-terminate" onClick={() => terminateCandidate(cand.id)}>Terminate</button>
                        <button className="btn-details" onClick={() => setSelectedCandidate(cand)}>View Details</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-slate-900/50 rounded-3xl border border-white/5 overflow-hidden">
                <table className="flagged-table">
                  <thead>
                    <tr>
                      <th>Candidate</th>
                      <th>Roll No</th>
                      <th>Violation Type</th>
                      <th>Violations</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {candidates.filter(c => c.status === 'Flagged').map(cand => (
                      <tr key={cand.id}>
                        <td>
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold text-xs">{cand.avatar}</div>
                            <span className="font-bold">{cand.name}</span>
                          </div>
                        </td>
                        <td className="text-slate-400 font-mono">{cand.roll}</td>
                        <td>
                          <div className="flex gap-2">
                            {cand.logs.map((l, i) => <span key={i} className="violation-tag">{l}</span>)}
                          </div>
                        </td>
                        <td className="font-black text-rose-500">{cand.violations}</td>
                        <td><span className="px-2 py-1 bg-rose-500/20 text-rose-500 rounded-full text-[10px] font-black uppercase">Flagged</span></td>
                        <td>
                          <button className="text-indigo-400 hover:text-indigo-300 font-bold text-xs" onClick={() => setSelectedCandidate(cand)}>Review Feed</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Details Modal */}
        {selectedCandidate && (
          <div className="proc-modal-overlay" onClick={() => setSelectedCandidate(null)}>
            <div className="proc-modal" onClick={e => e.stopPropagation()}>
              <div className="modal-left">
                <div className="live-feed-large">
                  <Camera size={120} className="text-slate-800" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="feed-overlay flex items-center gap-2">
                    <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse"></div>
                    LIVE FEED • {selectedCandidate.name}
                  </div>
                  <button className="absolute top-8 right-8 p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all" onClick={() => setSelectedCandidate(null)}>
                    <X size={24} />
                  </button>
                </div>
                <div className="p-8 bg-slate-900 border-t border-white/5 flex gap-4">
                  <button className="flex-1 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-2xl font-bold flex items-center justify-center gap-2" onClick={() => terminateCandidate(selectedCandidate.id)}>
                    <Power size={18} /> Terminate Test
                  </button>
                  <button className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold flex items-center justify-center gap-2">
                    <MessageSquare size={18} /> Send Warning
                  </button>
                  <button className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl font-bold flex items-center justify-center gap-2">
                    <XCircle size={18} /> Ignore Flag
                  </button>
                </div>
              </div>
              <div className="modal-right">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h2 className="text-xl font-black">{selectedCandidate.name}</h2>
                    <p className="text-slate-500 text-sm">{selectedCandidate.roll}</p>
                  </div>
                  <span className="px-3 py-1 bg-rose-500/20 text-rose-500 rounded-full text-[10px] font-black uppercase">Flagged</span>
                </div>

                <div className="space-y-6">
                  <div className="p-4 bg-slate-900 rounded-2xl border border-white/5">
                    <p className="text-[10px] font-black text-slate-500 uppercase mb-2">Technical Stats</p>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-slate-400">Total Violations</p>
                        <p className="text-lg font-black text-rose-500">{selectedCandidate.violations}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400">Browser Focus</p>
                        <p className="text-lg font-black text-emerald-500">92%</p>
                      </div>
                    </div>
                  </div>

                  <div className="violation-log custom-scrollbar">
                    <p className="text-[10px] font-black text-slate-500 uppercase mb-4">Integrity Log</p>
                    {[
                      { time: '10:22 AM', text: 'Multiple faces detected in frame', type: 'high' },
                      { time: '10:15 AM', text: 'Tab switch detected (Chrome)', type: 'low' },
                      { time: '10:12 AM', text: 'Copy-paste attempt blocked', type: 'mid' },
                      { time: '10:05 AM', text: 'Face not detected in frame', type: 'high' }
                    ].map((log, i) => (
                      <div key={i} className="log-item">
                        <span className="log-time">{log.time}</span>
                        <p className={`log-text ${log.type === 'high' ? 'text-rose-400' : 'text-slate-300'}`}>{log.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ProctoringDashboard;
