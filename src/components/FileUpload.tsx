import React, { useState, useRef } from 'react';
import { FileText, UploadCloud, X, CheckCircle2, AlertCircle, Loader2, Image as ImageIcon, FileCode } from 'lucide-react';
import { MedicalReport } from '../types';
import { reportsService } from '../services/services';

interface FileUploadProps {
  onReportAnalyzed?: (report: MedicalReport) => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onReportAnalyzed }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [patientNotes, setPatientNotes] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [successReport, setSuccessReport] = useState<MedicalReport | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const allowedTypes = [
    'application/pdf',
    'image/jpeg',
    'image/png',
    'image/webp',
    'text/plain',
    'application/dicom',
  ];

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    setError(null);
    setSuccessReport(null);

    // Validate size (max 25MB)
    if (file.size > 25 * 1024 * 1024) {
      setError('File size exceeds maximum limit of 25 MB.');
      return;
    }

    setSelectedFile(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const startUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    setUploadProgress(15);
    setError(null);

    try {
      // Simulate progress ticks for rich visual feedback
      const timer = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 85) {
            clearInterval(timer);
            return 90;
          }
          return prev + 25;
        });
      }, 400);

      const report = await reportsService.uploadAndAnalyzeReport(selectedFile, { patientNotes });
      
      clearInterval(timer);
      setUploadProgress(100);
      setIsUploading(false);
      setSuccessReport(report);
      if (onReportAnalyzed) {
        onReportAnalyzed(report);
      }
    } catch (err) {
      setIsUploading(false);
      setUploadProgress(0);
      setError('An error occurred during medical report parsing. Please try again.');
    }
  };

  const clearFile = () => {
    setSelectedFile(null);
    setSuccessReport(null);
    setError(null);
    setUploadProgress(0);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const getFileIcon = (file: File) => {
    if (file.type.startsWith('image/')) return <ImageIcon className="h-8 w-8 text-blue-500" />;
    if (file.name.endsWith('.dcm') || file.name.endsWith('.dicom')) return <FileCode className="h-8 w-8 text-indigo-500" />;
    return <FileText className="h-8 w-8 text-blue-600" />;
  };

  return (
    <div className="w-full space-y-4">
      {/* Drag and Drop Zone */}
      {!selectedFile && (
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-all cursor-pointer ${
            dragActive
              ? 'border-blue-500 bg-blue-50/80 dark:border-blue-400 dark:bg-blue-950/40 scale-[1.01]'
              : 'border-slate-300 bg-slate-50/50 hover:border-blue-400 hover:bg-slate-100/60 dark:border-slate-700 dark:bg-slate-800/40 dark:hover:border-slate-600'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            onChange={(e) => handleFiles(e.target.files)}
            accept=".pdf,.dcm,.dicom,.jpg,.jpeg,.png,.txt"
            className="hidden"
          />

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-950/80 dark:text-blue-400 mb-3 shadow-inner">
            <UploadCloud className="h-7 w-7" />
          </div>

          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
            Upload Medical Report or DICOM Scan
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 max-w-sm">
            Drag & drop your lab results, X-rays, blood panels, or prescriptions here, or click to browse.
          </p>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {['PDF Reports', 'DICOM Scans', 'JPEG / PNG', 'Lab TXT'].map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-slate-600 shadow-sm border border-slate-200 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Selected File Card */}
      {selectedFile && !successReport && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 shadow-sm space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800">
                {getFileIcon(selectedFile)}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">
                  {selectedFile.name}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB • {selectedFile.type || 'Medical File'}
                </p>
              </div>
            </div>

            {!isUploading && (
              <button
                onClick={clearFile}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Patient Notes */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Optional Patient Symptoms or Clinical Notes:
            </label>
            <textarea
              rows={2}
              value={patientNotes}
              onChange={(e) => setPatientNotes(e.target.value)}
              placeholder="e.g. Fasting report taken on Thursday. Experiencing mild fatigue in the afternoon."
              disabled={isUploading}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder-slate-500"
            />
          </div>

          {/* Progress Bar */}
          {isUploading && (
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-blue-600 dark:text-blue-400 flex items-center gap-1.5">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Running MediMind Clinical OCR & AI Extraction...
                </span>
                <span className="text-slate-500">{uploadProgress}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Action Button */}
          {!isUploading && (
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={clearFile}
                className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                onClick={startUpload}
                className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2 text-xs font-semibold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition-all"
              >
                <UploadCloud className="h-4 w-4" />
                Analyze Medical Report
              </button>
            </div>
          )}
        </div>
      )}

      {/* Success Notification */}
      {successReport && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 dark:border-emerald-900/40 dark:bg-emerald-950/30">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-6 w-6 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                  Report Processed Successfully!
                </h4>
                <p className="text-[11px] text-emerald-700 dark:text-emerald-300 mt-0.5">
                  Extracted findings for <span className="font-semibold">{successReport.title}</span>.
                </p>
              </div>
            </div>
            <button
              onClick={clearFile}
              className="text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-300"
            >
              Upload Another
            </button>
          </div>
        </div>
      )}

      {/* Error Alert */}
      {error && (
        <div className="flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-800 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-300">
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};
