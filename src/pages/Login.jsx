import React, { useState } from 'react';
import { ShieldCheck, Eye, EyeOff, Mail, Lock, ArrowRight, Loader2, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Login({ setCurrentPage }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState({ email: '', password: '' });

  const validate = () => {
    let isValid = true;
    const newErrors = { email: '', password: '' };

    if (!email) {
      newErrors.email = 'Email address is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    if (!password) {
      newErrors.password = 'Password is required';
      isValid = false;
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsLoading(true);
      // Simulate API call
      setTimeout(() => {
        setIsLoading(false);
        setIsSuccess(true);
        // Redirect to homepage after 1.5 seconds
        setTimeout(() => {
          setCurrentPage('home');
        }, 1500);
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-stretch">
      {/* Left Pane - Brand Info & Illustration (Gradient Background: #0F9D58 → #22C55E) */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#0F9D58] to-[#22C55E] relative flex-col justify-between p-16 overflow-hidden">
        
        {/* Header Branding */}
        <div className="flex items-center gap-2.5 z-10 cursor-pointer" onClick={() => setCurrentPage('home')}>
          <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-white shadow-lg">
            <ShieldCheck className="h-6 w-6 text-[#0F9D58]" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-white">Regikart</span>
        </div>

        {/* Content Mock / Value props */}
        <div className="space-y-6 z-10 my-auto max-w-md">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 border border-white/10 text-xs font-semibold text-white">
            <Sparkles className="h-3.5 w-3.5" /> 100% Encrypted Client Vault
          </div>
          <h2 className="font-display text-3xl font-bold text-white tracking-tight leading-tight">
            Manage your entire company compliance in one place.
          </h2>
          <p className="text-white/90 text-sm leading-relaxed">
            Log in to access your digital locker, check CA filing schedules, print invoices, and view live status tracks for GSTIN and ROC registrations.
          </p>

          <div className="space-y-3.5 pt-4">
            <div className="flex items-center gap-3 text-sm text-white">
              <CheckCircle2 className="h-5 w-5 text-white/80" />
              <span>Real-time status updates from GST portal</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-white">
              <CheckCircle2 className="h-5 w-5 text-white/80" />
              <span>One-click chat consultation with your CA</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-white">
              <CheckCircle2 className="h-5 w-5 text-white/80" />
              <span>Auto-retrieval of corporate compliance history</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-xs text-white/60 z-10">
          © {new Date().getFullYear()} Regikart Private Limited. 256-bit bank-grade encryption certified.
        </p>
      </div>

      {/* Right Pane - Form (White Background) */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center p-8 sm:p-12 md:p-16 bg-white relative">
        <div className="w-full max-w-md space-y-8">
          
          {/* Back button */}
          <div className="text-left">
            <button
              onClick={() => setCurrentPage('home')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#475569] hover:text-[#0F9D58] transition-colors cursor-pointer"
            >
              &larr; Back to Home
            </button>
          </div>

          {/* Header Mobile Branding */}
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-2 lg:hidden mb-4 cursor-pointer" onClick={() => setCurrentPage('home')}>
              <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-[#0F9D58] shadow-lg">
                <ShieldCheck className="h-6 w-6 text-white" />
              </div>
              <span className="font-display text-xl font-bold tracking-tight text-[#0F172A]">Regikart</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">Welcome Back</h2>
            <p className="text-sm text-[#475569]">Enter your credentials to access your digital CA dashboard.</p>
          </div>

          {isSuccess ? (
            <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-100 text-center space-y-3">
              <Loader2 className="h-8 w-8 text-emerald-600 animate-spin mx-auto" />
              <h3 className="font-display text-lg font-semibold text-emerald-900">Success!</h3>
              <p className="text-xs text-emerald-700">Logging you in and redirecting to your dashboard...</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Google Sign In (White background, gray border, dark text) */}
              <button
                type="button"
                onClick={() => {
                  setIsLoading(true);
                  setTimeout(() => {
                    setIsLoading(false);
                    setIsSuccess(true);
                    setTimeout(() => setCurrentPage('home'), 1500);
                  }, 1500);
                }}
                className="w-full inline-flex items-center justify-center gap-3 px-4 py-3.5 rounded-2xl border border-[#E2E8F0] bg-white hover:bg-slate-50 text-sm font-medium text-[#0F172A] transition-all duration-300 cursor-pointer shadow-sm"
              >
                {/* SVG Google Logo */}
                <svg className="h-5 w-5" viewBox="0 0 24 24" width="24" height="24">
                  <path
                    fill="#EA4335"
                    d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.13-5.136 4.13A5.79 5.79 0 0 1 8.2 12.74a5.79 5.79 0 0 1 5.79-5.79c1.47 0 2.82.55 3.84 1.45l3.15-3.15C19.01 3.39 16.6 2.18 14 2.18c-5.4 0-9.8 4.4-9.8 9.8s4.4 9.8 9.8 9.8c5.07 0 9.2-3.66 9.2-9.2 0-.6-.05-1.2-.16-1.78l-10.6.005z"
                  />
                </svg>
                Continue with Google
              </button>

              <div className="relative flex items-center justify-center">
                <hr className="w-full border-slate-100" />
                <span className="absolute px-4 bg-white text-xs font-semibold text-slate-400 uppercase tracking-widest">Or login with email</span>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Email Field */}
                <div>
                  <label className="block text-xs font-semibold text-[#475569] uppercase tracking-wider mb-1.5">Email Address</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400">
                      <Mail className="h-5 w-5" />
                    </span>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors({ ...errors, email: '' });
                      }}
                      className={`w-full pl-12 pr-4 py-3.5 rounded-2xl border bg-slate-50 text-[#0F172A] text-sm focus:outline-none transition-all ${
                        errors.email ? 'border-red-500 focus:border-red-500' : 'border-[#E2E8F0] focus:border-[#0F9D58] focus:ring-4 focus:ring-[#DFF7EA] focus:bg-white'
                      }`}
                    />
                  </div>
                  {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                </div>

                {/* Password Field */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold text-[#475569] uppercase tracking-wider">Password</label>
                    <a href="#" className="text-xs font-medium text-[#0F9D58] hover:text-[#0B7A44]">Forgot password?</a>
                  </div>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400">
                      <Lock className="h-5 w-5" />
                    </span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errors.password) setErrors({ ...errors, password: '' });
                      }}
                      className={`w-full pl-12 pr-12 py-3.5 rounded-2xl border bg-slate-50 text-[#0F172A] text-sm focus:outline-none transition-all ${
                        errors.password ? 'border-red-500 focus:border-red-500' : 'border-[#E2E8F0] focus:border-[#0F9D58] focus:ring-4 focus:ring-[#DFF7EA] focus:bg-white'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-900 transition-colors focus:outline-none"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                  {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
                </div>

                {/* Remember Me */}
                <div className="flex items-center gap-2 pt-1.5">
                  <input
                    type="checkbox"
                    id="remember"
                    className="rounded border-[#E2E8F0] text-[#0F9D58] focus:ring-[#0F9D58]/20"
                  />
                  <label htmlFor="remember" className="text-xs text-[#475569]">Remember this device for 30 days</label>
                </div>

                {/* Submit (Login Button: Background: #0F9D58, Hover: #0B7A44, Text: White) */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-4 rounded-2xl text-sm font-semibold text-white bg-[#0F9D58] hover:bg-[#0B7A44] transition-all duration-300 cursor-pointer disabled:opacity-50 mt-2 shadow-lg shadow-[#0F9D58]/10"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4.5 w-4.5 animate-spin" /> Verifying...
                    </>
                  ) : (
                    <>
                      Sign In to Account <ArrowRight className="h-4.5 w-4.5" />
                    </>
                  )}
                </button>
              </form>

              {/* Sign Up Redirect */}
              <div className="text-center pt-2">
                <p className="text-xs text-[#475569]">
                  New to Regikart?{' '}
                  <button onClick={() => setCurrentPage('gst')} className="font-semibold text-[#0F9D58] hover:text-[#0B7A44]">
                    Register a new business here
                  </button>
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
