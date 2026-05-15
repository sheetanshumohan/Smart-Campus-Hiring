import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  GraduationCap, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  CheckCircle2, 
  Search,
  Briefcase
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    setError('');
    
    // Simulate API call and role-based redirect
    setTimeout(() => {
      setIsLoading(false);
      const email = data.email.toLowerCase();
      
      if (email.includes('admin')) {
        toast.success('Welcome Admin!');
        navigate('/admin/dashboard');
      } else if (email.includes('recruiter')) {
        toast.success('Welcome Recruiter!');
        navigate('/recruiter/dashboard');
      } else if (email.includes('error')) {
        setError('Invalid credentials. Please check your email and password.');
        toast.error('Login failed');
      } else {
        toast.success('Welcome Student!');
        navigate('/student/dashboard');
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen flex font-body">
      {/* LEFT PANEL - Decorative */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-indigo-600 via-indigo-700 to-primary p-12 flex-col justify-between relative overflow-hidden text-white">
        {/* Background elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        
        <Link to="/" className="flex items-center gap-2 relative z-10">
          <div className="bg-white p-1.5 rounded-lg">
            <GraduationCap className="text-accent w-6 h-6" />
          </div>
          <span className="text-2xl font-heading font-bold tracking-tight">CampusHire</span>
        </Link>

        <div className="relative z-10 space-y-12">
          <h1 className="text-5xl font-heading font-extrabold leading-tight">
            "Your career journey <br /> starts here"
          </h1>
          
          <ul className="space-y-6">
            {[
              "AI-powered resume matching",
              "Real-time interview feedback",
              "Connect with top-tier companies"
            ].map((benefit, i) => (
              <li key={i} className="flex items-center gap-4 text-indigo-100 text-lg">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                  <CheckCircle2 size={16} className="text-white" />
                </div>
                {benefit}
              </li>
            ))}
          </ul>

          {/* Floating Card Mockup */}
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-2xl animate-in zoom-in duration-700 delay-300">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-sm uppercase tracking-wider text-indigo-200">Latest Jobs</h3>
              <Search size={16} className="text-indigo-200" />
            </div>
            <div className="space-y-3">
              {[
                { role: "Software Engineer", company: "Google", logo: "G" },
                { role: "Product Manager", company: "Meta", logo: "M" },
              ].map((job, i) => (
                <div key={i} className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/10">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center font-bold text-white">
                    {job.logo}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{job.role}</p>
                    <p className="text-xs text-indigo-200">{job.company}</p>
                  </div>
                  <div className="ml-auto">
                    <Briefcase size={14} className="text-accent" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 text-indigo-200 text-sm">
          © 2026 CampusHire Inc. All rights reserved.
        </div>
      </div>

      {/* RIGHT PANEL - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-right-4 duration-700">
          <div className="lg:hidden flex justify-center mb-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-accent p-1.5 rounded-lg">
                <GraduationCap className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-heading font-bold text-primary tracking-tight">CampusHire</span>
            </Link>
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-heading font-extrabold text-primary">Welcome back</h2>
            <p className="text-slate-500">Sign in to your CampusHire account</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input 
                  {...register('email')}
                  type="email"
                  placeholder="name@university.edu"
                  className={`w-full pl-11 pr-4 py-3 bg-slate-50 border ${errors.email ? 'border-danger' : 'border-slate-200'} rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all`}
                />
              </div>
              {errors.email && <p className="text-danger text-xs font-medium ml-1">{errors.email.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-700 ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input 
                  {...register('password')}
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className={`w-full pl-11 pr-10 py-3 bg-slate-50 border ${errors.password ? 'border-danger' : 'border-slate-200'} rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all`}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <p className="text-danger text-xs font-medium ml-1">{errors.password.message}</p>}
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-accent focus:ring-accent" />
                <span className="text-sm text-slate-500 group-hover:text-primary transition-colors">Remember me</span>
              </label>
              <Link to="/forgot-password" size="sm" className="text-sm font-bold text-accent hover:underline">Forgot Password?</Link>
            </div>

            {error && <p className="text-danger text-sm font-medium bg-red-50 p-3 rounded-lg border border-red-100">{error}</p>}

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-accent text-white rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-600 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Signing in...
                </span>
              ) : "Sign In"}
            </button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-100"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-slate-500 font-medium">or continue with</span>
              </div>
            </div>

            <button type="button" className="w-full py-3.5 px-4 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-slate-50 transition-all">
              <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
              Sign in with Google
            </button>

            <p className="text-center text-slate-500">
              Don't have an account? <Link to="/register" className="font-bold text-accent hover:underline">Register</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
