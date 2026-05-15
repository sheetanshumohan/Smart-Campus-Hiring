import { GraduationCap, Mail, Phone, MapPin } from 'lucide-react';
const Footer = () => {
  return (
    <footer className="bg-slate-50 pt-20 pb-10 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Logo & About */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-accent p-1.5 rounded-lg">
                <GraduationCap className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-heading font-bold text-primary tracking-tight">CampusHire</span>
            </div>
            <p className="text-slate-500 leading-relaxed">
              Empowering the next generation of professionals through AI-driven skill matching and assessment platforms.
            </p>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-slate-500 text-sm">
                <Mail size={16} className="text-accent" />
                <span>contact@campushire.ai</span>
              </div>
              <div className="flex items-center gap-3 text-slate-500 text-sm">
                <Phone size={16} className="text-accent" />
                <span>+1 (555) 000-1234</span>
              </div>
              <div className="flex items-center gap-3 text-slate-500 text-sm">
                <MapPin size={16} className="text-accent" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-primary">Platform</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-500 hover:text-accent transition-colors">AI Resume Match</a></li>
              <li><a href="#" className="text-slate-500 hover:text-accent transition-colors">Skill Assessments</a></li>
              <li><a href="#" className="text-slate-500 hover:text-accent transition-colors">Mock Interviews</a></li>
              <li><a href="#" className="text-slate-500 hover:text-accent transition-colors">Coding Challenges</a></li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-primary">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-500 hover:text-accent transition-colors">About Us</a></li>
              <li><a href="#" className="text-slate-500 hover:text-accent transition-colors">Careers</a></li>
              <li><a href="#" className="text-slate-500 hover:text-accent transition-colors">Success Stories</a></li>
              <li><a href="#" className="text-slate-500 hover:text-accent transition-colors">Blog</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-primary">Support</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-500 hover:text-accent transition-colors">Help Center</a></li>
              <li><a href="#" className="text-slate-500 hover:text-accent transition-colors">Contact Support</a></li>
              <li><a href="#" className="text-slate-500 hover:text-accent transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-slate-500 hover:text-accent transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm">
            © 2026 CampusHire Inc. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-slate-400 text-sm hover:text-primary">Cookie Policy</a>
            <a href="#" className="text-slate-400 text-sm hover:text-primary">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
