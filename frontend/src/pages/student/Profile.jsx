import React, { useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import TopBar from '../../components/dashboard/TopBar';
import { 
  User, 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  Download, 
  Upload, 
  Plus, 
  Trash2, 
  Edit2, 
  FileText, 
  Camera,
  Check,
  X,
  ExternalLink,
  Code2,
  Calendar,
  GraduationCap,
  Award,
  Sparkles
} from 'lucide-react';
import toast from 'react-hot-toast';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('Personal Info');
  const [isEditingName, setIsEditingName] = useState(false);
  const [name, setName] = useState('Sheetanshu Mohan');
  const [skills, setSkills] = useState([
    { name: 'React', type: 'Technical', level: 'Expert' },
    { name: 'Node.js', type: 'Technical', level: 'Intermediate' },
    { name: 'Communication', type: 'Soft', level: 'Expert' },
  ]);

  const tabs = [
    "Personal Info", 
    "Academic Details", 
    "Skills", 
    "Projects", 
    "Experience", 
    "Certifications", 
    "Resume Upload"
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 font-body">
      <Sidebar />
      
      <main className="flex-1 ml-64 min-h-screen">
        <TopBar userName="Sheetanshu" />
        
        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-700">
            
            {/* LEFT SIDEBAR CARD */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-[24px] p-8 border border-slate-200 shadow-sm text-center">
                <div className="relative w-32 h-32 mx-auto mb-6 group">
                  <img 
                    src="https://ui-avatars.com/api/?name=Sheetanshu+Mohan&background=6366F1&color=fff&size=128" 
                    alt="Profile" 
                    className="w-full h-full rounded-full border-4 border-slate-50 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <Camera className="text-white" size={24} />
                  </div>
                </div>

                <div className="space-y-1 mb-6">
                  {isEditingName ? (
                    <div className="flex items-center justify-center gap-2">
                      <input 
                        type="text" 
                        value={name} 
                        onChange={(e) => setName(e.target.value)}
                        className="text-2xl font-heading font-extrabold text-primary text-center bg-slate-50 border border-accent/20 rounded-lg outline-none px-2 py-1 w-full"
                      />
                      <button onClick={() => setIsEditingName(false)} className="text-emerald-500 hover:scale-110 transition-transform"><Check size={20} /></button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2 group">
                      <h1 className="text-2xl font-heading font-extrabold text-primary">{name}</h1>
                      <button 
                        onClick={() => setIsEditingName(true)} 
                        className="text-slate-300 hover:text-accent opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <Edit2 size={16} />
                      </button>
                    </div>
                  )}
                  <p className="text-slate-500 font-medium">IIT Delhi | CS Department</p>
                  <p className="text-slate-400 text-sm">Final Year (2026)</p>
                </div>

                {/* Profile Strength */}
                <div className="bg-slate-50 rounded-2xl p-4 mb-6 border border-slate-100">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-slate-500 uppercase">Profile Strength</span>
                    <span className="text-xs font-bold text-accent">72%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden mb-3">
                    <div className="h-full bg-accent w-[72%] rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
                  </div>
                  <p className="text-[10px] text-slate-400">🔥 Tip: Add a professional summary to reach 85%!</p>
                </div>

                {/* Social Links */}
                <div className="flex justify-center gap-4 mb-8">
                  {[
                    { icon: <User size={20} />, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { icon: <Code2 size={20} />, color: 'text-slate-900', bg: 'bg-slate-50' },
                    { icon: <Globe size={20} />, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                  ].map((social, i) => (
                    <button key={i} className={`${social.bg} ${social.color} p-3 rounded-xl hover:scale-110 transition-all shadow-sm`}>
                      {social.icon}
                    </button>
                  ))}
                </div>

                {/* Resume Buttons */}
                <div className="space-y-3">
                  <button className="w-full py-4 bg-accent text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-600 transition-all shadow-lg shadow-indigo-100 group">
                    <Download size={20} className="group-hover:-translate-y-1 transition-transform" /> Download Resume
                  </button>
                  <button className="w-full py-3.5 bg-white border-2 border-dashed border-slate-200 text-slate-500 rounded-xl font-bold flex items-center justify-center gap-2 hover:border-accent hover:text-accent transition-all">
                    <Upload size={18} /> Upload New
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT MAIN CONTENT */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white rounded-[24px] border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[600px]">
                
                {/* Tabs Header */}
                <div className="flex border-b border-slate-100 bg-slate-50/50 overflow-x-auto no-scrollbar">
                  {tabs.map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-6 py-5 text-sm font-bold whitespace-nowrap transition-all border-b-2 ${activeTab === tab ? 'border-accent text-accent bg-white' : 'border-transparent text-slate-400 hover:text-slate-600 hover:bg-slate-100/50'}`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                <div className="p-8 flex-1">
                  {activeTab === 'Personal Info' && (
                    <div className="space-y-8 animate-in fade-in duration-500">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputGroup label="Full Name" placeholder="Sheetanshu Mohan" icon={<User size={18} />} />
                        <InputGroup label="Email Address" placeholder="sheetanshu@iitd.ac.in" icon={<Mail size={18} />} disabled />
                        <InputGroup label="Phone Number" placeholder="+91 9876543210" icon={<Phone size={18} />} />
                        <InputGroup label="Date of Birth" placeholder="DD/MM/YYYY" icon={<Plus size={18} />} />
                        <InputGroup label="Gender" type="select" options={['Male', 'Female', 'Other']} />
                        <InputGroup label="City" placeholder="New Delhi" icon={<MapPin size={18} />} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 ml-1">Permanent Address</label>
                        <textarea 
                          className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none min-h-[100px]"
                          placeholder="House No., Street Name, Landmark..."
                        ></textarea>
                      </div>
                      <button 
                        onClick={() => toast.success('Personal info saved!')}
                        className="px-8 py-3.5 bg-accent text-white rounded-xl font-bold hover:bg-indigo-600 transition-all shadow-lg shadow-indigo-100"
                      >
                        Save Changes
                      </button>
                    </div>
                  )}

                  {activeTab === 'Academic Details' && (
                    <div className="space-y-8 animate-in fade-in duration-500">
                      <div className="overflow-x-auto rounded-2xl border border-slate-100 shadow-sm">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-slate-50">
                              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Level</th>
                              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Institution</th>
                              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Board/Uni</th>
                              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Year</th>
                              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Score</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-50">
                            {[
                              { level: "10th", school: "DPS RK Puram", board: "CBSE", year: "2020", score: "96%" },
                              { level: "12th", school: "DPS RK Puram", board: "CBSE", year: "2022", score: "98%" },
                              { level: "UG (B.Tech)", school: "IIT Delhi", board: "IITD", year: "2026", score: "9.2 CGPA" },
                            ].map((row, i) => (
                              <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4 font-bold text-slate-700">{row.level}</td>
                                <td className="px-6 py-4 text-sm text-slate-600">{row.school}</td>
                                <td className="px-6 py-4 text-sm text-slate-600">{row.board}</td>
                                <td className="px-6 py-4 text-sm text-slate-600">{row.year}</td>
                                <td className="px-6 py-4 font-bold text-accent">{row.score}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <button className="flex items-center gap-2 text-sm font-bold text-accent hover:underline">
                        <Plus size={16} /> Add Extra Certification / PG Details
                      </button>
                    </div>
                  )}

                  {activeTab === 'Skills' && (
                    <div className="space-y-8 animate-in fade-in duration-500">
                      <div className="space-y-6">
                        <div className="flex items-center justify-between">
                          <h4 className="text-lg font-bold text-primary">Technical Skills</h4>
                          <button className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold hover:bg-slate-100">Add New</button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {skills.filter(s => s.type === 'Technical').map((skill, i) => (
                            <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-3">
                              <div className="flex justify-between items-center">
                                <span className="font-bold text-slate-700">{skill.name}</span>
                                <span className="text-[10px] font-bold text-accent uppercase">{skill.level}</span>
                              </div>
                              <input type="range" className="w-full accent-accent h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer" />
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="text-lg font-bold text-primary">Tools & Technologies</h4>
                        <div className="flex flex-wrap gap-2">
                          {['Git', 'Docker', 'AWS', 'VS Code', 'Figma', 'Postman'].map(tool => (
                            <span key={tool} className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 flex items-center gap-2 group hover:border-accent hover:text-accent transition-all cursor-default">
                              {tool}
                              <button className="text-slate-300 hover:text-danger"><X size={14} /></button>
                            </span>
                          ))}
                          <input 
                            placeholder="Type and press Enter..." 
                            className="px-4 py-2 bg-slate-50 border border-dashed border-slate-300 rounded-xl text-xs font-medium focus:border-accent focus:bg-white outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'Projects' && (
                    <div className="space-y-6 animate-in fade-in duration-500">
                      <div className="flex items-center justify-between">
                        <h4 className="text-lg font-bold text-primary">Key Projects</h4>
                        <button className="px-5 py-2.5 bg-primary text-white rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-slate-800 shadow-lg shadow-slate-200 transition-all">
                          <Plus size={16} /> Add New Project
                        </button>
                      </div>
                      
                      <div className="grid grid-cols-1 gap-6">
                        {[
                          { title: "AI Interview Platform", stack: ["React", "Node.js", "Gemini AI"], desc: "Built a comprehensive interview preparation platform with AI matching and behavioral assessment features.", duration: "3 Months" },
                          { title: "Smart Campus App", stack: ["React Native", "Firebase"], desc: "Mobile app for university students to track placements and manage event notifications.", duration: "2 Months" },
                        ].map((project, i) => (
                          <div key={i} className="p-6 bg-white border border-slate-100 rounded-[24px] shadow-sm hover:shadow-md transition-all group relative">
                            <div className="absolute top-6 right-6 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button className="p-2 text-slate-400 hover:text-accent hover:bg-indigo-50 rounded-lg transition-all"><Edit2 size={16} /></button>
                              <button className="p-2 text-slate-400 hover:text-danger hover:bg-red-50 rounded-lg transition-all"><Trash2 size={16} /></button>
                            </div>
                            <div className="space-y-4">
                              <h5 className="text-xl font-bold text-primary">{project.title}</h5>
                              <div className="flex flex-wrap gap-2">
                                {project.stack.map(tag => (
                                  <span key={tag} className="px-2.5 py-1 bg-slate-50 text-slate-500 text-[10px] font-bold rounded-md">{tag}</span>
                                ))}
                              </div>
                              <p className="text-sm text-slate-500 leading-relaxed">{project.desc}</p>
                              <div className="flex items-center gap-6 pt-2">
                                <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1"><Calendar size={14} /> {project.duration}</span>
                                <div className="flex gap-4">
                                  <button className="text-xs font-bold text-accent flex items-center gap-1 hover:underline"><Code2 size={14} /> Github</button>
                                  <button className="text-xs font-bold text-accent flex items-center gap-1 hover:underline"><ExternalLink size={14} /> Live Demo</button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'Experience' && (
                    <div className="space-y-6 animate-in fade-in duration-500">
                      <div className="flex items-center justify-between">
                        <h4 className="text-lg font-bold text-primary">Experience / Internships</h4>
                        <button className="px-5 py-2.5 bg-primary text-white rounded-xl text-xs font-bold flex items-center gap-2">
                          <Plus size={16} /> Add Experience
                        </button>
                      </div>
                      
                      <div className="relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100 space-y-8">
                        {[
                          { company: "Microsoft", role: "Software Engineer Intern", duration: "June 2024 - Aug 2024", desc: "Working on Azure cloud platform optimization and microservices development." },
                          { company: "Inception Lab", role: "Web Developer Intern", duration: "Jan 2024 - May 2024", desc: "Developed responsive UI components using React and integrated REST APIs." },
                        ].map((exp, i) => (
                          <div key={i} className="pl-10 relative">
                            <div className="absolute left-0 top-1.5 w-8 h-8 rounded-full bg-white border-2 border-accent flex items-center justify-center z-10 shadow-sm">
                              <Briefcase size={14} className="text-accent" />
                            </div>
                            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-3">
                              <div className="flex justify-between items-start">
                                <div>
                                  <h5 className="text-base font-bold text-primary">{exp.role}</h5>
                                  <p className="text-sm font-bold text-accent">{exp.company}</p>
                                </div>
                                <span className="text-[10px] font-bold text-slate-400 bg-white px-3 py-1 rounded-full border border-slate-100 shadow-sm">{exp.duration}</span>
                              </div>
                              <p className="text-sm text-slate-500 leading-relaxed">{exp.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'Certifications' && (
                    <div className="space-y-6 animate-in fade-in duration-500">
                      <div className="flex items-center justify-between">
                        <h4 className="text-lg font-bold text-primary">Certifications</h4>
                        <button className="px-5 py-2.5 bg-primary text-white rounded-xl text-xs font-bold flex items-center gap-2">
                          <Plus size={16} /> Add Certification
                        </button>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                          { title: "AWS Cloud Practitioner", issuer: "Amazon Web Services", date: "May 2024" },
                          { title: "React Development Bootcamp", issuer: "Udemy", date: "Jan 2024" },
                          { title: "Advanced Python", issuer: "Google", date: "Nov 2023" },
                        ].map((cert, i) => (
                          <div key={i} className="flex items-center gap-4 p-4 border border-slate-100 rounded-2xl hover:border-accent transition-all group">
                            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-accent flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all">
                              <Award size={24} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h5 className="text-sm font-bold text-primary truncate">{cert.title}</h5>
                              <p className="text-[10px] font-bold text-slate-400 uppercase">{cert.issuer}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-[10px] font-bold text-slate-500">{cert.date}</p>
                              <button className="text-[10px] font-bold text-accent hover:underline">View</button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'Resume Upload' && (
                    <div className="space-y-8 animate-in fade-in duration-500">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="space-y-6">
                          <h4 className="text-lg font-bold text-primary">Upload Latest Resume</h4>
                          <div className="p-12 border-2 border-dashed border-slate-200 rounded-[32px] bg-slate-50 flex flex-col items-center justify-center text-center group hover:border-accent hover:bg-indigo-50/30 transition-all cursor-pointer">
                            <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-accent mb-4 group-hover:scale-110 transition-all">
                              <Upload size={28} />
                            </div>
                            <p className="font-bold text-primary mb-1">Click or drag & drop</p>
                            <p className="text-xs text-slate-400">PDF files only (Max 5MB)</p>
                          </div>
                          
                          <div className="p-6 bg-white border border-slate-100 rounded-2xl flex items-center justify-between shadow-sm">
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded-lg bg-rose-50 text-rose-500 flex items-center justify-center">
                                <FileText size={20} />
                              </div>
                              <div>
                                <p className="text-sm font-bold text-primary">sheetanshu_resume.pdf</p>
                                <p className="text-[10px] font-bold text-slate-400 uppercase">Uploaded: 12 May 2026</p>
                              </div>
                            </div>
                            <button className="text-slate-400 hover:text-danger transition-colors"><Trash2 size={18} /></button>
                          </div>

                          <div className="p-6 bg-indigo-600 rounded-2xl text-white space-y-4 shadow-xl shadow-indigo-100">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <Sparkles size={20} className="text-indigo-200" />
                                <h5 className="font-bold">AI Resume Score</h5>
                              </div>
                              <span className="text-2xl font-heading font-extrabold">84/100</span>
                            </div>
                            <p className="text-xs text-indigo-100 leading-relaxed">Your resume looks great! We found 3 areas where you can improve to reach a 90+ score.</p>
                            <button className="w-full py-3 bg-white text-indigo-600 rounded-xl font-bold text-xs hover:bg-indigo-50 transition-all">Analyze Resume</button>
                          </div>
                        </div>

                        <div className="bg-slate-800 rounded-[32px] overflow-hidden min-h-[500px] flex items-center justify-center shadow-2xl relative group">
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                            <button className="px-6 py-3 bg-white text-primary rounded-xl font-bold text-sm flex items-center gap-2 shadow-xl"><ExternalLink size={18} /> Full Screen Preview</button>
                          </div>
                          <div className="text-center text-slate-500 space-y-2">
                            <FileText size={48} className="mx-auto mb-4 opacity-20" />
                            <p className="font-medium">Resume Preview Panel</p>
                            <p className="text-xs opacity-50">(PDF Embed Mockup)</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

const InputGroup = ({ label, placeholder, icon, disabled, type = "text", options = [] }) => (
  <div className="space-y-1.5">
    <label className="text-sm font-bold text-slate-700 ml-1">{label}</label>
    <div className="relative">
      {icon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">{icon}</div>}
      {type === "select" ? (
        <select 
          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none appearance-none"
        >
          {options.map(opt => <option key={opt}>{opt}</option>)}
        </select>
      ) : (
        <input 
          type={type}
          placeholder={placeholder}
          disabled={disabled}
          className={`w-full ${icon ? 'pl-11' : 'px-4'} pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none transition-all ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        />
      )}
    </div>
  </div>
);

export default Profile;
