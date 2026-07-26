import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Settings as SettingsIcon,
  Globe,
  Moon,
  Sun,
  User,
  Camera,
  Shield,
  Server,
  Save,
  CheckCircle2,
  Heart,
  Phone,
  Droplet,
  LogOut,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage, Language } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export const Settings: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const { user, updateProfile, logout } = useAuth();
  const navigate = useNavigate();

  const [savedSuccess, setSavedSuccess] = useState(false);

  // Form State
  const [name, setName] = useState(user?.name || 'Alex Morgan');
  const [email, setEmail] = useState(user?.email || 'alex.morgan@medimind.ai');
  const [bloodType, setBloodType] = useState(user?.bloodType || 'O+');
  const [avatarUrl, setAvatarUrl] = useState(
    user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80'
  );
  const [emergencyPhone, setEmergencyPhone] = useState(user?.emergencyContact?.phone || '+91 98765 43210');

  const avatarOptions = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80',
  ];

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (user) {
      updateProfile({
        name,
        email,
        bloodType,
        avatar: avatarUrl,
        emergencyContact: {
          ...user.emergencyContact,
          name: user.emergencyContact?.name || 'Emergency Guardian',
          relationship: user.emergencyContact?.relationship || 'Family',
          phone: emergencyPhone,
        },
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    }
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto">
      {/* Banner */}
      <div className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm dark:border-emerald-900/60 dark:bg-slate-900 sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-800">
            <SettingsIcon className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white sm:text-3xl">
              {language === 'hi' ? 'सेटिंग्स और प्राथमिकताएं' : 'Settings & Preferences'}
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
              Manage your profile photo, bilingual language preferences, dark mode, and emergency contacts.
            </p>
          </div>
        </div>
      </div>

      {/* Language & Theme Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-6">
        <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
          <Globe className="h-4 w-4 text-emerald-600" />
          Application Appearance & Language
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Language Selection */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
              Select Display Language (भाषा का चयन)
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`flex items-center justify-center gap-2 rounded-2xl p-3.5 text-xs font-bold border transition-all ${
                  language === 'en'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-800 shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <span>🇺🇸 English</span>
              </button>
              <button
                type="button"
                onClick={() => setLanguage('hi')}
                className={`flex items-center justify-center gap-2 rounded-2xl p-3.5 text-xs font-bold border transition-all ${
                  language === 'hi'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-800 shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <span>🇮🇳 Hindi (हिंदी)</span>
              </button>
            </div>
          </div>

          {/* Theme Toggle */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
              Interface Color Theme
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => theme === 'dark' && toggleTheme()}
                className={`flex items-center justify-center gap-2 rounded-2xl p-3.5 text-xs font-bold border transition-all ${
                  theme === 'light'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-800 shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <Sun className="h-4 w-4 text-amber-500" />
                <span>Light Mode</span>
              </button>
              <button
                type="button"
                onClick={() => theme === 'light' && toggleTheme()}
                className={`flex items-center justify-center gap-2 rounded-2xl p-3.5 text-xs font-bold border transition-all ${
                  theme === 'dark'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-800 shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <Moon className="h-4 w-4 text-indigo-400" />
                <span>Dark Mode</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Profile & Avatar Editing */}
      <form onSubmit={handleSaveProfile} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-6">
        <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
          <User className="h-4 w-4 text-emerald-600" />
          User Profile Details & Photo
        </h2>

        {/* Profile Photo Change */}
        <div className="flex flex-col sm:flex-row items-center gap-6 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
          <div className="relative group shrink-0">
            <img
              src={avatarUrl}
              alt={name}
              className="h-20 w-20 rounded-2xl object-cover ring-4 ring-emerald-500/30 shadow-md"
            />
            <label
              htmlFor="avatar-upload"
              className="absolute inset-0 flex items-center justify-center bg-slate-950/60 rounded-2xl text-white opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity"
            >
              <Camera className="h-6 w-6" />
            </label>
            <input
              id="avatar-upload"
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />
          </div>

          <div className="space-y-2 text-center sm:text-left flex-1">
            <p className="text-xs font-bold text-slate-900 dark:text-white">
              Change Profile Photo
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Upload a custom profile photo or select from pre-made avatars.
            </p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
              {avatarOptions.map((opt, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setAvatarUrl(opt)}
                  className={`h-9 w-9 rounded-xl overflow-hidden border-2 transition-all ${
                    avatarUrl === opt ? 'border-emerald-500 scale-105 ring-2 ring-emerald-500/30' : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <img src={opt} alt="Avatar option" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Form Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Blood Group
            </label>
            <select
              value={bloodType}
              onChange={(e) => setBloodType(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Emergency Contact Phone
            </label>
            <input
              type="text"
              value={emergencyPhone}
              onChange={(e) => setEmergencyPhone(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
          {savedSuccess ? (
            <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" /> Profile updated successfully!
            </span>
          ) : (
            <span className="text-[11px] text-slate-400">
              Changes are saved directly to your local session & database.
            </span>
          )}

          <button
            type="submit"
            className="flex items-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-500 px-6 py-2.5 text-xs font-bold text-white shadow-md shadow-emerald-600/20 transition-all hover:scale-[1.02]"
          >
            <Save className="h-4 w-4" />
            Save Profile
          </button>
        </div>
      </form>

      {/* Account Security & Logout Section */}
      <div className="rounded-3xl border border-rose-200/80 bg-rose-50/40 p-6 dark:border-rose-900/40 dark:bg-rose-950/20 space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-rose-800 dark:text-rose-300 flex items-center gap-2">
              <Shield className="h-4 w-4 text-rose-600" />
              {language === 'hi' ? 'खाता सुरक्षा और साइन आउट' : 'Account Security & Logout'}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {language === 'hi'
                ? 'अपने वर्तमान सत्र से सुरक्षित रूप से लॉग आउट करें और लॉगिन पृष्ठ पर वापस जाएं।'
                : 'Safely terminate your current authenticated session and return to the login screen.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="flex items-center gap-2 rounded-2xl bg-rose-600 hover:bg-rose-500 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-rose-600/20 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>{language === 'hi' ? 'साइन आउट करें' : 'Sign Out / Log Out'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
