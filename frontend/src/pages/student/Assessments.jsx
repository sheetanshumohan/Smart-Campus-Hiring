import React, { useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import TopBar from '../../components/dashboard/TopBar';
import { 
  ClipboardList, 
  Clock, 
  HelpCircle, 
  AlertCircle, 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  ShieldCheck, 
  Video, 
  Mic, 
  Maximize2,
  Info,
  ExternalLink,
  Trophy,
  Activity,
  Briefcase,
  X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const mockAssessments = {
  pending: [
    { id: 't1', company: 'Google', name: 'Software Engineering Test', role: 'SWE - Backend', duration: '60 min', questions: '30 MCQs + 2 Coding', deadline: '3 days left', difficulty: 'Hard', logo: 'G' },
    { id: 't2', company: 'Microsoft', name: 'Frontend Excellence', role: 'React Developer', duration: '45 min', questions: '20 MCQs + 1 Coding', deadline: '12 hours left', difficulty: 'Medium', logo: 'M', urgent: true },
    { id: 't3', company: 'Amazon', name: 'Logic & Aptitude', role: 'Graduate Intern', duration: '90 min', questions: '50 MCQs', deadline: '5 days left', difficulty: 'Easy', logo: 'A' },
  ],
  completed: [
    { id: 't4', company: 'Meta', name: 'Product Engineering Quiz', role: 'Product Manager', score: '82/100', percentile: 'Top 8%', status: 'Passed', logo: 'M' },
    { id: 't5', company: 'Netflix', name: 'Full Stack Challenge', role: 'SDE II', score: '64/100', percentile: 'Top 25%', status: 'Failed', logo: 'N' },
  ],
  expired: [
    { id: 't6', company: 'Infosys', name: 'System Design Test', role: 'Junior Architect', duration: '120 min', logo: 'I' },
  ]
};

const Assessments = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Pending');
  const [selectedTest, setSelectedTest] = useState(null);
  const [showRulesModal, setShowRulesModal] = useState(false);
  const [hardwareChecks, setHardwareChecks] = useState({ camera: false, mic: false, fullscreen: false });

  const handleStartTest = (test) => {
    setSelectedTest(test);
    setShowRulesModal(true);
    // Reset hardware checks when opening modal
    setHardwareChecks({ camera: false, mic: false, fullscreen: false });
  };

  const simulateHardwareCheck = (key) => {
    setHardwareChecks(prev => ({ ...prev, [key]: true }));
    toast.success(`${key.charAt(0).toUpperCase() + key.slice(1)} verified!`);
  };

  const finalizeStart = () => {
    if (!hardwareChecks.camera || !hardwareChecks.mic || !hardwareChecks.fullscreen) {
      toast.error('Please complete all hardware checks first');
      return;
    }
    toast.success('Navigating to assessment environment...');
    navigate(`/student/test/${selectedTest.id}`);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-body">
      <Sidebar />
      
      <main className="flex-1 ml-64 min-h-screen flex flex-col">
        <TopBar userName="Sheetanshu" />
        
        <div className="p-8 space-y-8 animate-in fade-in duration-700">
          
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h1 className="text-3xl font-heading font-extrabold text-primary">Assessments</h1>
              <p className="text-slate-500">View and attempt your assigned company tests.</p>
            </div>
            <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
              {['Pending', 'Completed', 'Expired'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2.5 text-sm font-bold rounded-lg transition-all ${activeTab === tab ? 'bg-accent text-white shadow-lg shadow-indigo-100' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* ASSESSMENT GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activeTab === 'Pending' && mockAssessments.pending.map((test) => (
              <div key={test.id} className="bg-white rounded-[24px] border border-slate-200 p-6 shadow-sm hover:shadow-xl hover:border-accent/30 transition-all group relative overflow-hidden flex flex-col">
                {test.urgent && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-rose-500" />
                )}
                
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center font-bold text-slate-400 border border-slate-100 group-hover:bg-white transition-colors">
                      {test.logo}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-primary leading-tight">{test.name}</h3>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{test.company}</p>
                    </div>
                  </div>
                  <button className="p-2 text-slate-300 hover:text-accent rounded-lg hover:bg-indigo-50 transition-all">
                    <Info size={18} />
                  </button>
                </div>

                <div className="space-y-4 flex-1">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                    <span className="flex items-center gap-1.5"><Briefcase size={14} className="text-slate-400" /> {test.role}</span>
                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${test.difficulty === 'Hard' ? 'bg-rose-50 text-rose-500' : 'bg-amber-50 text-amber-500'}`}>{test.difficulty}</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Duration</p>
                      <p className="text-xs font-bold text-primary flex items-center gap-1.5"><Clock size={12} className="text-accent" /> {test.duration}</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Questions</p>
                      <p className="text-xs font-bold text-primary flex items-center gap-1.5"><HelpCircle size={12} className="text-accent" /> {test.questions.split(' ')[0]}</p>
                    </div>
                  </div>

                  <div className={`flex items-center gap-2 p-3 rounded-xl border ${test.urgent ? 'bg-rose-50 border-rose-100 text-rose-600' : 'bg-slate-50 border-slate-100 text-slate-500'}`}>
                    <AlertCircle size={14} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">{test.deadline}</span>
                  </div>
                </div>

                <button 
                  onClick={() => handleStartTest(test)}
                  className="w-full mt-6 py-4 bg-accent text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-600 transition-all shadow-lg shadow-indigo-50 group-hover:shadow-indigo-100"
                >
                  Start Test <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}

            {activeTab === 'Completed' && mockAssessments.completed.map((test) => (
              <div key={test.id} className="bg-white rounded-[24px] border border-slate-200 p-6 shadow-sm flex flex-col">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center font-bold text-slate-400 border border-slate-100">
                    {test.logo}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-primary leading-tight">{test.name}</h3>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{test.company}</p>
                  </div>
                  <div className={`ml-auto px-3 py-1 rounded-full text-[10px] font-bold uppercase border ${test.status === 'Passed' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'}`}>
                    {test.status}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center justify-center gap-1">
                    <Trophy size={20} className="text-amber-500 mb-1" />
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Score</p>
                    <p className="text-xl font-heading font-extrabold text-primary">{test.score}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center justify-center gap-1">
                    <Activity size={20} className="text-accent mb-1" />
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Percentile</p>
                    <p className="text-xl font-heading font-extrabold text-primary">{test.percentile}</p>
                  </div>
                </div>

                <button className="w-full py-4 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-all">
                  View Detailed Report <ExternalLink size={18} />
                </button>
              </div>
            ))}

            {activeTab === 'Expired' && mockAssessments.expired.map((test) => (
              <div key={test.id} className="bg-white rounded-[24px] border border-slate-200 p-6 shadow-sm opacity-60 grayscale flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center font-bold text-slate-400">
                    {test.logo}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-600 leading-tight">{test.name}</h3>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{test.company}</p>
                  </div>
                </div>
                <div className="p-3 bg-rose-50 text-rose-500 rounded-xl border border-rose-100 flex items-center gap-2 mb-4">
                  <XCircle size={14} />
                  <span className="text-[10px] font-bold uppercase">Assessment Expired</span>
                </div>
                <p className="text-xs text-slate-400 font-medium">This test expired on 10 May 2026. Please contact the recruiter for a re-schedule.</p>
              </div>
            ))}
          </div>
        </div>

        {/* RULES MODAL */}
        {showRulesModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity" onClick={() => setShowRulesModal(false)} />
            <div className="relative w-full max-w-xl bg-white rounded-[32px] shadow-2xl animate-in zoom-in duration-500 overflow-hidden">
              
              <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-heading font-extrabold text-primary">Before you begin</h2>
                    <p className="text-sm text-slate-500">Assessment: <span className="font-bold text-accent">{selectedTest?.name}</span></p>
                  </div>
                </div>
                <button onClick={() => setShowRulesModal(false)} className="p-2 text-slate-400 hover:bg-white rounded-full">
                  <X size={20} />
                </button>
              </div>

              <div className="p-8 space-y-8">
                {/* Rules List */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Test Rules & Proctoring</h3>
                  <div className="grid grid-cols-1 gap-3">
                    {[
                      "Do not switch browser tabs (Auto-termination)",
                      "Camera and Microphone must remain ON",
                      "Do not copy-paste code or text",
                      "The session is being recorded for review"
                    ].map((rule, i) => (
                      <div key={i} className="flex gap-3 text-sm text-slate-600 font-medium bg-slate-50 p-4 rounded-2xl border border-slate-100">
                        <CheckCircle2 size={18} className="text-emerald-500 flex-shrink-0" />
                        {rule}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hardware Checklist */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Hardware Checklist</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <CheckCard 
                      label="Camera" 
                      icon={<Video size={20} />} 
                      active={hardwareChecks.camera} 
                      onClick={() => simulateHardwareCheck('camera')} 
                    />
                    <CheckCard 
                      label="Microphone" 
                      icon={<Mic size={20} />} 
                      active={hardwareChecks.mic} 
                      onClick={() => simulateHardwareCheck('mic')} 
                    />
                    <CheckCard 
                      label="Full Screen" 
                      icon={<Maximize2 size={20} />} 
                      active={hardwareChecks.fullscreen} 
                      onClick={() => simulateHardwareCheck('fullscreen')} 
                    />
                  </div>
                </div>
              </div>

              <div className="p-8 bg-slate-50 border-t border-slate-100 flex gap-4">
                <button 
                  onClick={() => setShowRulesModal(false)}
                  className="px-8 py-4 text-slate-500 font-bold hover:text-primary transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={finalizeStart}
                  className="flex-1 py-4 bg-accent text-white rounded-2xl font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-600 transition-all disabled:opacity-50"
                >
                  I Agree & Start Test
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

const CheckCard = ({ label, icon, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all group ${active ? 'bg-emerald-50 border-emerald-500 text-emerald-600' : 'bg-white border-slate-100 hover:border-slate-200 text-slate-400'}`}
  >
    <div className={`transition-transform group-hover:scale-110 ${active ? 'text-emerald-600' : 'text-slate-300'}`}>
      {icon}
    </div>
    <span className="text-[10px] font-bold uppercase">{label}</span>
    {active && <CheckCircle2 size={12} className="absolute top-2 right-2" />}
  </button>
);

export default Assessments;
