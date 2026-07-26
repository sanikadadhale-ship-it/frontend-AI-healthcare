import React, { useState } from 'react';
import { Server, CheckCircle2, AlertCircle, X, RefreshCw, Shield, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface ServerConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ServerConfigModal: React.FC<ServerConfigModalProps> = ({ isOpen, onClose }) => {
  const { apiConfig, updateApiConfig, testFastApiConnection } = useAuth();

  const [url, setUrl] = useState(apiConfig.fastApiBaseUrl);
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success?: boolean; message?: string } | null>(null);

  if (!isOpen) return null;

  const handleTest = async () => {
    setIsTesting(true);
    setTestResult(null);
    updateApiConfig({ fastApiBaseUrl: url });
    const result = await testFastApiConnection();
    setIsTesting(false);
    setTestResult(result);
  };

  const handleSave = () => {
    updateApiConfig({
      fastApiBaseUrl: url,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900 space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950/80 dark:text-blue-400">
              <Server className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                FastAPI Backend Integration
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Connect MediMind frontend to your custom FastAPI server
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Server Endpoint URL input */}
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              FastAPI Server Base Endpoint URL:
            </label>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="http://localhost:8000 or https://your-fastapi-domain.com"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white font-mono"
            />
            <p className="mt-1 text-[11px] text-slate-400">
              Expected health endpoint: <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">{url}/health</code>
            </p>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handleTest}
              disabled={isTesting}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              {isTesting ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Zap className="h-3.5 w-3.5 text-blue-500" />}
              Test Connection
            </button>

            {/* Toggle FastAPI Mode */}
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={apiConfig.useFastApi}
                onChange={(e) => updateApiConfig({ useFastApi: e.target.checked })}
                className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
              />
              Enable FastAPI Mode
            </label>
          </div>

          {/* Test Feedback Result */}
          {testResult && (
            <div
              className={`flex items-start gap-2.5 rounded-2xl p-3.5 text-xs font-medium ${
                testResult.success
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900/40'
                  : 'bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900/40'
              }`}
            >
              {testResult.success ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
              )}
              <div>
                <p className="font-bold">{testResult.success ? 'Connected!' : 'Server Unavailable'}</p>
                <p className="mt-0.5 text-[11px] leading-relaxed">{testResult.message}</p>
              </div>
            </div>
          )}

          {/* Fallback Notice */}
          <div className="rounded-2xl bg-blue-50/60 p-3.5 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/30 text-xs text-blue-900 dark:text-blue-200 space-y-1">
            <p className="font-bold flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-blue-600" />
              Built-In Gemini AI Fallback
            </p>
            <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
              When FastAPI is disabled or unavailable, MediMind AI seamlessly utilizes the server-side Gemini 3.6 Flash engine for report analysis, chat, and symptom checks.
            </p>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={onClose}
            className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Close
          </button>
          <button
            onClick={handleSave}
            className="rounded-xl bg-blue-600 px-5 py-2 text-xs font-semibold text-white shadow-md shadow-blue-500/20 hover:bg-blue-700 transition-all"
          >
            Save Configuration
          </button>
        </div>
      </div>
    </div>
  );
};
