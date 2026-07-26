import React, { useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Siren, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';
import { ServerConfigModal } from '../components/ServerConfigModal';
import { EmergencySOSModal } from '../components/EmergencySOSModal';

import { Login } from '../pages/Login';
import { Register } from '../pages/Register';
import { Dashboard } from '../pages/Dashboard';
import { NearbyHospitals } from '../pages/NearbyHospitals';
import { MedicineReminders } from '../pages/MedicineReminders';
import { DoctorAppointments } from '../pages/DoctorAppointments';
import { MedicalReportUpload } from '../pages/MedicalReportUpload';
import { AIChat } from '../pages/AIChat';
import { ChatHistory } from '../pages/ChatHistory';
import { UserProfile } from '../pages/UserProfile';
import { Settings } from '../pages/Settings';

// Protected Route Wrapper
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

export const MainLayout: React.FC = () => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [serverModalOpen, setServerModalOpen] = useState(false);
  const [sosModalOpen, setSosModalOpen] = useState(false);
  const location = useLocation();

  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  if (isAuthPage) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="min-h-screen"
        >
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 font-sans antialiased transition-colors relative overflow-x-hidden selection:bg-emerald-500 selection:text-white">
      {/* Background Subtle Aurora Mesh & Lights */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-emerald-500/10 dark:bg-emerald-600/15 blur-[140px] animate-float-blob" />
        <div className="absolute top-1/3 -right-40 h-[550px] w-[550px] rounded-full bg-teal-500/10 blur-[150px] animate-float-blob style-delay-2" />
        <div className="absolute -bottom-40 left-1/4 h-[650px] w-[650px] rounded-full bg-cyan-500/10 dark:bg-cyan-600/10 blur-[160px] animate-float-blob style-delay-4" />
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:32px_32px] opacity-30 dark:opacity-25" />
      </div>

      {/* Main Glass Header Navigation */}
      <div className="relative z-20">
        <Navbar
          onToggleSidebar={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          onOpenServerModal={() => setServerModalOpen(true)}
        />
      </div>

      <div className="flex flex-1 relative z-10">
        <Sidebar
          isOpen={mobileSidebarOpen}
          onClose={() => setMobileSidebarOpen(false)}
          onOpenServerModal={() => setServerModalOpen(true)}
          onOpenSosModal={() => setSosModalOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <Routes location={location}>
                <Route
                  path="/"
                  element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/hospitals"
                  element={
                    <ProtectedRoute>
                      <NearbyHospitals />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/reminders"
                  element={
                    <ProtectedRoute>
                      <MedicineReminders />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/appointments"
                  element={
                    <ProtectedRoute>
                      <DoctorAppointments />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/upload-report"
                  element={
                    <ProtectedRoute>
                      <MedicalReportUpload />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/chat"
                  element={
                    <ProtectedRoute>
                      <AIChat />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/chat-history"
                  element={
                    <ProtectedRoute>
                      <ChatHistory />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <UserProfile />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/settings"
                  element={
                    <ProtectedRoute>
                      <Settings />
                    </ProtectedRoute>
                  }
                />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Floating Emergency SOS Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setSosModalOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 rounded-full bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 px-5 py-3.5 font-black text-xs text-white shadow-[0_10px_35px_-5px_rgba(225,29,72,0.5)] border border-rose-400/30 group cursor-pointer"
        title="Emergency Medical SOS Dispatch"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-200"></span>
        </span>
        <Siren className="h-4 w-4 animate-pulse text-rose-100 group-hover:text-white" />
        <span className="tracking-wider uppercase font-black">EMERGENCY SOS</span>
      </motion.button>

      <ServerConfigModal
        isOpen={serverModalOpen}
        onClose={() => setServerModalOpen(false)}
      />

      <EmergencySOSModal
        isOpen={sosModalOpen}
        onClose={() => setSosModalOpen(false)}
      />
    </div>
  );
};

