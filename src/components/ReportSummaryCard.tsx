import React from 'react';
import {
  FileText,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  User,
  Building2,
  ArrowRight,
  ShieldAlert,
  Sparkles,
  Download,
  Heart,
} from 'lucide-react';
import { MedicalReport } from '../types';
import { Link } from 'react-router-dom';

interface ReportSummaryCardProps {
  report: MedicalReport;
  onAskAi?: (report: MedicalReport) => void;
}

export const ReportSummaryCard: React.FC<ReportSummaryCardProps> = ({ report, onAskAi }) => {
  const getRiskBadge = (level: MedicalReport['riskLevel']) => {
    switch (level) {
      case 'low':
        return (
          <span className="flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
            <Heart className="h-3.5 w-3.5 text-emerald-600 fill-emerald-600" />
            Low Risk
          </span>
        );
      case 'moderate':
        return (
          <span className="flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
            <AlertTriangle className="h-3.5 w-3.5" />
            Moderate Risk
          </span>
        );
      case 'high':
      case 'critical':
        return (
          <span className="flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-1 text-xs font-bold text-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
            <ShieldAlert className="h-3.5 w-3.5" />
            High Attention Required
          </span>
        );
    }
  };

  const isBloodReport = report.title.toLowerCase().includes('blood') || report.title.toLowerCase().includes('lipid');

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-5">
      {/* Header Info */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="rounded-xl bg-blue-100 p-2 text-blue-600 dark:bg-blue-950/80 dark:text-blue-400">
              {isBloodReport ? <span className="text-base select-none">🩸</span> : <FileText className="h-5 w-5" />}
            </span>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              {report.title}
              {isBloodReport && (
                <span className="text-xs bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-300 px-2 py-0.5 rounded-full font-bold">
                  🩸 Blood Panel
                </span>
              )}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400 pt-1">
            <span className="flex items-center gap-1">
              <Building2 className="h-3.5 w-3.5 text-slate-400" />
              {report.facility}
            </span>
            {report.doctorName && (
              <span className="flex items-center gap-1">
                <User className="h-3.5 w-3.5 text-slate-400" />
                {report.doctorName}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-slate-400" />
              {report.date}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {getRiskBadge(report.riskLevel)}
        </div>
      </div>

      {/* AI Executive Summary */}
      <div className="rounded-2xl bg-emerald-50/70 p-4 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/40">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-900 dark:text-emerald-200 mb-1.5">
          <Heart className="h-4 w-4 text-emerald-600 fill-emerald-600" />
          Green Heart AI Clinical Summary
        </div>
        <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
          {report.summary}
        </p>
      </div>

      {/* Abnormal Values Table (If Any) */}
      {report.abnormalMetrics && report.abnormalMetrics.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <span className="text-sm">🩸</span> Out-of-Range Markers & Significance
          </h4>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
                <tr>
                  <th className="p-3 font-semibold">Metric</th>
                  <th className="p-3 font-semibold">Measured Value</th>
                  <th className="p-3 font-semibold">Reference Range</th>
                  <th className="p-3 font-semibold">Clinical Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                {report.abnormalMetrics.map((ab, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                    <td className="p-3 font-bold text-slate-900 dark:text-white flex items-center gap-1">
                      🩸 {ab.metric}
                    </td>
                    <td className="p-3 font-semibold text-amber-600 dark:text-amber-400">{ab.measured}</td>
                    <td className="p-3 text-slate-500">{ab.reference}</td>
                    <td className="p-3 text-[11px] leading-snug">{ab.significance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Key Findings */}
      <div className="space-y-2">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Key Diagnostic Findings
        </h4>
        <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
          {report.keyFindings.map((finding, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" />
              <span>{finding}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Recommendations & Follow-Up */}
      <div className="flex flex-col sm:flex-row gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
        <div className="flex-1 space-y-1.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Physician Recommendations
          </h4>
          <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
            {report.recommendations.map((rec, i) => (
              <li key={i} className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>

        {report.followUpDays && (
          <div className="rounded-2xl bg-amber-50 p-3.5 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-900/30 shrink-0 sm:w-48 text-center flex flex-col justify-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              Recommended Re-check
            </span>
            <span className="text-lg font-black text-amber-900 dark:text-amber-100 my-0.5">
              In {report.followUpDays} Days
            </span>
            <span className="text-[10px] text-amber-700 dark:text-amber-400">
              Set calendar reminder
            </span>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
        <div className="text-[11px] text-slate-400 dark:text-slate-500">
          File: <span className="font-semibold text-slate-600 dark:text-slate-300">{report.fileName}</span> ({report.fileSize})
        </div>

        <div className="flex items-center gap-2">
          <Link
            to={`/chat?reportId=${report.id}`}
            onClick={() => onAskAi?.(report)}
            className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-emerald-600/20 hover:bg-emerald-500 transition-all"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Ask Green Heart AI About This Report
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

