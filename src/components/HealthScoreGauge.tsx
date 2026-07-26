import React from 'react';
import { Heart, Activity, ShieldCheck, Zap } from 'lucide-react';

interface HealthScoreGaugeProps {
  score?: number;
  statusText?: string;
  className?: string;
}

export const HealthScoreGauge: React.FC<HealthScoreGaugeProps> = ({
  score = 94,
  statusText = 'Optimal Vital Status',
  className = '',
}) => {
  const radius = 54;
  const strokeWidth = 10;
  const normalizedRadius = radius - strokeWidth * 0.5;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className={`relative flex flex-col sm:flex-row items-center gap-6 rounded-3xl border border-slate-200/90 bg-gradient-to-br from-white via-slate-50 to-emerald-50/40 p-6 shadow-sm dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-emerald-950/30 ${className}`}>
      {/* Gauge Circle */}
      <div className="relative flex shrink-0 items-center justify-center">
        <svg height={radius * 2} width={radius * 2} className="rotate-[-90deg]">
          {/* Background Track */}
          <circle
            stroke="currentColor"
            fill="transparent"
            strokeWidth={strokeWidth}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            className="text-slate-100 dark:text-slate-800"
          />
          {/* Glowing Animated Progress Ring */}
          <circle
            stroke="url(#scoreGrad)"
            fill="transparent"
            strokeWidth={strokeWidth}
            strokeDasharray={`${circumference} ${circumference}`}
            style={{ strokeDashoffset }}
            strokeLinecap="round"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            className="transition-all duration-1000 ease-out"
          />
          <defs>
            <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="50%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
        </svg>

        {/* Inner Score Number */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-mono text-2xl font-black tracking-tight text-slate-900 dark:text-white">
            {score}
          </span>
          <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            / 100
          </span>
        </div>
      </div>

      {/* Details & Sub-scores */}
      <div className="flex-1 space-y-3 w-full">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              MediMind Health Index
            </h3>
          </div>
          <span className="rounded-full bg-emerald-100 border border-emerald-300 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800">
            {statusText}
          </span>
        </div>

        {/* Sub-Metric Bars */}
        <div className="grid grid-cols-3 gap-2 text-center pt-1">
          <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-2 dark:border-slate-800 dark:bg-slate-800/80 shadow-2xs">
            <div className="flex items-center justify-center gap-1 text-[10px] font-bold text-slate-500 dark:text-slate-400">
              <Heart className="h-3 w-3 text-rose-500" />
              Cardiac
            </div>
            <p className="mt-0.5 font-mono text-xs font-black text-slate-900 dark:text-white">96%</p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-2 dark:border-slate-800 dark:bg-slate-800/80 shadow-2xs">
            <div className="flex items-center justify-center gap-1 text-[10px] font-bold text-slate-500 dark:text-slate-400">
              <Activity className="h-3 w-3 text-emerald-500" />
              Metabolic
            </div>
            <p className="mt-0.5 font-mono text-xs font-black text-slate-900 dark:text-white">92%</p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-2 dark:border-slate-800 dark:bg-slate-800/80 shadow-2xs">
            <div className="flex items-center justify-center gap-1 text-[10px] font-bold text-slate-500 dark:text-slate-400">
              <Zap className="h-3 w-3 text-amber-500" />
              Vitals
            </div>
            <p className="mt-0.5 font-mono text-xs font-black text-slate-900 dark:text-white">95%</p>
          </div>
        </div>
      </div>
    </div>
  );
};
