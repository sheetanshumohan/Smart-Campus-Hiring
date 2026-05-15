import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { X, Lock, Mail } from 'lucide-react';
import toast from 'react-hot-toast';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const LoginModal = ({ isOpen, onClose }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  if (!isOpen) return null;

  const onSubmit = async (data) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Login data:', data);
    toast.success('Successfully logged in!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-primary/40 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white w-full max-w-md rounded-[24px] shadow-2xl p-8 animate-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-400 hover:text-primary transition-colors"
        >
          <X size={20} />
        </button>

        <div className="text-center mb-8">
          <h3 className="text-2xl font-heading font-extrabold text-primary">Welcome Back</h3>
          <p className="text-slate-500 mt-2">Login to your CampusHire account</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input 
                {...register('email')}
                type="email"
                placeholder="name@university.edu"
                className={`w-full pl-11 pr-4 py-3 bg-slate-50 border ${errors.email ? 'border-danger' : 'border-slate-200'} rounded-input focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all`}
              />
            </div>
            {errors.email && <p className="text-danger text-xs font-medium ml-1">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input 
                {...register('password')}
                type="password"
                placeholder="••••••••"
                className={`w-full pl-11 pr-4 py-3 bg-slate-50 border ${errors.password ? 'border-danger' : 'border-slate-200'} rounded-input focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all`}
              />
            </div>
            {errors.password && <p className="text-danger text-xs font-medium ml-1">{errors.password.message}</p>}
          </div>

          <div className="flex items-center justify-between py-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-accent focus:ring-accent" />
              <span className="text-sm text-slate-500">Remember me</span>
            </label>
            <a href="#" className="text-sm font-bold text-accent hover:underline">Forgot password?</a>
          </div>

          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-accent text-white rounded-lg font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-600 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Logging in...
              </span>
            ) : "Login to Account"}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <p className="text-slate-500 text-sm">
            Don't have an account? <a href="#" className="font-bold text-accent hover:underline">Sign up for free</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
