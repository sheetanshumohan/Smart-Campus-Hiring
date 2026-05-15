import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import dashboardMockup from '../assets/dashboard-mockup.png';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-50 rounded-full blur-3xl -z-10 opacity-60" />
      <div className="absolute bottom-[10%] left-[-5%] w-[400px] h-[400px] bg-blue-50 rounded-full blur-3xl -z-10 opacity-60" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <div className="space-y-8 animate-in fade-in slide-in-from-left duration-700">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-accent text-sm font-semibold">
            <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
            🚀 AI-Powered Campus Recruitment
          </div>
          
          <h1 className="text-5xl lg:text-6xl font-heading font-extrabold text-primary leading-[1.1]">
            Connect Top Talent with <span className="text-accent">Dream Careers</span>
          </h1>
          
          <p className="text-xl text-slate-600 max-w-xl leading-relaxed">
            AI-driven placement platform for colleges. Resume matching, mock interviews, skill assessments — all in one place.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Link to="/register" className="px-8 py-4 bg-accent text-white rounded-lg font-bold flex items-center gap-2 hover:bg-indigo-600 transition-all shadow-xl shadow-indigo-200 group">
              I'm a Student <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/register" className="px-8 py-4 bg-white text-primary border-2 border-slate-100 rounded-lg font-bold hover:border-accent hover:text-accent transition-all">
              I'm a Recruiter →
            </Link>
          </div>

          <div className="pt-8 flex items-center gap-8 border-t border-slate-100">
            <div className="space-y-1">
              <p className="text-2xl font-bold text-primary">500+</p>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Companies</p>
            </div>
            <div className="w-px h-10 bg-slate-100" />
            <div className="space-y-1">
              <p className="text-2xl font-bold text-primary">10,000+</p>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Students</p>
            </div>
            <div className="w-px h-10 bg-slate-100" />
            <div className="space-y-1">
              <p className="text-2xl font-bold text-primary">95%</p>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Placement Rate</p>
            </div>
          </div>
        </div>

        {/* Right Content - Mockup */}
        <div className="relative animate-in fade-in zoom-in duration-1000 delay-200">
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-8 border-white/50 backdrop-blur-sm">
            <img 
              src={dashboardMockup} 
              alt="CampusHire Dashboard Mockup" 
              className="w-full h-auto object-cover"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent/10 rounded-full blur-2xl -z-0" />
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl -z-0" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
