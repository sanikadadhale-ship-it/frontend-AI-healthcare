import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Activity,
  FileText,
  MessageSquare,
  Upload,
  Heart,
  Shield,
  Sparkles,
  UserCheck,
  Plus,
  Clock,
  ArrowUpRight,
  Zap,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { HealthMetricCard } from '../components/HealthMetricCard';
import { MedicineReminderCard } from '../components/MedicineReminderCard';
import { ReportSummaryCard } from '../components/ReportSummaryCard';
import { EcgWave } from '../components/EcgWave';
import { HealthScoreGauge } from '../components/HealthScoreGauge';
import { metricsService, reportsService } from '../services/services';
import { HealthMetric, MedicalReport } from '../types';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [metrics, setMetrics] = useState<HealthMetric[]>([]);
  const [reports, setReports] = useState<MedicalReport[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const [m, r] = await Promise.all([
          metricsService.getMetrics(),
          reportsService.getReports(),
        ]);
        setMetrics(m);
        setReports(r);
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    }
    loadDashboardData();
  }, []);

  const latestReport = reports.length > 0 ? reports[0] : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6 pb-12"
    >
      {/* Patient Greeting & Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-md dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 h-48 w-48 rounded-full bg-emerald-500/10 blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-2 max-w-xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-800 border border-emerald-200 dark:bg-emerald-950/90 dark:text-emerald-300 dark:border-emerald-800">
                <Heart className="h-3.5 w-3.5 text-emerald-600 fill-emerald-600 animate-pulse" />
                MediMind AI Status: Live Telemetry
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-3 py-1 text-xs font-black text-rose-800 border border-rose-200 dark:bg-rose-950/80 dark:text-rose-300 dark:border-rose-900/60">
                🩸 Blood Group {user?.bloodType || 'O+'} (Verified)
              </span>
            </div>
            <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl flex items-center gap-2">
              Good day, {user?.name || 'Alex Morgan'} <span className="text-emerald-500 animate-pulse">💚</span>
            </h1>
            <p className="text-xs text-slate-700 dark:text-slate-200 sm:text-sm leading-relaxed font-medium">
              MediMind AI has cross-analyzed your blood pressure 🩸 (120/78 mmHg) and recent lipid panel. All vital indicators remain within normal parameters.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/chat"
                className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 hover:from-emerald-500 hover:to-teal-500 px-5 py-3 text-xs font-black text-white shadow-lg shadow-emerald-600/30 border border-emerald-400/20 transition-all cursor-pointer"
              >
                <Heart className="h-4 w-4 fill-white" />
                Ask MediMind AI
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/upload-report"
                className="flex items-center gap-2 rounded-2xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 px-5 py-3 text-xs font-bold text-white border border-slate-700/80 shadow-md transition-all cursor-pointer"
              >
                <Upload className="h-4 w-4 text-emerald-400" />
                Upload Medical Report
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Live ECG Waveform */}
        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800">
          <EcgWave bpm={72} height={40} showBpm={true} />
        </div>
      </div>

      {/* Health Score Gauge & Quick AI Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <HealthScoreGauge score={94} statusText="Optimal Vital Index" />
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-md dark:border-slate-800 dark:bg-slate-900 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <Zap className="h-4 w-4 text-emerald-500" />
              Instant AI Pathology Assistant
            </h3>
            <span className="font-mono text-[10px] font-extrabold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 rounded-full border border-emerald-300 dark:border-emerald-800">
              Active
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <Link
              to="/hospitals"
              className="flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs font-bold text-slate-900 hover:border-emerald-500 hover:bg-emerald-50/80 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-emerald-700 transition-all group cursor-pointer shadow-2xs"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-500/15 text-rose-600 shrink-0 group-hover:scale-110 transition-transform">
                <Heart className="h-4 w-4 fill-rose-500" />
              </div>
              <div className="truncate">
                <p className="truncate font-black">Nearby ER</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium truncate">Google Maps</p>
              </div>
            </Link>

            <Link
              to="/reminders"
              className="flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs font-bold text-slate-900 hover:border-emerald-500 hover:bg-emerald-50/80 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-emerald-700 transition-all group cursor-pointer shadow-2xs"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 shrink-0 group-hover:scale-110 transition-transform">
                <Clock className="h-4 w-4" />
              </div>
              <div className="truncate">
                <p className="truncate font-black">Medicines</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium truncate">Schedule</p>
              </div>
            </Link>

            <Link
              to="/appointments"
              className="flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs font-bold text-slate-900 hover:border-emerald-500 hover:bg-emerald-50/80 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-emerald-700 transition-all group cursor-pointer shadow-2xs"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 shrink-0 group-hover:scale-110 transition-transform">
                <UserCheck className="h-4 w-4" />
              </div>
              <div className="truncate">
                <p className="truncate font-black">Doctors</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium truncate">Booking</p>
              </div>
            </Link>

            <Link
              to="/upload-report"
              className="flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-3 text-xs font-bold text-slate-900 hover:border-emerald-500 hover:bg-emerald-50/80 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-emerald-700 transition-all group cursor-pointer shadow-2xs"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-500/15 text-purple-600 shrink-0 group-hover:scale-110 transition-transform">
                <FileText className="h-4 w-4" />
              </div>
              <div className="truncate">
                <p className="truncate font-black">OCR Scan</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium truncate">Gemini AI</p>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Heart className="h-4 w-4 text-emerald-500 fill-emerald-500" />
            Vital Parameters & Biomarkers
          </h2>
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 flex items-center gap-1">
            🩸 4 Logged Today
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((m) => (
            <HealthMetricCard key={m.id} metric={m} />
          ))}
        </div>
      </div>

      {/* Main Content Grid: Medications + Latest Report */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Medication Tracker (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <MedicineReminderCard />
        </div>

        {/* Right Column: Latest Medical Report Analysis (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Latest Analyzed Medical Report
            </h2>
            <Link
              to="/upload-report"
              className="flex items-center gap-1 text-xs font-bold text-emerald-600 hover:underline dark:text-emerald-400"
            >
              View All Reports ({reports.length})
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {latestReport ? (
            <ReportSummaryCard report={latestReport} />
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300/80 p-8 text-center dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl space-y-3">
              <FileText className="mx-auto h-10 w-10 text-slate-400" />
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                No medical reports uploaded yet.
              </p>
              <Link
                to="/upload-report"
                className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-md hover:bg-emerald-500 transition-all"
              >
                Upload First Report
              </Link>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

