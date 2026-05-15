import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  GraduationCap, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowLeft, 
  CheckCircle2, 
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const emailSchema = z.object({
  email: z.string().email('Invalid email address'),
});

const passwordSchema = z.object({
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

const ForgotPassword = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(60);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, label: 'Weak', color: 'bg-slate-200' });
  const [passwordRules, setPasswordRules] = useState({
    length: false,
    uppercase: false,
    number: false,
    symbol: false,
  });

  const { register: registerEmail, handleSubmit: handleEmailSubmit, formState: { errors: emailErrors } } = useForm({
    resolver: zodResolver(emailSchema),
  });

  const { register: registerPass, handleSubmit: handlePassSubmit, formState: { errors: passErrors, isValid: isPassValid }, watch: watchPass } = useForm({
    resolver: zodResolver(passwordSchema),
    mode: 'onChange'
  });

  const passwordValue = watchPass('password') || '';

  // Password strength and rules logic
  useEffect(() => {
    const rules = {
      length: passwordValue.length >= 8,
      uppercase: /[A-Z]/.test(passwordValue),
      number: /[0-9]/.test(passwordValue),
      symbol: /[^A-Za-z0-9]/.test(passwordValue),
    };
    setPasswordRules(rules);

    const activeRules = Object.values(rules).filter(Boolean).length;
    let strength = { score: 0, label: 'Weak', color: 'bg-danger' };
    
    if (activeRules === 1) strength = { score: 25, label: 'Weak', color: 'bg-danger' };
    else if (activeRules === 2) strength = { score: 50, label: 'Fair', color: 'bg-warning' };
    else if (activeRules === 3) strength = { score: 75, label: 'Strong', color: 'bg-indigo-400' };
    else if (activeRules === 4) strength = { score: 100, label: 'Very Strong', color: 'bg-success' };
    
    if (passwordValue.length === 0) strength = { score: 0, label: 'Weak', color: 'bg-slate-200' };
    
    setPasswordStrength(strength);
  }, [passwordValue]);

  // OTP Timer logic
  useEffect(() => {
    let interval;
    if (step === 2 && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  const onEmailSubmit = (data) => {
    setEmail(data.email);
    setStep(2);
    toast.success('Reset code sent to your email!');
  };

  const onPasswordReset = (data) => {
    setStep(4); // Success state
    toast.success('Password reset successfully!');
  };

  const handleOtpChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 font-body">
      {/* Brand */}
      <Link to="/" className="flex items-center gap-2 mb-8 group">
        <div className="bg-accent p-1.5 rounded-lg group-hover:scale-110 transition-transform">
          <GraduationCap className="text-white w-6 h-6" />
        </div>
        <span className="text-2xl font-heading font-bold text-primary tracking-tight">CampusHire</span>
      </Link>

      <div className="w-full max-w-[420px] bg-white rounded-[24px] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden animate-in fade-in zoom-in duration-500">
        <div className="p-8 md:p-10">
          
          {/* STEP 1: ENTER EMAIL */}
          {step === 1 && (
            <div className="space-y-8">
              <div className="space-y-2 text-center">
                <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="text-accent w-8 h-8" />
                </div>
                <h1 className="text-2xl font-heading font-extrabold text-primary">Reset your password</h1>
                <p className="text-slate-500">Enter your email and we'll send you a link to reset your password.</p>
              </div>

              <form onSubmit={handleEmailSubmit(onEmailSubmit)} className="space-y-6">
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input 
                      {...registerEmail('email')}
                      type="email"
                      placeholder="name@university.edu"
                      className={`w-full pl-11 pr-4 py-3 bg-slate-50 border ${emailErrors.email ? 'border-danger' : 'border-slate-200'} rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all`}
                    />
                  </div>
                  {emailErrors.email && <p className="text-danger text-xs font-medium ml-1">{emailErrors.email.message}</p>}
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 bg-accent text-white rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-600 transition-all"
                >
                  Send Reset Link
                </button>
                
                <Link to="/login" className="flex items-center justify-center gap-2 text-sm font-bold text-slate-500 hover:text-accent transition-colors">
                  <ArrowLeft size={16} /> Back to login
                </Link>
              </form>
            </div>
          )}

          {/* STEP 2: OTP VERIFICATION */}
          {step === 2 && (
            <div className="space-y-8 text-center animate-in slide-in-from-right-4 duration-500">
              <div className="space-y-4">
                <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto">
                  <ShieldCheck className="text-accent w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-heading font-extrabold text-primary">Verify your email</h2>
                  <p className="text-slate-500">
                    Enter the 6-digit code sent to <br />
                    <span className="text-primary font-bold">{email}</span>
                  </p>
                </div>
              </div>

              <div className="flex justify-center gap-2">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    id={`otp-${i}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    className="w-12 h-14 text-center text-2xl font-bold bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none"
                  />
                ))}
              </div>

              <div className="space-y-6">
                <button 
                  onClick={() => setStep(3)}
                  disabled={otp.join('').length < 6}
                  className="w-full py-4 bg-accent text-white rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-600 transition-all disabled:opacity-50"
                >
                  Verify Code
                </button>
                
                <div className="text-sm">
                  {timer > 0 ? (
                    <p className="text-slate-500">Resend code in <span className="text-accent font-bold">{timer}s</span></p>
                  ) : (
                    <button 
                      onClick={() => setTimer(60)}
                      className="text-accent font-bold hover:underline"
                    >
                      Resend OTP
                    </button>
                  )}
                </div>

                <button 
                  onClick={() => setStep(1)}
                  className="text-sm font-bold text-slate-400 hover:text-slate-600"
                >
                  Change email address
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: NEW PASSWORD */}
          {step === 3 && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
              <div className="space-y-2 text-center">
                <h2 className="text-2xl font-heading font-extrabold text-primary">Set new password</h2>
                <p className="text-slate-500">Must be at least 8 characters long.</p>
              </div>

              <form onSubmit={handlePassSubmit(onPasswordReset)} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 ml-1">New Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input 
                      {...registerPass('password')}
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className={`w-full pl-11 pr-10 py-3 bg-slate-50 border ${passErrors.password ? 'border-danger' : 'border-slate-200'} rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all`}
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  
                  {/* Strength Meter */}
                  <div className="space-y-2 mt-3">
                    <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider">
                      <span className="text-slate-400">Strength:</span>
                      <span className={passwordStrength.color.replace('bg-', 'text-')}>{passwordStrength.label}</span>
                    </div>
                    <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ${passwordStrength.color}`}
                        style={{ width: `${passwordStrength.score}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Password Rules</p>
                  <div className="grid grid-cols-2 gap-y-2">
                    {[
                      { rule: '8+ characters', met: passwordRules.length },
                      { rule: '1 uppercase', met: passwordRules.uppercase },
                      { rule: '1 number', met: passwordRules.number },
                      { rule: '1 symbol', met: passwordRules.symbol },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        {item.met ? (
                          <CheckCircle2 size={12} className="text-success" />
                        ) : (
                          <div className="w-3 h-3 rounded-full border-2 border-slate-200" />
                        )}
                        <span className={`text-[11px] font-medium ${item.met ? 'text-slate-700' : 'text-slate-400'}`}>
                          {item.rule}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-slate-700 ml-1">Confirm Password</label>
                  <input 
                    {...registerPass('confirmPassword')}
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className={`w-full px-4 py-3 bg-slate-50 border ${passErrors.confirmPassword ? 'border-danger' : 'border-slate-200'} rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all`}
                  />
                  {passErrors.confirmPassword && <p className="text-danger text-xs font-medium ml-1">{passErrors.confirmPassword.message}</p>}
                </div>

                <button 
                  type="submit"
                  disabled={!isPassValid || passwordStrength.score < 75}
                  className="w-full py-4 bg-accent text-white rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-600 transition-all disabled:opacity-50"
                >
                  Reset Password
                </button>
              </form>
            </div>
          )}

          {/* STEP 4: SUCCESS */}
          {step === 4 && (
            <div className="space-y-8 text-center animate-in zoom-in duration-500">
              <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="text-success w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-heading font-extrabold text-primary">Password Reset!</h2>
                <p className="text-slate-500">Your password has been successfully updated. You can now log in with your new password.</p>
              </div>
              <Link 
                to="/login"
                className="w-full py-4 bg-primary text-white rounded-xl font-bold block shadow-lg shadow-slate-200 hover:bg-slate-800 transition-all"
              >
                Back to Login
              </Link>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
