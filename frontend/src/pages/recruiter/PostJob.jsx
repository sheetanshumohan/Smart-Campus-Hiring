import React, { useState, useEffect } from 'react';
import RecruiterSidebar from '../../components/dashboard/RecruiterSidebar';
import TopBar from '../../components/dashboard/TopBar';
import { 
  ChevronRight, 
  ChevronLeft, 
  Plus, 
  Trash2, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  DollarSign, 
  Briefcase, 
  Calendar,
  X,
  PlusCircle,
  FileText,
  Users,
  ShieldCheck,
  Share2,
  ExternalLink,
  LayoutDashboard
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import confetti from 'canvas-confetti';

const steps = [
  { id: 1, title: 'Job Basics' },
  { id: 2, title: 'Job Description' },
  { id: 3, title: 'Eligibility' },
  { id: 4, title: 'Assessment' },
];

const PostJob = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);
  const [skillInput, setSkillInput] = useState('');
  
  const [formData, setFormData] = useState({
    title: '',
    type: 'Full-time',
    domain: '',
    openings: 1,
    deadline: '',
    workMode: 'On-site',
    location: '',
    minCTC: 12,
    maxCTC: 24,
    jd: '',
    bond: false,
    bondDuration: '',
    minCGPA: 7.0,
    branches: [],
    gradYears: [],
    backlogs: false,
    skills: [],
    attachAssessment: false,
    selectedTest: '',
    rounds: [{ id: 1, name: 'Technical Interview', type: 'Video', duration: '45 mins' }],
    questions: ['']
  });

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const handleAIQuery = () => {
    // Mock AI Generation
    const mockJD = `<h2>About the Role</h2><p>We are looking for a highly motivated <strong>${formData.title || 'Software Engineer'}</strong> to join our dynamic team...</p><h3>Responsibilities</h3><ul><li>Design and implement scalable solutions.</li><li>Collaborate with cross-functional teams.</li><li>Maintain code quality and documentation.</li></ul><h3>Requirements</h3><ul><li>Proficiency in modern tech stacks.</li><li>Strong problem-solving skills.</li></ul>`;
    setFormData({ ...formData, jd: mockJD });
  };

  const handleSkillAdd = (e) => {
    if (e.key === 'Enter' && skillInput.trim()) {
      e.preventDefault();
      if (!formData.skills.includes(skillInput.trim())) {
        setFormData({ ...formData, skills: [...formData.skills, skillInput.trim()] });
      }
      setSkillInput('');
    }
  };

  const removeSkill = (skill) => {
    setFormData({ ...formData, skills: formData.skills.filter(s => s !== skill) });
  };

  const handleSubmit = () => {
    setIsSuccess(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#10b981', '#6366f1', '#fbbf24']
    });
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-body">
      <RecruiterSidebar />
      
      <main className="flex-1 ml-64 min-h-screen relative">
        <TopBar userName="Sarah" companyName="Google" />
        
        <div className="p-8 max-w-4xl mx-auto space-y-8">
          
          {/* Progress Bar */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Step {currentStep} of 4</span>
              <span className="text-sm font-bold text-primary">{steps[currentStep-1].title}</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(currentStep / 4) * 100}%` }}
                className="h-full bg-emerald-500"
              />
            </div>
          </div>

          <AnimatePresence mode="wait">
            {/* STEP 1: JOB BASICS */}
            {currentStep === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-xl shadow-slate-200/50 space-y-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Job Title</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Senior Software Engineer"
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-emerald-500 transition-all font-bold text-primary"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    />
                  </div>

                  <div className="space-y-4 md:col-span-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Job Type</label>
                    <div className="grid grid-cols-3 gap-4">
                      {['Full-time', 'Internship', 'Contract'].map(type => (
                        <button 
                          key={type}
                          onClick={() => setFormData({ ...formData, type })}
                          className={`p-4 rounded-2xl border text-sm font-bold transition-all ${formData.type === type ? 'bg-emerald-50 border-emerald-500 text-emerald-600' : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'}`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Department</label>
                    <select 
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-emerald-500 transition-all font-bold text-primary appearance-none"
                      value={formData.domain}
                      onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                    >
                      <option value="">Select Domain</option>
                      <option value="Engineering">Engineering</option>
                      <option value="Product">Product</option>
                      <option value="Design">Design</option>
                      <option value="Marketing">Marketing</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Number of Openings</label>
                    <input 
                      type="number" 
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-emerald-500 transition-all font-bold text-primary"
                      value={formData.openings}
                      onChange={(e) => setFormData({ ...formData, openings: e.target.value })}
                    />
                  </div>

                  <div className="space-y-4 md:col-span-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Work Mode</label>
                    <div className="flex gap-4">
                      {['On-site', 'Remote', 'Hybrid'].map(mode => (
                        <button 
                          key={mode}
                          onClick={() => setFormData({ ...formData, workMode: mode })}
                          className={`px-6 py-3 rounded-full border text-xs font-black uppercase tracking-wider transition-all ${formData.workMode === mode ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-200' : 'bg-white border-slate-200 text-slate-400 hover:border-slate-300'}`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>

                  {formData.workMode !== 'Remote' && (
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Location</label>
                      <div className="relative">
                        <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input 
                          type="text" 
                          placeholder="e.g. Bangalore, KA"
                          className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-emerald-500 transition-all font-bold text-primary"
                          value={formData.location}
                          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        />
                      </div>
                    </div>
                  )}

                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">CTC / Stipend Range (LPA)</label>
                    <div className="flex items-center gap-6">
                      <div className="flex-1 space-y-4">
                        <input 
                          type="range" min="3" max="50" step="1"
                          className="w-full accent-emerald-500"
                          value={formData.maxCTC}
                          onChange={(e) => setFormData({ ...formData, maxCTC: e.target.value })}
                        />
                        <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase">
                          <span>3 LPA</span>
                          <span>50 LPA</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <input 
                          type="number" 
                          className="w-20 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-center font-bold text-primary"
                          value={formData.minCTC}
                          onChange={(e) => setFormData({ ...formData, minCTC: e.target.value })}
                        />
                        <span className="text-slate-400">–</span>
                        <input 
                          type="number" 
                          className="w-20 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-center font-bold text-primary"
                          value={formData.maxCTC}
                          onChange={(e) => setFormData({ ...formData, maxCTC: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-slate-100 flex justify-end">
                  <button 
                    onClick={nextStep}
                    className="flex items-center gap-2 px-8 py-4 bg-emerald-500 text-white font-bold rounded-2xl hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-100"
                  >
                    Next <ChevronRight size={20} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: JOB DESCRIPTION */}
            {currentStep === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-xl shadow-slate-200/50 space-y-8"
              >
                <div className="flex items-center justify-between">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Job Description</label>
                  <button 
                    onClick={handleAIQuery}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-accent text-xs font-bold rounded-xl hover:bg-indigo-100 transition-all"
                  >
                    <Sparkles size={16} /> Generate with AI
                  </button>
                </div>

                <div className="h-[400px] mb-12">
                  <ReactQuill 
                    theme="snow" 
                    value={formData.jd} 
                    onChange={(val) => setFormData({ ...formData, jd: val })}
                    className="h-[350px] rounded-2xl overflow-hidden border border-slate-200"
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div>
                      <h4 className="text-sm font-bold text-primary">Bond / Service Agreement</h4>
                      <p className="text-[10px] text-slate-500">Does this role require a mandatory work commitment period?</p>
                    </div>
                    <button 
                      onClick={() => setFormData({ ...formData, bond: !formData.bond })}
                      className={`w-14 h-8 rounded-full relative transition-colors ${formData.bond ? 'bg-emerald-500' : 'bg-slate-300'}`}
                    >
                      <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${formData.bond ? 'left-7' : 'left-1'}`} />
                    </button>
                  </div>
                  
                  {formData.bond && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="pl-4 border-l-4 border-emerald-500">
                      <input 
                        type="text" 
                        placeholder="e.g. 2 Years"
                        className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-emerald-500 transition-all font-bold text-primary"
                        value={formData.bondDuration}
                        onChange={(e) => setFormData({ ...formData, bondDuration: e.target.value })}
                      />
                    </motion.div>
                  )}
                </div>

                <div className="pt-8 border-t border-slate-100 flex justify-between">
                  <button onClick={prevStep} className="flex items-center gap-2 px-8 py-4 bg-white border border-slate-200 text-slate-500 font-bold rounded-2xl hover:bg-slate-50 transition-all">
                    <ChevronLeft size={20} /> Back
                  </button>
                  <button onClick={nextStep} className="flex items-center gap-2 px-8 py-4 bg-emerald-500 text-white font-bold rounded-2xl hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-100">
                    Next <ChevronRight size={20} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: ELIGIBILITY */}
            {currentStep === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-xl shadow-slate-200/50 space-y-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Minimum CGPA</label>
                    <input 
                      type="number" step="0.1"
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-emerald-500 transition-all font-bold text-primary"
                      value={formData.minCGPA}
                      onChange={(e) => setFormData({ ...formData, minCGPA: e.target.value })}
                    />
                  </div>

                  <div className="space-y-4 md:col-span-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Allowed Branches</label>
                    <div className="flex flex-wrap gap-3">
                      {['CS', 'IT', 'ECE', 'EEE', 'Mech', 'Civil', 'All'].map(branch => (
                        <label key={branch} className={`px-4 py-2 rounded-xl border text-xs font-bold cursor-pointer transition-all ${formData.branches.includes(branch) ? 'bg-emerald-50 border-emerald-500 text-emerald-600' : 'bg-white border-slate-100 text-slate-400 hover:border-slate-300'}`}>
                          <input 
                            type="checkbox" className="hidden"
                            checked={formData.branches.includes(branch)}
                            onChange={() => {
                              const newBranches = formData.branches.includes(branch) 
                                ? formData.branches.filter(b => b !== branch)
                                : [...formData.branches, branch];
                              setFormData({ ...formData, branches: newBranches });
                            }}
                          />
                          {branch}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4 md:col-span-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Skills Required</label>
                    <div className="space-y-3">
                      <input 
                        type="text" 
                        placeholder="Type skill and press Enter"
                        className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-emerald-500 transition-all font-bold text-primary"
                        value={skillInput}
                        onChange={(e) => setSkillInput(e.target.value)}
                        onKeyDown={handleSkillAdd}
                      />
                      <div className="flex flex-wrap gap-2">
                        {formData.skills.map(skill => (
                          <span key={skill} className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-accent text-[10px] font-black uppercase rounded-lg border border-indigo-100">
                            {skill}
                            <button onClick={() => removeSkill(skill)}><X size={12} /></button>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-slate-100 flex justify-between">
                  <button onClick={prevStep} className="flex items-center gap-2 px-8 py-4 bg-white border border-slate-200 text-slate-500 font-bold rounded-2xl hover:bg-slate-50 transition-all">
                    <ChevronLeft size={20} /> Back
                  </button>
                  <button onClick={nextStep} className="flex items-center gap-2 px-8 py-4 bg-emerald-500 text-white font-bold rounded-2xl hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-100">
                    Next <ChevronRight size={20} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: ASSESSMENT & REVIEW */}
            {currentStep === 4 && (
              <motion.div 
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="bg-white rounded-[32px] p-8 border border-slate-200 shadow-xl shadow-slate-200/50 space-y-8">
                  <div className="flex items-center justify-between p-6 bg-slate-900 rounded-[24px] text-white overflow-hidden relative">
                    <div className="relative z-10">
                      <h4 className="text-lg font-bold">Attach Skills Assessment</h4>
                      <p className="text-xs text-slate-400">Evaluate candidates with a mandatory test before interview</p>
                    </div>
                    <button 
                      onClick={() => setFormData({ ...formData, attachAssessment: !formData.attachAssessment })}
                      className={`w-14 h-8 rounded-full relative z-10 transition-colors ${formData.attachAssessment ? 'bg-emerald-500' : 'bg-white/10'}`}
                    >
                      <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${formData.attachAssessment ? 'left-7' : 'left-1'}`} />
                    </button>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full translate-x-1/2 -translate-y-1/2 blur-2xl" />
                  </div>

                  {formData.attachAssessment && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="space-y-4">
                      <select className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-primary appearance-none">
                        <option>Select from Saved Tests</option>
                        <option>Full Stack Developer Assessment</option>
                        <option>Advanced DSA Quiz</option>
                      </select>
                      <button className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1">
                        <Plus size={14} /> Create New Assessment
                      </button>
                    </motion.div>
                  )}

                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Interview Rounds</label>
                      <button 
                        onClick={() => setFormData({ ...formData, rounds: [...formData.rounds, { id: Date.now(), name: '', type: 'Video', duration: '30 mins' }] })}
                        className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-all"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <div className="space-y-4">
                      {formData.rounds.map((round, i) => (
                        <div key={round.id} className="flex gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 group">
                          <span className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-xs font-black text-primary">{i+1}</span>
                          <input 
                            placeholder="Round Name"
                            className="flex-1 bg-transparent border-none outline-none font-bold text-primary text-sm"
                            value={round.name}
                            onChange={(e) => {
                              const newRounds = [...formData.rounds];
                              newRounds[i].name = e.target.value;
                              setFormData({ ...formData, rounds: newRounds });
                            }}
                          />
                          <button onClick={() => setFormData({ ...formData, rounds: formData.rounds.filter(r => r.id !== round.id) })} className="p-2 text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-emerald-900 rounded-[32px] p-8 text-white space-y-6 relative overflow-hidden shadow-2xl shadow-emerald-900/20">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <CheckCircle2 className="text-emerald-400" /> Review Summary
                  </h3>
                  <div className="grid grid-cols-2 gap-6 text-sm">
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Job Role</p>
                      <p className="font-bold">{formData.title || 'Untitled'}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Work Mode</p>
                      <p className="font-bold">{formData.workMode} {formData.location ? `(${formData.location})` : ''}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Eligibility</p>
                      <p className="font-bold">{formData.minCGPA}+ CGPA | {formData.branches.join(', ') || 'All Branches'}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Compensation</p>
                      <p className="font-bold">{formData.minCTC} - {formData.maxCTC} LPA</p>
                    </div>
                  </div>
                  <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full translate-x-1/4 translate-y-1/4 blur-3xl" />
                </div>

                <div className="flex justify-between gap-4">
                  <button onClick={prevStep} className="px-8 py-4 bg-white border border-slate-200 text-slate-500 font-bold rounded-2xl hover:bg-slate-50 transition-all">
                    Back
                  </button>
                  <div className="flex gap-4">
                    <button className="px-8 py-4 bg-slate-100 text-primary font-bold rounded-2xl hover:bg-slate-200 transition-all">
                      Save as Draft
                    </button>
                    <button onClick={handleSubmit} className="px-12 py-4 bg-emerald-500 text-white font-bold rounded-2xl hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-200">
                      Submit & Publish Job
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Success State Overlay */}
        <AnimatePresence>
          {isSuccess && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center p-8 text-center"
            >
              <motion.div 
                initial={{ scale: 0.5, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-[32px] flex items-center justify-center mb-8"
              >
                <CheckCircle2 size={48} />
              </motion.div>
              
              <h2 className="text-4xl font-heading font-extrabold text-primary mb-2">Job Posted Successfully!</h2>
              <p className="text-slate-500 font-medium mb-12">Your job listing is now live and visible to eligible candidates.</p>

              <div className="max-w-md w-full bg-slate-50 rounded-[32px] p-8 border border-slate-200 space-y-6 mb-12">
                <div className="flex items-center justify-between">
                  <div className="text-left">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Job ID</p>
                    <p className="font-bold text-primary">#CH-9420-SE</p>
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-xs font-bold rounded-xl hover:bg-slate-50 transition-all">
                    <Share2 size={14} /> Share Link
                  </button>
                </div>
                <div className="h-px bg-slate-200" />
                <div className="flex items-center gap-4 text-left">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <LayoutDashboard className="text-emerald-500" size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-primary">Track performance in your dashboard</p>
                    <p className="text-[10px] text-slate-400">See applications and AI match scores in real-time.</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-4">
                <button className="px-8 py-4 bg-primary text-white font-bold rounded-2xl hover:bg-slate-900 transition-all">
                  Go to Dashboard
                </button>
                <button 
                  onClick={() => { setIsSuccess(false); setCurrentStep(1); }}
                  className="px-8 py-4 bg-white border border-slate-200 text-primary font-bold rounded-2xl hover:bg-slate-50 transition-all"
                >
                  Post Another Job
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default PostJob;
