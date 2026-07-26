import React from 'react';
import { Activity, TrendingUp, TrendingDown, Heart, ShieldCheck, AlertCircle, Droplets, Stethoscope } from 'lucide-react';
import { HealthMetric } from '../types';

interface HealthMetricCardProps {
  metric: HealthMetric;
}

export const HealthMetricCard: React.FC<HealthMetricCardProps> = ({ metric }) => {
  const getStatusBadge = (status: HealthMetric['status']) => {
    switch (status) {
      case 'optimal':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            <Heart className="h-3 w-3 text-emerald-600 fill-emerald-600" />
            Optimal
          </span>
        );
      case 'normal':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-bold text-blue-800 dark:bg-blue-950/80 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
            <Heart className="h-3 w-3 text-emerald-500 fill-emerald-500" />
            Normal
          </span>
        );
      case 'warning':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
            <AlertCircle className="h-3 w-3 text-amber-600" />
            Borderline
          </span>
        );
      case 'critical':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-[10px] font-bold text-rose-800 dark:bg-rose-950/80 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
            <AlertCircle className="h-3 w-3 text-rose-600" />
            Attention
          </span>
        );
    }
  };

  const isBloodPressure = metric.name.toLowerCase().includes('blood pressure');
  const isGlucose = metric.name.toLowerCase().includes('glucose');
  const isHeartRate = metric.name.toLowerCase().includes('heart');

  const getMetricIcon = () => {
    if (isBloodPressure) {
      return (
        <div className="flex items-center gap-1.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-600 border border-rose-200/80 dark:bg-rose-950/50 dark:border-rose-900/40 shadow-sm">
            <span className="text-base select-none" title="Natural Blood Drop">🩸</span>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-200/80 dark:bg-blue-950/50 dark:border-blue-900/40 shadow-sm">
            <Activity className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          </div>
        </div>
      );
    }
    if (isGlucose) {
      return (
        <div className="flex items-center gap-1.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-600 border border-rose-200/80 dark:bg-rose-950/50 dark:border-rose-900/40 shadow-sm">
            <span className="text-base select-none" title="Natural Blood Drop">🩸</span>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600 border border-amber-200/80 dark:bg-amber-950/50 dark:border-amber-900/40 shadow-sm">
            <Droplets className="h-4 w-4 text-amber-600 dark:text-amber-400" />
          </div>
        </div>
      );
    }
    if (isHeartRate) {
      return (
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200/80 dark:bg-emerald-950/50 dark:border-emerald-900/40 shadow-sm">
          {/* Green Heart */}
          <Heart className="h-5 w-5 text-emerald-500 fill-emerald-500" />
        </div>
      );
    }
    return (
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-200/80 dark:bg-indigo-950/50 dark:border-indigo-900/40 shadow-sm">
        <Stethoscope className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
      </div>
    );
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 transition-all hover:shadow-md hover:border-emerald-400 dark:hover:border-emerald-800">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          {getMetricIcon()}
          <div>
            <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200">
              {metric.name}
            </h3>
            {isBloodPressure && (
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 px-1.5 py-0.2 rounded mt-0.5">
                🩸 Natural Blood Pressure Log
              </span>
            )}
          </div>
        </div>
        {getStatusBadge(metric.status)}
      </div>

      <div className="mt-4 flex items-baseline gap-1.5">
        <span className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
          {metric.value}
        </span>
        <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
          {metric.unit}
        </span>
      </div>

      {/* Change & Date */}
      <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 border-t border-slate-100 pt-2.5 dark:border-slate-800">
        <span className="flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400">
          <TrendingUp className="h-3 w-3 text-emerald-500" />
          {metric.change || 'Stable'}
        </span>
        <span className="font-medium text-slate-400">{metric.date}</span>
      </div>
    </div>
  );
};

