import React from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { MediMindLogo } from './MediMindLogo';
import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  History,
  Pill,
  User,
  Shield,
  Server,
  X,
  Sparkles,
  Heart,
  Hospital,
  Calendar,
  Settings as SettingsIcon,
  Siren,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
  onOpenServerModal?: () => void;
  onOpenSosModal?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  onOpenServerModal,
  onOpenSosModal,
}) => {
  const { logout, apiConfig } = useAuth();
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { name: t('dashboard'), path: '/', icon: LayoutDashboard },
    { name: t('nearbyHospitals'), path: '/hospitals', icon: Hospital, badge: 'GPS' },
    { name: t('aiChat'), path: '/chat', icon: MessageSquare, badge: 'Gemini' },
    { name: t('medicineReminders'), path: '/reminders', icon: Pill },
    { name: t('doctorAppointments'), path: '/appointments', icon: Calendar },
    { name: t('uploadReport'), path: '/upload-report', icon: FileText },
    { name: t('chatHistory'), path: '/chat-history', icon: History },
    { name: t('userProfile'), path: '/profile', icon: User },
    { name: t('settings'), path: '/settings', icon: SettingsIcon },
  ];

  const content = (
    <div className="flex h-full flex-col justify-between p-4 glass-panel border-r border-slate-200/80 dark:border-slate-800/80 dark:bg-slate-900/80 backdrop-blur-2xl text-slate-800 dark:text-slate-100 overflow-y-auto">
      <div>
        {/* Mobile / Sidebar Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200/60 dark:border-slate-800/80 mb-4">
          <MediMindLogo size="md" showTagline={true} />
          {onClose && (
            <button
              onClick={onClose}
              className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 md:hidden"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Emergency SOS Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            onClose?.();
            onOpenSosModal?.();
          }}
          className="mb-5 flex items-center justify-center gap-2 w-full rounded-2xl bg-gradient-to-r from-rose-600 via-rose-500 to-red-600 py-3 text-xs font-black text-white shadow-lg shadow-rose-600/30 border border-rose-400/30 cursor-pointer"
        >
          <Siren className="h-4 w-4 text-rose-100 animate-pulse" />
          <span>{t('emergencySos')}</span>
        </motion.button>

        {/* Primary Navigation Links */}
        <div className="space-y-1 relative">
          <p className="px-3 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-2">
            {language === 'hi' ? 'मुख्य मेनू' : 'Main Navigation'}
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `relative flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs font-semibold transition-all group ${
                    isActive
                      ? 'text-emerald-950 dark:text-emerald-200 font-bold shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100/60 dark:hover:bg-slate-800/40'
                  }`
                }
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavBackground"
                    className="absolute inset-0 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/90 dark:border-emerald-800/80 shadow-[0_0_20px_-3px_rgba(16,185,129,0.2)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <div className="relative z-10 flex items-center gap-3">
                  <Icon className={`h-4 w-4 shrink-0 transition-transform group-hover:scale-110 ${
                    isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400 group-hover:text-slate-600 dark:text-slate-500 dark:group-hover:text-slate-300'
                  }`} />
                  <span className="truncate">{item.name}</span>
                </div>
                {item.badge && (
                  <span className="relative z-10 rounded-full bg-emerald-100/90 border border-emerald-300 px-2 py-0.5 text-[9px] font-black text-emerald-800 dark:bg-emerald-900/80 dark:text-emerald-300 dark:border-emerald-700/80 flex items-center gap-0.5 shadow-2xs">
                    <Sparkles className="h-2.5 w-2.5 text-emerald-600 fill-emerald-600" />
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </div>

        {/* AI Assistant Banner Box */}
        <div className="mt-6 rounded-2xl border border-emerald-300/60 bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-slate-900/40 p-4 dark:border-emerald-800/50 dark:from-emerald-950/50 dark:to-slate-900 shadow-sm relative overflow-hidden group">
          <div className="absolute -right-6 -bottom-6 h-20 w-20 rounded-full bg-emerald-500/10 blur-xl group-hover:bg-emerald-500/20 transition-all" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-black text-emerald-900 dark:text-emerald-200">
              <Heart className="h-3.5 w-3.5 text-emerald-500 fill-emerald-500 animate-pulse" />
              <span>Green Heart AI</span>
            </div>
            <span className="font-mono text-[9px] font-bold bg-emerald-200/90 text-emerald-900 px-2 py-0.5 rounded-full border border-emerald-300 dark:bg-emerald-900/80 dark:text-emerald-200 dark:border-emerald-700">
              v3.6 Flash
            </span>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
            Real-time health insights & medical parsing.
          </p>
          <NavLink
            to="/chat"
            onClick={onClose}
            className="mt-3 flex items-center justify-center gap-2 w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 py-2 text-xs font-bold text-white transition-all shadow-md shadow-emerald-600/20 active:scale-[0.98]"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            Launch AI Assistant
          </NavLink>
        </div>
      </div>

      {/* Footer / Server Connection Box */}
      <div className="space-y-2 pt-4 mt-6 border-t border-slate-200/60 dark:border-slate-800/80">
        <button
          onClick={() => {
            onClose?.();
            onOpenServerModal?.();
          }}
          className="flex w-full items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-100/60 p-2.5 text-left transition-all hover:bg-slate-200/60 dark:border-slate-800 dark:bg-slate-800/50 dark:hover:bg-slate-800 cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <Server className="h-4 w-4 text-emerald-500" />
            <div>
              <p className="text-[11px] font-bold text-slate-900 dark:text-white">
                Backend Engine
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">
                {apiConfig.useFastApi ? 'FastAPI Active' : 'Gemini 3.6 Ready'}
              </p>
            </div>
          </div>
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              apiConfig.status === 'connected' ? 'bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]' : 'bg-blue-500'
            }`}
          />
        </button>

        <button
          onClick={() => {
            onClose?.();
            logout();
            navigate('/login');
          }}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-rose-200/80 bg-rose-50/80 hover:bg-rose-100/90 py-2.5 text-xs font-bold text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300 dark:hover:bg-rose-950/70 transition-all cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>{language === 'hi' ? 'साइन आउट' : 'Sign Out / Log Out'}</span>
        </button>

        <div className="flex items-center gap-1.5 px-2 text-[10px] text-slate-400 dark:text-slate-500">
          <Shield className="h-3 w-3 text-emerald-500" />
          <span>256-Bit Encrypted Healthcare</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden w-64 shrink-0 md:block py-2 pr-2">{content}</aside>

      {/* Mobile Overlay Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
            onClick={onClose}
          />
          <div className="relative w-72 max-w-full shadow-2xl z-10">{content}</div>
        </div>
      )}
    </>
  );
};


