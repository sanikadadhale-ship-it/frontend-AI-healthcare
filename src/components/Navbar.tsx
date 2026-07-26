import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { MediMindLogo } from './MediMindLogo';
import {
  Activity,
  Sun,
  Moon,
  Bell,
  Search,
  User as UserIcon,
  LogOut,
  Settings,
  Shield,
  Menu,
  Server,
  X,
  Heart,
  Sparkles,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  onToggleSidebar?: () => void;
  onOpenServerModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar, onOpenServerModal }) => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout, apiConfig } = useAuth();
  const navigate = useNavigate();

  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/chat?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/95 px-4 sm:px-6 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95 shadow-xs">
      {/* Left section: Hamburger for mobile + Brand Logo */}
      <div className="flex items-center gap-3">
        {onToggleSidebar && (
          <button
            onClick={onToggleSidebar}
            className="rounded-xl p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 md:hidden cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        )}

        <Link to="/" className="flex items-center gap-2 group hover:opacity-95 transition-opacity">
          <MediMindLogo size="md" showTagline={true} />
        </Link>
      </div>

      {/* Middle section: Active AI Badge & Glowing Search Bar */}
      <div className="hidden max-w-lg flex-1 items-center gap-3 px-6 md:flex">
        <div className="hidden lg:flex items-center gap-2 shrink-0 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-black text-emerald-700 border border-emerald-200 dark:bg-emerald-950/80 dark:text-emerald-300 dark:border-emerald-800 shadow-2xs">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="uppercase tracking-widest text-[10px] font-black">AI Active</span>
        </div>

        <form onSubmit={handleSearchSubmit} className="relative w-full group">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search blood pressure, lab reports, symptoms..."
            className="w-full rounded-2xl border border-slate-200 bg-slate-100/80 py-2 pl-10 pr-4 text-xs font-medium text-slate-900 placeholder-slate-500 transition-all focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/15 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:placeholder-slate-400 dark:focus:bg-slate-900"
          />
        </form>
      </div>

      {/* Right section: Status, Theme Toggle, Notifications, User */}
      <div className="flex items-center gap-2.5">
        {/* Backend Status Badge */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onOpenServerModal}
          className="hidden sm:flex items-center gap-2 rounded-full border border-slate-200/80 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/60 px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800/80 transition-all cursor-pointer"
          title="FastAPI & Gemini Engine Status"
        >
          <span
            className={`h-2 w-2 rounded-full ${
              apiConfig.status === 'connected'
                ? 'bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]'
                : 'bg-blue-500'
            }`}
          />
          <Server className="h-3.5 w-3.5 text-slate-400" />
          <span>{apiConfig.useFastApi ? 'FastAPI' : 'Gemini 3.6 Flash'}</span>
        </motion.button>

        {/* Dark/Light Mode Switcher */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleTheme}
          className="flex h-9 items-center gap-1.5 rounded-2xl border border-slate-200/80 px-3 py-1 text-xs font-bold text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800/80 transition-colors cursor-pointer"
          aria-label="Toggle color theme"
        >
          {theme === 'light' ? (
            <>
              <Moon className="h-4 w-4 text-slate-600" />
              <span className="hidden sm:inline text-[10px] uppercase tracking-wider font-extrabold">Light</span>
            </>
          ) : (
            <>
              <Sun className="h-4 w-4 text-amber-400" />
              <span className="hidden sm:inline text-[10px] uppercase tracking-wider font-extrabold">Dark</span>
            </>
          )}
        </motion.button>

        {/* Notifications Popover */}
        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative flex h-9 w-9 items-center justify-center rounded-2xl border border-slate-200/80 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800/80 transition-colors cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-950 animate-pulse" />
          </motion.button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-3 w-80 rounded-3xl border border-slate-200/80 bg-white/90 p-4 shadow-2xl backdrop-blur-2xl dark:border-slate-800 dark:bg-slate-900/90 z-50"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                    <Heart className="h-3.5 w-3.5 text-emerald-500 fill-emerald-500 animate-pulse" />
                    Clinical Alerts
                  </h4>
                  <button
                    onClick={() => setShowNotifications(false)}
                    className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-3 space-y-2.5 text-xs">
                  <div className="flex gap-3 rounded-2xl bg-emerald-500/10 p-3 border border-emerald-500/20 dark:bg-emerald-950/40 dark:border-emerald-900/30">
                    <Heart className="h-4 w-4 text-emerald-500 fill-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-emerald-950 dark:text-emerald-200">Blood Pressure Optimal</p>
                      <p className="text-emerald-700 dark:text-emerald-300 text-[11px] mt-0.5">🩸 Blood Pressure 120/78 mmHg recorded today at 8:00 AM.</p>
                    </div>
                  </div>
                  <div className="flex gap-3 rounded-2xl bg-cyan-500/10 p-3 border border-cyan-500/20 dark:bg-cyan-950/40 dark:border-cyan-900/30">
                    <Activity className="h-4 w-4 text-cyan-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-cyan-950 dark:text-cyan-200">Lipid Panel Analysis Ready</p>
                      <p className="text-cyan-700 dark:text-cyan-300 text-[11px] mt-0.5">Total cholesterol report parsed by MediMind AI.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User Profile Menu */}
        {user ? (
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2.5 rounded-full p-1 border border-slate-200/80 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors cursor-pointer"
            >
              <img
                src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80'}
                alt={user.name}
                className="h-8 w-8 rounded-full object-cover ring-2 ring-emerald-500/40"
              />
              <span className="hidden text-xs font-bold text-slate-800 dark:text-slate-200 lg:block pr-2">
                {user.name}
              </span>
            </motion.button>

            <AnimatePresence>
              {showUserMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-3 w-60 rounded-3xl border border-slate-200/80 bg-white/90 p-2 shadow-2xl backdrop-blur-2xl dark:border-slate-800 dark:bg-slate-900/90 z-50"
                >
                  <div className="border-b border-slate-100 px-3 py-3 dark:border-slate-800">
                    <p className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      {user.name}
                      <Heart className="h-3 w-3 text-emerald-500 fill-emerald-500" />
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{user.email}</p>
                  </div>
                  <div className="py-1.5 space-y-0.5">
                    <Link
                      to="/profile"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-2.5 rounded-2xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/80 transition-colors"
                    >
                      <UserIcon className="h-4 w-4 text-slate-400" />
                      User Profile & Health Details
                    </Link>
                    <Link
                      to="/settings"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-2.5 rounded-2xl px-3 py-2 text-xs font-medium text-emerald-700 hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-emerald-950/50 transition-colors"
                    >
                      <Settings className="h-4 w-4 text-emerald-500" />
                      Settings & Language
                    </Link>
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        onOpenServerModal?.();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-2xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/80 transition-colors cursor-pointer"
                    >
                      <Server className="h-4 w-4 text-slate-400" />
                      FastAPI & Server Settings
                    </button>
                    <div className="my-1.5 border-t border-slate-100 dark:border-slate-800" />
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        logout();
                        navigate('/login');
                      }}
                      className="flex w-full items-center gap-2.5 rounded-2xl px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="rounded-2xl px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors"
            >
              Log In
            </Link>
            <Link
              to="/register"
              className="rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-2 text-xs font-bold text-white hover:from-emerald-500 hover:to-teal-500 shadow-md shadow-emerald-600/20 transition-all"
            >
              Register
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};


