import React, { useState, useEffect } from 'react';
import { FileText, Search, Filter, Plus, FileCode, CheckCircle2 } from 'lucide-react';
import { FileUpload } from '../components/FileUpload';
import { ReportSummaryCard } from '../components/ReportSummaryCard';
import { reportsService } from '../services/services';
import { MedicalReport } from '../types';

export const MedicalReportUpload: React.FC = () => {
  const [reports, setReports] = useState<MedicalReport[]>([]);
  const [activeReport, setActiveReport] = useState<MedicalReport | null>(null);
  const [searchFilter, setSearchFilter] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadReports() {
      try {
        const data = await reportsService.getReports();
        setReports(data);
        if (data.length > 0) setActiveReport(data[0]);
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    }
    loadReports();
  }, []);

  const handleReportAnalyzed = (newReport: MedicalReport) => {
    setReports((prev) => [newReport, ...prev]);
    setActiveReport(newReport);
  };

  const filteredReports = reports.filter(
    (r) =>
      r.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      r.facility.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
          Medical Report Upload & AI Parsing
        </h1>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Upload PDF laboratory reports, DICOM radiological scans, or prescription images for OCR text extraction and clinical AI summaries.
        </p>
      </div>

      {/* Upload Box */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <FileUpload onReportAnalyzed={handleReportAnalyzed} />
      </div>

      {/* Report Summary Display or Archive */}
      {activeReport && (
        <div className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Selected Report Clinical Analysis
          </h2>
          <ReportSummaryCard report={activeReport} />
        </div>
      )}

      {/* Past Reports List */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Medical Document Vault
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {reports.length} parsed records stored securely
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Search reports..."
              className="w-full rounded-full border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
        </div>

        <div className="space-y-2.5">
          {filteredReports.map((r) => (
            <div
              key={r.id}
              onClick={() => setActiveReport(r)}
              className={`flex items-center justify-between rounded-2xl border p-4 cursor-pointer transition-all ${
                activeReport?.id === r.id
                  ? 'border-blue-500 bg-blue-50/60 dark:border-blue-500 dark:bg-blue-950/30'
                  : 'border-slate-200/80 bg-slate-50/50 hover:bg-slate-100/80 dark:border-slate-800 dark:bg-slate-800/40'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950/80 dark:text-blue-400">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                    {r.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {r.facility} • {r.date}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="rounded-full bg-slate-200/60 px-2.5 py-0.5 text-[10px] font-semibold text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                  {r.fileType.toUpperCase()}
                </span>
                {r.riskLevel === 'moderate' && (
                  <span className="h-2 w-2 rounded-full bg-amber-500" />
                )}
                {r.riskLevel === 'low' && (
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
