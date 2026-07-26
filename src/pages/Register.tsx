import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { User, Mail, Lock, ArrowRight, ShieldCheck, Eye, EyeOff, Droplet, Phone, UserCheck, Stethoscope } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { MediMindLogo } from '../components/MediMindLogo';

export const Register: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [bloodType, setBloodType] = useState('O+');
  const [emergencyPhone, setEmergencyPhone] = useState('');
  const [role, setRole] = useState<'patient' | 'doctor'>('patient');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { register, isLoading } = useAuth();
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name || !email || !password) {
      setError(language === 'hi' ? 'कृपया सभी आवश्यक फ़ील्ड भरें।' : 'Please fill in all required fields.');
      return;
    }

    if (password !== confirmPassword) {
      setError(language === 'hi' ? 'पासवर्ड मेल नहीं खाते हैं।' : 'Passwords do not match.');
      return;
    }

    if (!agreed) {
      setError(language === 'hi' ? 'आपको गोपनीयता नीति और शर्तों को स्वीकार करना होगा।' : 'You must accept the terms of service.');
      return;
    }

    const res = await register(name, email, password, role);
    if (res.success) {
      navigate('/');
    } else {
      setError(res.error || (language === 'hi' ? 'पंजीकरण विफल रहा।' : 'Registration failed.'));
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-slate-950 px-4 py-12 sm:px-6 lg:px-8 overflow-hidden selection:bg-emerald-500 selection:text-white">
      {/* Background Animated Glow Blobs & Mesh */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -right-20 h-96 w-96 rounded-full bg-emerald-600/20 blur-[120px] animate-float-blob" />
        <div className="absolute bottom-1/4 -left-20 h-96 w-96 rounded-full bg-teal-600/20 blur-[130px] animate-float-blob style-delay-3" />
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-30" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md space-y-6 rounded-3xl border border-slate-800/80 bg-slate-900/80 p-7 sm:p-9 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] backdrop-blur-2xl relative z-10"
      >
        {/* Language Badge */}
        <div className="absolute top-6 right-6 flex items-center gap-1 rounded-full bg-slate-800/80 p-1 border border-slate-700/80">
          <button
            type="button"
            onClick={() => setLanguage('en')}
            className={`px-2.5 py-1 text-[10px] font-extrabold rounded-full transition-all cursor-pointer ${
              language === 'en'
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLanguage('hi')}
            className={`px-2.5 py-1 text-[10px] font-extrabold rounded-full transition-all cursor-pointer ${
              language === 'hi'
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            हिंदी
          </button>
        </div>

        {/* Brand Header */}
        <div className="flex flex-col items-center justify-center text-center pt-2">
          <MediMindLogo size="lg" showTagline={true} />
          <p className="mt-3 text-xs text-slate-400 max-w-xs leading-relaxed">
            {language === 'hi'
              ? 'व्यक्तिगत AI स्वास्थ्य विश्लेषण और मेडिकल वॉलेट के लिए नया खाता बनाएं'
              : 'Create your account for personalized AI health insights & report analysis'}
          </p>
        </div>

        {/* Role Switcher */}
        <div className="grid grid-cols-2 gap-2 rounded-2xl bg-slate-950/80 p-1 border border-slate-800">
          <button
            type="button"
            onClick={() => setRole('patient')}
            className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition-all cursor-pointer ${
              role === 'patient'
                ? 'bg-slate-900 text-emerald-300 shadow-md border border-emerald-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <UserCheck className="h-4 w-4 text-emerald-500" />
            <span>{language === 'hi' ? 'मरीज़ (Patient)' : 'Patient'}</span>
          </button>
          <button
            type="button"
            onClick={() => setRole('doctor')}
            className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition-all cursor-pointer ${
              role === 'doctor'
                ? 'bg-slate-900 text-emerald-300 shadow-md border border-emerald-500/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Stethoscope className="h-4 w-4 text-emerald-500" />
            <span>{language === 'hi' ? 'चिकित्सक (Doctor)' : 'Doctor'}</span>
          </button>
        </div>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-rose-900/50 bg-rose-950/40 p-3 text-xs font-medium text-rose-300"
            >
              {error}
            </motion.div>
          )}

          <div className="space-y-3.5 text-xs">
            <div>
              <label className="block font-bold text-slate-300 mb-1.5">
                {language === 'hi' ? 'पूरा नाम' : 'Full Name'}
              </label>
              <div className="relative group">
                <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-400 transition-colors" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={role === 'doctor' ? 'Dr. Sarah Jenkins' : 'Alex Morgan'}
                  className="w-full rounded-2xl border border-slate-800 bg-slate-950/60 py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/15 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-300 mb-1.5">
                {language === 'hi' ? 'ईमेल पता' : 'Email Address'}
              </label>
              <div className="relative group">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-400 transition-colors" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@medimind.ai"
                  className="w-full rounded-2xl border border-slate-800 bg-slate-950/60 py-2.5 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/15 transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-300 mb-1.5">
                  {language === 'hi' ? 'ब्लड ग्रुप' : 'Blood Group'}
                </label>
                <div className="relative">
                  <Droplet className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-rose-500" />
                  <select
                    value={bloodType}
                    onChange={(e) => setBloodType(e.target.value)}
                    className="w-full rounded-2xl border border-slate-800 bg-slate-950/60 py-2.5 pl-10 pr-3 text-xs text-white focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/15 transition-all cursor-pointer"
                  >
                    <option value="A+" className="bg-slate-900 text-white">A+</option>
                    <option value="A-" className="bg-slate-900 text-white">A-</option>
                    <option value="B+" className="bg-slate-900 text-white">B+</option>
                    <option value="B-" className="bg-slate-900 text-white">B-</option>
                    <option value="O+" className="bg-slate-900 text-white">O+</option>
                    <option value="O-" className="bg-slate-900 text-white">O-</option>
                    <option value="AB+" className="bg-slate-900 text-white">AB+</option>
                    <option value="AB-" className="bg-slate-900 text-white">AB-</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1.5">
                  {language === 'hi' ? 'आपातकालीन फ़ोन' : 'Emergency Phone'}
                </label>
                <div className="relative group">
                  <Phone className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-400 transition-colors" />
                  <input
                    type="text"
                    value={emergencyPhone}
                    onChange={(e) => setEmergencyPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-2xl border border-slate-800 bg-slate-950/60 py-2.5 pl-10 pr-3 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/15 transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-300 mb-1.5">
                  {language === 'hi' ? 'पासवर्ड' : 'Password'}
                </label>
                <div className="relative group">
                  <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-400 transition-colors" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-2xl border border-slate-800 bg-slate-950/60 py-2.5 pl-10 pr-8 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/15 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1.5">
                  {language === 'hi' ? 'पुष्टि पासवर्ड' : 'Confirm Password'}
                </label>
                <div className="relative group">
                  <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-400 transition-colors" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-2xl border border-slate-800 bg-slate-950/60 py-2.5 pl-10 pr-3 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/15 transition-all"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs pt-1">
            <input
              type="checkbox"
              id="terms"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="rounded border-slate-700 bg-slate-800 text-emerald-500 focus:ring-emerald-500 h-4 w-4 cursor-pointer"
            />
            <label htmlFor="terms" className="text-slate-400 cursor-pointer">
              {language === 'hi'
                ? 'मैं HIPAA गोपनीयता नीति और शर्तों से सहमत हूँ'
                : 'I agree to HIPAA Privacy Policy & Terms of Service'}
            </label>
          </div>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            type="submit"
            disabled={isLoading}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 hover:from-emerald-500 hover:to-teal-500 py-3.5 text-xs font-black text-white shadow-xl shadow-emerald-600/30 border border-emerald-400/20 transition-all disabled:opacity-50 cursor-pointer"
          >
            {isLoading
              ? language === 'hi' ? 'खाता बन रहा है...' : 'Creating Account...'
              : language === 'hi' ? 'पंजीकरण पूर्ण करें' : 'Complete Registration'}
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </form>

        <div className="text-center pt-2 border-t border-slate-800/80">
          <p className="text-xs text-slate-400">
            {language === 'hi' ? 'पहले से खाता है? ' : 'Already registered? '}
            <Link to="/login" className="font-bold text-emerald-400 hover:underline">
              {language === 'hi' ? 'साइन इन करें' : 'Sign In'}
            </Link>
          </p>
        </div>

        <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500">
          <ShieldCheck className="h-4 w-4 text-emerald-500" />
          <span>256-Bit Encrypted Healthcare Portal</span>
        </div>
      </motion.div>
    </div>
  );
};

