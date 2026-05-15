import React, { useState, useEffect, useRef } from 'react';
import { 
  Building2, 
  MapPin, 
  Globe, 
  Mail, 
  Phone, 
  ExternalLink,
  MessageCircle,
  Share2,
  Code,
  Play,
  Upload, 
  X, 
  Check, 
  AlertTriangle,
  Plus,
  Eye,
  Save,
  Trophy,
  Users,
  Target,
  Image as ImageIcon,
  Heart,
  Briefcase,
  ChevronRight,
  TrendingUp,
  Award,
  GripVertical
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import RecruiterSidebar from '../../components/dashboard/RecruiterSidebar';
import TopBar from '../../components/dashboard/TopBar';
import './CompanyProfile.css';

const CompanyProfile = () => {
  const [unsavedChanges, setUnsavedChanges] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [logo, setLogo] = useState('https://ui-avatars.com/api/?name=Google&background=10b981&color=fff&size=120');
  
  // Form State
  const [profile, setProfile] = useState({
    name: 'Google India',
    type: 'MNC',
    industry: 'Technology & Internet',
    size: '5000+',
    founded: '1998',
    hq: 'Mountain View, California',
    website: 'https://google.com',
    cin: '',
    description: 'Our mission is to organize the world’s information and make it universally accessible and useful...',
    whyJoin: 'Work on products used by billions, solve complex problems, and grow with the best minds in tech.',
    specializations: ['Search', 'Cloud Computing', 'AI/ML', 'Android', 'Ads'],
    hrEmail: 'hiring@google.com',
    hrPhone: '9876543210',
    recruiterName: 'Sarah Chen',
    recruiterDesignation: 'Senior HR Specialist',
    address: 'Signature Towers, Sector 15',
    city: 'Gurgaon',
    state: 'Haryana',
    pincode: '122001',
    social: {
      linkedin: 'linkedin.com/company/google',
      twitter: '@google',
      facebook: '',
      github: 'github.com/google',
      youtube: 'https://www.youtube.com/watch?v=nNpvWnUuPkE'
    },
    perks: ['Health Insurance', 'WFH', 'Annual Bonus', 'ESOPs', 'Free Meals', 'Cab/Transport'],
    officeLocations: ['Bangalore', 'Gurgaon', 'Hyderabad', 'Mumbai'],
    hiring: {
      gradYears: ['2025', '2026'],
      branches: ['CS', 'IT', 'ECE'],
      minCgpa: 8.0,
      backlogs: 'No',
      preferredColleges: ['IITs', 'NITs', 'BITS']
    },
    gallery: []
  });

  const [gallery, setGallery] = useState([]);
  const fileInputRef = useRef(null);

  const [specInput, setSpecInput] = useState('');
  const [cityInput, setCityInput] = useState('');
  const [collegeInput, setCollegeInput] = useState('');
  const [dragOverIndex, setDragOverIndex] = useState(null);

  // Calculate Completeness
  const calculateCompleteness = () => {
    let total = 20; // Estimated total key fields
    let filled = 0;
    if (profile.name) filled++;
    if (profile.description) filled++;
    if (profile.hrEmail) filled++;
    if (profile.social.linkedin) filled++;
    if (profile.perks.length > 0) filled++;
    // Simple mock logic
    return Math.min(Math.floor((filled / total) * 100) + 60, 100);
  };

  const completeness = calculateCompleteness();

  const handleFieldChange = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
    setUnsavedChanges(true);
  };

  const handleSocialChange = (field, value) => {
    setProfile(prev => ({ ...prev, social: { ...prev.social, [field]: value } }));
    setUnsavedChanges(true);
  };

  const handleHiringChange = (field, value) => {
    setProfile(prev => ({ ...prev, hiring: { ...prev.hiring, [field]: value } }));
    setUnsavedChanges(true);
  };

  const toggleTag = (field, tag) => {
    const tags = profile[field];
    if (tags.includes(tag)) {
      handleFieldChange(field, tags.filter(t => t !== tag));
    } else {
      handleFieldChange(field, [...tags, tag]);
    }
  };

  const addTag = (field, input, setInput) => {
    if (input.trim() && !profile[field].includes(input.trim())) {
      handleFieldChange(field, [...profile[field], input.trim()]);
      setInput('');
    }
  };

  const handleSave = () => {
    setUnsavedChanges(false);
    toast.success('Company profile saved successfully!');
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (gallery.length + files.length > 6) {
      toast.error('Maximum 6 images allowed');
      return;
    }

    const newImages = [];
    files.forEach(file => {
      if (!['image/jpeg', 'image/png'].includes(file.type)) {
        toast.error(`Only JPG and PNG allowed: ${file.name}`);
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        toast.error(`File too large (Max 2MB): ${file.name}`);
        return;
      }
      newImages.push({
        id: Math.random().toString(36).substr(2, 9),
        url: URL.createObjectURL(file),
        file
      });
    });

    if (newImages.length > 0) {
      setGallery(prev => [...prev, ...newImages]);
      setUnsavedChanges(true);
    }
  };

  const removeImage = (id) => {
    setGallery(prev => prev.filter(img => img.id !== id));
    setUnsavedChanges(true);
  };

  const onDragStart = (e, index) => {
    e.dataTransfer.setData('draggedIndex', index);
  };

  const onDragOver = (e) => {
    e.preventDefault();
  };

  const onDrop = (e, dropIndex) => {
    const draggedIndex = e.dataTransfer.getData('draggedIndex');
    if (draggedIndex === "") return;
    
    const newGallery = [...gallery];
    const draggedItem = newGallery[draggedIndex];
    newGallery.splice(draggedIndex, 1);
    newGallery.splice(dropIndex, 0, draggedItem);
    setGallery(newGallery);
    setUnsavedChanges(true);
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <RecruiterSidebar />
      
      <main className="flex-1 ml-64 flex flex-col h-full relative">
        <TopBar userName="Sarah" companyName="Google" hasUnsavedChanges={unsavedChanges} />
        
        <div className="flex-1 overflow-y-auto cp-container custom-scrollbar">
          
          <header className="cp-header">
            <h1 className="text-3xl font-black text-slate-900">Company Profile</h1>
            <div className="flex gap-4">
              <button onClick={() => setShowPreview(true)} className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-all">
                <Eye size={18} /> Preview as Student
              </button>
              <button onClick={handleSave} className="flex items-center gap-2 px-6 py-2.5 bg-emerald-500 text-white font-bold rounded-xl hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-100">
                <Save size={18} /> Save All Changes
              </button>
            </div>
          </header>

          {completeness < 100 && (
            <div className="cp-incomplete-banner">
              <div className="flex items-start justify-between">
                <div className="flex gap-3">
                  <div className="bg-amber-100 p-2 rounded-lg text-amber-600">
                    <AlertTriangle size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-amber-900">Your profile is {completeness}% complete</h3>
                    <p className="text-sm text-amber-700">A complete profile gets 3x more applicants by building trust with students.</p>
                  </div>
                </div>
                <button className="text-amber-400 hover:text-amber-600"><X size={20} /></button>
              </div>
              <div className="cp-progress-container">
                <div className="cp-progress-bar">
                  <div className="cp-progress-fill" style={{ width: `${completeness}%` }} />
                </div>
                <div className="cp-missing-chips">
                  {['Add Social Links', 'Upload Team Photos', 'Add Hiring Preferences'].map(chip => (
                    <span key={chip} className="cp-missing-chip">{chip}</span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SECTION 1: Company Identity */}
          <section className="cp-section">
            <h2 className="cp-section-title"><Building2 className="text-emerald-500" /> Company Identity</h2>
            <div className="cp-identity-layout">
              <div className="flex flex-col items-center gap-3">
                <div className="cp-logo-upload">
                  <img src={logo} alt="Logo" className="cp-logo-preview" />
                  <div className="cp-logo-overlay"><Upload size={20} /></div>
                </div>
                <button className="text-xs font-bold text-rose-500 hover:underline">Remove Logo</button>
              </div>
              
              <div className="flex-1 grid grid-cols-2 gap-x-8 gap-y-4">
                <div className="cp-form-group">
                  <label className="cp-label">Company Name</label>
                  <input type="text" className="cp-input" value={profile.name} onChange={e => handleFieldChange('name', e.target.value)} />
                </div>
                <div className="cp-form-group">
                  <label className="cp-label">Company Type</label>
                  <select className="cp-select" value={profile.type} onChange={e => handleFieldChange('type', e.target.value)}>
                    <option>Private</option>
                    <option>Public</option>
                    <option>MNC</option>
                    <option>Startup</option>
                    <option>Government</option>
                  </select>
                </div>
                <div className="cp-form-group">
                  <label className="cp-label">Industry</label>
                  <select className="cp-select" value={profile.industry} onChange={e => handleFieldChange('industry', e.target.value)}>
                    <option>Technology & Internet</option>
                    <option>Finance</option>
                    <option>Healthcare</option>
                    <option>Manufacturing</option>
                    <option>E-commerce</option>
                  </select>
                </div>
                <div className="cp-form-group">
                  <label className="cp-label">Company Size</label>
                  <select className="cp-select" value={profile.size} onChange={e => handleFieldChange('size', e.target.value)}>
                    <option>1–50</option>
                    <option>51–200</option>
                    <option>201–1000</option>
                    <option>1001–5000</option>
                    <option>5000+</option>
                  </select>
                </div>
                <div className="cp-form-group">
                  <label className="cp-label">Founded Year</label>
                  <input type="text" className="cp-input" value={profile.founded} onChange={e => handleFieldChange('founded', e.target.value)} />
                </div>
                <div className="cp-form-group">
                  <label className="cp-label">Headquarters Location</label>
                  <input type="text" className="cp-input" value={profile.hq} onChange={e => handleFieldChange('hq', e.target.value)} />
                </div>
                <div className="cp-form-group">
                  <label className="cp-label">Company Website URL</label>
                  <div className="relative">
                    <Globe size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="text" className="cp-input cp-input-with-icon" value={profile.website} onChange={e => handleFieldChange('website', e.target.value)} />
                  </div>
                </div>
                <div className="cp-form-group">
                  <label className="cp-label">CIN Number (Optional)</label>
                  <input type="text" className="cp-input" placeholder="L12345KA2020PLC123456" value={profile.cin} onChange={e => handleFieldChange('cin', e.target.value)} />
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: About */}
          <section className="cp-section">
            <h2 className="cp-section-title"><Target className="text-emerald-500" /> About</h2>
            <div className="space-y-6">
              <div className="cp-form-group">
                <div className="flex justify-between mb-2">
                  <label className="cp-label">Company Description</label>
                  <span className="text-[10px] font-bold text-slate-400">{profile.description.length}/2000</span>
                </div>
                <textarea className="cp-textarea min-h-[120px]" value={profile.description} onChange={e => handleFieldChange('description', e.target.value)} />
              </div>
              <div className="cp-form-group">
                <div className="flex justify-between mb-2">
                  <label className="cp-label">Why Join Us?</label>
                  <span className="text-[10px] font-bold text-slate-400">{profile.whyJoin.length}/500</span>
                </div>
                <textarea className="cp-textarea min-h-[80px]" value={profile.whyJoin} onChange={e => handleFieldChange('whyJoin', e.target.value)} />
              </div>
              <div className="cp-form-group">
                <label className="cp-label">Specializations</label>
                <div className="cp-tag-container">
                  {profile.specializations.map(tag => (
                    <span key={tag} className="cp-tag">
                      {tag} <X size={12} className="cursor-pointer hover:text-rose-500" onClick={() => toggleTag('specializations', tag)} />
                    </span>
                  ))}
                  <input 
                    type="text" 
                    placeholder="Type and press Enter..." 
                    className="flex-1 bg-transparent border-none outline-none text-xs font-bold min-w-[120px]"
                    value={specInput}
                    onChange={e => setSpecInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && addTag('specializations', specInput, setSpecInput)}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: Contact */}
          <section className="cp-section">
            <h2 className="cp-section-title"><Mail className="text-emerald-500" /> Contact Information</h2>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="cp-form-group">
                  <label className="cp-label">HR Email</label>
                  <input type="email" className="cp-input" value={profile.hrEmail} onChange={e => handleFieldChange('hrEmail', e.target.value)} />
                </div>
                <div className="cp-form-group">
                  <label className="cp-label">HR Phone</label>
                  <div className="flex gap-2">
                    <span className="px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold">+91</span>
                    <input type="text" className="cp-input flex-1" value={profile.hrPhone} onChange={e => handleFieldChange('hrPhone', e.target.value)} />
                  </div>
                </div>
                <div className="cp-form-group">
                  <label className="cp-label">Recruiter Name</label>
                  <input type="text" className="cp-input" value={profile.recruiterName} onChange={e => handleFieldChange('recruiterName', e.target.value)} />
                </div>
                <div className="cp-form-group">
                  <label className="cp-label">Recruiter Designation</label>
                  <input type="text" className="cp-input" value={profile.recruiterDesignation} onChange={e => handleFieldChange('recruiterDesignation', e.target.value)} />
                </div>
              </div>
              <div className="space-y-4">
                <div className="cp-form-group">
                  <label className="cp-label">Full Address</label>
                  <textarea className="cp-textarea min-h-[100px]" value={profile.address} onChange={e => handleFieldChange('address', e.target.value)} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="cp-form-group">
                    <label className="cp-label">City</label>
                    <input type="text" className="cp-input" value={profile.city} onChange={e => handleFieldChange('city', e.target.value)} />
                  </div>
                  <div className="cp-form-group">
                    <label className="cp-label">Pincode</label>
                    <input type="text" className="cp-input" value={profile.pincode} onChange={e => handleFieldChange('pincode', e.target.value)} />
                  </div>
                </div>
                <div className="cp-form-group">
                  <label className="cp-label">State</label>
                  <select className="cp-select" value={profile.state} onChange={e => handleFieldChange('state', e.target.value)}>
                    <option>Haryana</option>
                    <option>Karnataka</option>
                    <option>Maharashtra</option>
                    <option>Telangana</option>
                  </select>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 4: Social Links */}
          <section className="cp-section">
            <h2 className="cp-section-title"><ExternalLink className="text-emerald-500" /> Social Links</h2>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                {[
                  { id: 'linkedin', icon: <ExternalLink size={18} />, label: 'LinkedIn', color: 'text-blue-600' },
                  { id: 'twitter', icon: <MessageCircle size={18} />, label: 'Twitter', color: 'text-sky-500' },
                  { id: 'facebook', icon: <Share2 size={18} />, label: 'Facebook', color: 'text-blue-700' },
                  { id: 'github', icon: <Code size={18} />, label: 'GitHub', color: 'text-slate-900' }
                ].map(social => (
                  <div key={social.id} className="cp-form-group">
                    <label className="cp-label">{social.label}</label>
                    <div className="relative">
                      <div className={`absolute left-3 top-1/2 -translate-y-1/2 ${social.color}`}>{social.icon}</div>
                      <input type="text" className="cp-input cp-input-with-icon" value={profile.social[social.id]} onChange={e => handleSocialChange(social.id, e.target.value)} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                <div className="cp-form-group">
                  <label className="cp-label">YouTube Intro Video</label>
                  <div className="relative">
                    <Play size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-rose-500" />
                    <input type="text" className="cp-input cp-input-with-icon" placeholder="https://youtube.com/watch?v=..." value={profile.social.youtube} onChange={e => handleSocialChange('youtube', e.target.value)} />
                  </div>
                </div>
                {profile.social.youtube && (
                  <div className="aspect-video bg-slate-100 rounded-2xl border border-slate-200 overflow-hidden flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-slate-900/40 flex flex-col items-center justify-center text-white p-4 text-center">
                      <Play size={48} className="mb-2" />
                      <p className="font-bold text-xs">Video Preview Embedded</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* SECTION 5: Perks & Culture */}
          <section className="cp-section">
            <h2 className="cp-section-title"><Heart className="text-emerald-500" /> Perks & Culture</h2>
            <div className="grid grid-cols-2 gap-12">
              <div>
                <label className="cp-label mb-4">Employee Benefits</label>
                <div className="cp-perks-grid">
                  {[
                    'Health Insurance', 'WFH', 'Annual Bonus', 'ESOPs', 
                    'Paid Leaves', 'Flexible Hours', 'Learning Budget', 
                    'Free Meals', 'Cab/Transport', '5-Day Work Week'
                  ].map(perk => {
                    const isSelected = profile.perks.includes(perk);
                    return (
                      <div 
                        key={perk} 
                        className={`cp-perk-card ${isSelected ? 'selected' : ''}`}
                        onClick={() => {
                          const newPerks = isSelected ? profile.perks.filter(p => p !== perk) : [...profile.perks, perk];
                          handleFieldChange('perks', newPerks);
                        }}
                      >
                        <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${isSelected ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-200 bg-white'}`}>
                          {isSelected && <Check size={12} />}
                        </div>
                        <span className="text-xs font-bold text-slate-700">{perk}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div>
                <div className="cp-form-group">
                  <label className="cp-label">Office Locations</label>
                  <div className="cp-tag-container">
                    {profile.officeLocations.map(tag => (
                      <span key={tag} className="cp-tag">
                        {tag} <X size={12} className="cursor-pointer hover:text-rose-500" onClick={() => toggleTag('officeLocations', tag)} />
                      </span>
                    ))}
                    <input 
                      type="text" 
                      placeholder="Add City..." 
                      className="flex-1 bg-transparent border-none outline-none text-xs font-bold"
                      value={cityInput}
                      onChange={e => setCityInput(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && addTag('officeLocations', cityInput, setCityInput)}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 6: Hiring Preferences */}
          <section className="cp-section">
            <h2 className="cp-section-title"><TrendingUp className="text-emerald-500" /> Hiring Preferences</h2>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <label className="cp-label mb-3">Preferred Graduation Years</label>
                  <div className="flex gap-4">
                    {['2025', '2026', '2027'].map(year => (
                      <label key={year} className="flex items-center gap-2 cursor-pointer group">
                        <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${profile.hiring.gradYears.includes(year) ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-200 bg-white'}`}
                          onClick={() => {
                            const current = profile.hiring.gradYears;
                            const next = current.includes(year) ? current.filter(y => y !== year) : [...current, year];
                            handleHiringChange('gradYears', next);
                          }}
                        >
                          {profile.hiring.gradYears.includes(year) && <Check size={12} />}
                        </div>
                        <span className="text-sm font-bold text-slate-600">{year}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="cp-label mb-3">Preferred Branches</label>
                  <div className="flex flex-wrap gap-4">
                    {['CS', 'IT', 'ECE', 'EEE', 'Mech', 'Civil', 'All'].map(branch => (
                      <label key={branch} className="flex items-center gap-2 cursor-pointer">
                        <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${profile.hiring.branches.includes(branch) ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-200 bg-white'}`}
                          onClick={() => {
                            const current = profile.hiring.branches;
                            const next = current.includes(branch) ? current.filter(b => b !== branch) : [...current, branch];
                            handleHiringChange('branches', next);
                          }}
                        >
                          {profile.hiring.branches.includes(branch) && <Check size={12} />}
                        </div>
                        <span className="text-sm font-bold text-slate-600">{branch}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="cp-form-group">
                    <label className="cp-label">Minimum CGPA</label>
                    <input type="number" step="0.1" className="cp-input" value={profile.hiring.minCgpa} onChange={e => handleHiringChange('minCgpa', e.target.value)} />
                  </div>
                  <div className="cp-form-group">
                    <label className="cp-label">Backlogs Accepted</label>
                    <div className="cp-toggle">
                      {['Yes', 'No'].map(v => (
                        <button key={v} onClick={() => handleHiringChange('backlogs', v)} className={`cp-toggle-btn ${profile.hiring.backlogs === v ? 'active' : ''}`}>{v}</button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="cp-form-group">
                  <label className="cp-label">Preferred Colleges</label>
                  <div className="cp-tag-container">
                    {profile.hiring.preferredColleges.map(tag => (
                      <span key={tag} className="cp-tag">
                        {tag} <X size={12} className="cursor-pointer hover:text-rose-500" onClick={() => {
                          const next = profile.hiring.preferredColleges.filter(t => t !== tag);
                          handleHiringChange('preferredColleges', next);
                        }} />
                      </span>
                    ))}
                    <input 
                      type="text" 
                      placeholder="Add College (empty = all)..." 
                      className="flex-1 bg-transparent border-none outline-none text-xs font-bold"
                      value={collegeInput}
                      onChange={e => setCollegeInput(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && {
                        // Custom logic for nested field
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 7: Gallery */}
          <section className="cp-section">
            <div className="flex justify-between items-center mb-6">
              <h2 className="cp-section-title mb-0">
                <ImageIcon className="text-emerald-500" /> Company Gallery 
                <span className="text-slate-400 text-sm font-normal ml-2">(optional)</span>
              </h2>
              <div className="text-xs font-black text-slate-400 uppercase tracking-widest">
                {gallery.length} / 6 images uploaded
              </div>
            </div>

            <div className="cp-gallery-grid-v2">
              {[0, 1, 2, 3, 4, 5].map(i => {
                const img = gallery[i];
                return (
                  <div 
                    key={img?.id || `empty-${i}`} 
                    className={`cp-gallery-box ${!img ? 'empty' : 'filled'} ${dragOverIndex === i ? 'drag-over' : ''}`}
                    onDragOver={onDragOver}
                    onDrop={(e) => { setDragOverIndex(null); onDrop(e, i); }}
                    draggable={!!img}
                    onDragStart={(e) => onDragStart(e, i)}
                    onDragEnter={() => !img && setDragOverIndex(i)}
                    onDragLeave={() => setDragOverIndex(null)}
                  >
                    {img ? (
                      <>
                        <img src={img.url} alt="Gallery" className="cp-gallery-img" />
                        <div className="cp-gallery-handle"><GripVertical size={16} /></div>
                        <button 
                          className="cp-gallery-delete-v2"
                          onClick={(e) => { e.stopPropagation(); removeImage(img.id); }}
                        >
                          <X size={14} />
                        </button>
                        {i === 0 && <span className="cp-gallery-badge">Cover Photo</span>}
                        <div className="cp-gallery-overlay-v2" />
                      </>
                    ) : (
                      <label className="cp-gallery-upload-label">
                        <input 
                          type="file" 
                          multiple 
                          accept="image/jpeg,image/png" 
                          className="hidden" 
                          onChange={handleImageUpload}
                        />
                        <Plus size={24} className="mb-2" />
                        <span className="text-[10px] font-black uppercase">Upload Image</span>
                      </label>
                    )}
                  </div>
                );
              })}
            </div>
            <p className="mt-6 text-[11px] font-bold text-slate-400 text-center">
              Max 6 images · JPG or PNG · 2MB each · Drag boxes to reorder
            </p>
          </section>

        </div>

        {/* Sticky Footer */}
        <footer className="cp-footer">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-400">Last saved: 12 mins ago</span>
            {unsavedChanges && (
              <div className="flex items-center gap-1.5 text-amber-500 animate-pulse">
                <div className="w-2 h-2 rounded-full bg-current" />
                <span className="text-[10px] font-black uppercase tracking-tighter">Unsaved Changes</span>
              </div>
            )}
          </div>
          <button onClick={handleSave} className="px-8 py-3 bg-emerald-500 text-white font-black rounded-xl hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-100 flex items-center gap-2">
            <Save size={18} /> Save All Changes
          </button>
        </footer>

        {/* Student Preview Modal */}
        <AnimatePresence>
          {showPreview && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="cp-preview-modal custom-scrollbar"
            >
              <button onClick={() => setShowPreview(false)} className="cp-preview-close p-3 bg-slate-900 text-white rounded-2xl hover:scale-110 transition-all">
                <X size={24} />
              </button>
              
              <div className="max-w-4xl mx-auto">
                <div className="h-48 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-[40px] mb-[-48px]" />
                <div className="px-12">
                  <div className="flex items-end gap-6 mb-8">
                    <div className="w-32 h-32 bg-white rounded-[32px] p-2 shadow-xl border border-slate-100 relative z-10 overflow-hidden">
                      <img src={logo} alt="Logo" className="w-full h-full object-contain" />
                    </div>
                    <div className="pb-4">
                      <h1 className="text-4xl font-black text-slate-900 mb-1">{profile.name}</h1>
                      <div className="flex items-center gap-3 text-slate-500 font-bold text-sm">
                        <span className="flex items-center gap-1"><MapPin size={14} /> {profile.hq}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1"><Globe size={14} /> {profile.website}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-12">
                    <div className="col-span-2 space-y-12">
                      <section>
                        <h3 className="text-xl font-black text-slate-900 mb-4">About the Company</h3>
                        <p className="text-slate-600 leading-relaxed">{profile.description}</p>
                      </section>
                      <section>
                        <h3 className="text-xl font-black text-slate-900 mb-4">Why Join Us?</h3>
                        <p className="text-slate-600 leading-relaxed">{profile.whyJoin}</p>
                      </section>
                      <section>
                        <h3 className="text-xl font-black text-slate-900 mb-4">Culture & Gallery</h3>
                        <div className="grid grid-cols-2 gap-4">
                          {[1, 2, 3, 4].map(i => (
                            <div key={i} className="aspect-video bg-slate-100 rounded-3xl border border-slate-200 overflow-hidden flex items-center justify-center text-slate-300">
                              <ImageIcon size={32} />
                            </div>
                          ))}
                        </div>
                      </section>
                    </div>
                    
                    <div className="space-y-8">
                      <div className="bg-slate-50 border border-slate-100 rounded-[32px] p-6">
                        <h4 className="font-black text-slate-900 mb-4 uppercase text-xs tracking-widest">Company Perks</h4>
                        <div className="space-y-3">
                          {profile.perks.map(perk => (
                            <div key={perk} className="flex items-center gap-2 text-sm font-bold text-slate-600">
                              <div className="w-2 h-2 rounded-full bg-emerald-500" /> {perk}
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="bg-slate-50 border border-slate-100 rounded-[32px] p-6">
                        <h4 className="font-black text-slate-900 mb-4 uppercase text-xs tracking-widest">Hiring Pulse</h4>
                        <div className="space-y-4">
                          <div>
                            <span className="block text-[10px] font-black text-slate-400 uppercase mb-1">Target Batches</span>
                            <div className="flex gap-2">
                              {profile.hiring.gradYears.map(y => <span key={y} className="px-2 py-1 bg-white border border-slate-200 rounded-md text-xs font-bold">{y}</span>)}
                            </div>
                          </div>
                          <div>
                            <span className="block text-[10px] font-black text-slate-400 uppercase mb-1">Min CGPA</span>
                            <span className="text-lg font-black text-emerald-600">{profile.hiring.minCgpa}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </main>
    </div>
  );
};

export default CompanyProfile;
