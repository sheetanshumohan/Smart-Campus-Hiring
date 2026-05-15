import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  GraduationCap, 
  Building2, 
  Check, 
  ChevronRight, 
  ChevronLeft, 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  User, 
  School, 
  Calendar, 
  Briefcase,
  Users,
  Building
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

// --- Validation Schemas ---

const step2StudentSchema = z.object({
  fullName: z.string().min(2, 'Name is too short'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
  collegeName: z.string().min(2, 'Select your college'),
  graduationYear: z.string().min(4, 'Select graduation year'),
  branch: z.string().min(2, 'Select your branch'),
  studentId: z.string().min(2, 'Enter your roll number'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

const step2RecruiterSchema = z.object({
  fullName: z.string().min(2, 'Name is too short'),
  email: z.string().email('Invalid email address').refine(
    (email) => !email.endsWith('@gmail.com') && !email.endsWith('@yahoo.com'),
    { message: 'Please use your work email' }
  ),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
  companyName: z.string().min(2, 'Enter company name'),
  designation: z.string().min(2, 'Enter your designation'),
  companySize: z.string().min(1, 'Select company size'),
  industry: z.string().min(2, 'Select industry'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

const Register = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState(null); // 'student' or 'recruiter'
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(60);
  const [isVerifying, setIsVerifying] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    trigger,
    watch
  } = useForm({
    resolver: zodResolver(role === 'student' ? step2StudentSchema : step2RecruiterSchema),
    mode: 'onChange'
  });

  // OTP Timer logic
  useEffect(() => {
    let interval;
    if (step === 3 && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  const handleNext = async () => {
    if (step === 1) {
      if (!role) {
        toast.error('Please select a role to continue');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      const isStepValid = await trigger();
      if (isStepValid) {
        setStep(3);
        toast.success('Verification code sent to your email!');
      }
    }
  };

  const handleOtpChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    // Auto-focus next
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerify = async () => {
    if (otp.join('').length < 6) {
      toast.error('Please enter the full 6-digit code');
      return;
    }
    setIsVerifying(true);
    // Simulate API call
    setTimeout(() => {
      setIsVerifying(false);
      toast.success('Registration successful!');
      navigate('/'); // Redirect to dashboard normally, but using Home for now
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 py-20 font-body">
      
      {/* Brand */}
      <Link to="/" className="flex items-center gap-2 mb-8 group">
        <div className="bg-accent p-1.5 rounded-lg group-hover:scale-110 transition-transform">
          <GraduationCap className="text-white w-6 h-6" />
        </div>
        <span className="text-2xl font-heading font-bold text-primary tracking-tight">CampusHire</span>
      </Link>

      <div className="w-full max-w-[480px] bg-white rounded-[24px] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
        
        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-slate-100 flex">
          <div 
            className="h-full bg-accent transition-all duration-500" 
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        <div className="p-8 md:p-10">
          <p className="text-xs font-bold text-accent uppercase tracking-widest mb-2">Step {step} of 3</p>
          
          {/* STEP 1: ROLE SELECTION */}
          {step === 1 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="space-y-2">
                <h1 className="text-3xl font-heading font-extrabold text-primary">Join CampusHire</h1>
                <p className="text-slate-500">Select how you'll use the platform</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button 
                  onClick={() => setRole('student')}
                  className={`relative p-6 rounded-2xl border-2 transition-all text-left flex flex-col gap-3 group ${role === 'student' ? 'border-accent bg-indigo-50/30' : 'border-slate-100 hover:border-slate-200 bg-white'}`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${role === 'student' ? 'bg-accent text-white' : 'bg-slate-50 text-slate-400 group-hover:bg-slate-100'}`}>
                    <User size={24} />
                  </div>
                  {role === 'student' && (
                    <div className="absolute top-4 right-4 w-6 h-6 bg-accent rounded-full flex items-center justify-center shadow-lg shadow-indigo-200">
                      <Check className="text-white w-4 h-4" />
                    </div>
                  )}
                  <div>
                    <h3 className="font-bold text-primary">Student</h3>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">Apply for jobs, take assessments, build profile</p>
                  </div>
                </button>

                <button 
                  onClick={() => setRole('recruiter')}
                  className={`relative p-6 rounded-2xl border-2 transition-all text-left flex flex-col gap-3 group ${role === 'recruiter' ? 'border-accent bg-indigo-50/30' : 'border-slate-100 hover:border-slate-200 bg-white'}`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${role === 'recruiter' ? 'bg-accent text-white' : 'bg-slate-50 text-slate-400 group-hover:bg-slate-100'}`}>
                    <Building2 size={24} />
                  </div>
                  {role === 'recruiter' && (
                    <div className="absolute top-4 right-4 w-6 h-6 bg-accent rounded-full flex items-center justify-center shadow-lg shadow-indigo-200">
                      <Check className="text-white w-4 h-4" />
                    </div>
                  )}
                  <div>
                    <h3 className="font-bold text-primary">Recruiter</h3>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">Post jobs, evaluate candidates, schedule interviews</p>
                  </div>
                </button>
              </div>

              <div className="space-y-4">
                <button 
                  onClick={handleNext}
                  className="w-full py-4 bg-accent text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-600 transition-all shadow-xl shadow-indigo-100"
                >
                  Continue <ChevronRight size={20} />
                </button>
                <p className="text-center text-sm text-slate-500">
                  Already have an account? <Link to="/" className="font-bold text-accent hover:underline">Login</Link>
                </p>
              </div>
            </div>
          )}

          {/* STEP 2: BASIC INFO */}
          {step === 2 && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="space-y-2">
                <h2 className="text-2xl font-heading font-extrabold text-primary">Tell us about yourself</h2>
                <p className="text-slate-500">Please provide your {role} details</p>
              </div>

              <form className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input 
                      {...register('fullName')}
                      placeholder="John Doe"
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all outline-none"
                    />
                  </div>
                  {errors.fullName && <p className="text-danger text-xs ml-1">{errors.fullName.message}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 ml-1">
                    {role === 'student' ? 'Personal/College Email' : 'Work Email'}
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input 
                      {...register('email')}
                      placeholder={role === 'student' ? "john@university.edu" : "john@company.com"}
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all outline-none"
                    />
                  </div>
                  {errors.email && <p className="text-danger text-xs ml-1">{errors.email.message}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-700 ml-1">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                      <input 
                        {...register('password')}
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        className="w-full pl-11 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all outline-none"
                      />
                      <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-700 ml-1">Confirm</label>
                    <input 
                      {...register('confirmPassword')}
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all outline-none"
                    />
                  </div>
                </div>
                {(errors.password || errors.confirmPassword) && (
                  <p className="text-danger text-xs ml-1">{errors.password?.message || errors.confirmPassword?.message}</p>
                )}

                {role === 'student' ? (
                  <>
                    <div className="space-y-1.5">
                      <label className="text-sm font-bold text-slate-700 ml-1">College Name</label>
                      <div className="relative">
                        <School className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <select 
                          {...register('collegeName')}
                          className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent appearance-none outline-none"
                        >
                          <option value="">Select College</option>
                          <option value="IIT Delhi">IIT Delhi</option>
                          <option value="IIT Bombay">IIT Bombay</option>
                          <option value="NIT Trichy">NIT Trichy</option>
                          <option value="BITS Pilani">BITS Pilani</option>
                        </select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-sm font-bold text-slate-700 ml-1">Graduation Year</label>
                        <select 
                          {...register('graduationYear')}
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none"
                        >
                          <option value="">Year</option>
                          {[2024, 2025, 2026, 2027, 2028].map(y => (
                            <option key={y} value={y}>{y}</option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-sm font-bold text-slate-700 ml-1">Roll Number</label>
                        <input 
                          {...register('studentId')}
                          placeholder="2021CS012"
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all outline-none"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-bold text-slate-700 ml-1">Branch/Department</label>
                      <select 
                        {...register('branch')}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none"
                      >
                        <option value="">Select Branch</option>
                        <option value="CS">Computer Science</option>
                        <option value="IT">Information Technology</option>
                        <option value="ECE">Electronics</option>
                        <option value="ME">Mechanical</option>
                      </select>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-sm font-bold text-slate-700 ml-1">Company Name</label>
                        <div className="relative">
                          <Building className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                          <input 
                            {...register('companyName')}
                            placeholder="Google"
                            className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none"
                          />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-sm font-bold text-slate-700 ml-1">Designation</label>
                        <div className="relative">
                          <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                          <input 
                            {...register('designation')}
                            placeholder="HR Manager"
                            className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-sm font-bold text-slate-700 ml-1">Company Size</label>
                        <div className="relative">
                          <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                          <select 
                            {...register('companySize')}
                            className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent appearance-none outline-none"
                          >
                            <option value="">Size</option>
                            <option value="1-50">1-50</option>
                            <option value="51-200">51-200</option>
                            <option value="200-1000">200-1000</option>
                            <option value="1000+">1000+</option>
                          </select>
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-sm font-bold text-slate-700 ml-1">Industry</label>
                        <select 
                          {...register('industry')}
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none"
                        >
                          <option value="">Select Industry</option>
                          <option value="Tech">Technology</option>
                          <option value="Finance">Finance</option>
                          <option value="Healthcare">Healthcare</option>
                          <option value="Edu">Education</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}
              </form>

              <div className="flex gap-3 pt-4">
                <button 
                  onClick={() => setStep(1)}
                  className="px-6 py-4 border border-slate-200 text-slate-500 rounded-xl font-bold hover:bg-slate-50 transition-all flex items-center gap-2"
                >
                  <ChevronLeft size={20} /> Back
                </button>
                <button 
                  onClick={handleNext}
                  disabled={!isValid}
                  className="flex-1 py-4 bg-accent text-white rounded-xl font-bold hover:bg-indigo-600 transition-all shadow-xl shadow-indigo-100 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Create Account
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: VERIFICATION */}
          {step === 3 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 text-center">
              <div className="space-y-4">
                <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto">
                  <Mail className="text-accent w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-heading font-extrabold text-primary">Check your email</h2>
                  <p className="text-slate-500">
                    We've sent a 6-digit OTP to <span className="text-primary font-bold">{watch('email')}</span>
                  </p>
                </div>
              </div>

              <div className="flex justify-center gap-2 md:gap-4">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    id={`otp-${i}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    className="w-12 h-14 md:w-14 md:h-16 text-center text-2xl font-bold bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none"
                  />
                ))}
              </div>

              <div className="space-y-6">
                <button 
                  onClick={handleVerify}
                  disabled={isVerifying}
                  className="w-full py-4 bg-accent text-white rounded-xl font-bold hover:bg-indigo-600 transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isVerifying ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Verifying...
                    </>
                  ) : "Verify & Finish"}
                </button>
                
                <div className="text-sm">
                  {timer > 0 ? (
                    <p className="text-slate-500">Resend code in <span className="text-accent font-bold">{timer}s</span></p>
                  ) : (
                    <button 
                      onClick={() => {
                        setTimer(60);
                        toast.success('OTP Resent!');
                      }}
                      className="text-accent font-bold hover:underline"
                    >
                      Resend OTP
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Register;
