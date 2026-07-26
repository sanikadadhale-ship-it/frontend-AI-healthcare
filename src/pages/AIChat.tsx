import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Sparkles, FileText, Cpu, ShieldCheck } from 'lucide-react';
import { ChatBox } from '../components/ChatBox';
import { MediMindLogo } from '../components/MediMindLogo';
import { chatService, reportsService } from '../services/services';
import { ChatMessage, MedicalReport } from '../types';
import { mockChatSessions } from '../utils/mockData';

export const AIChat: React.FC = () => {
  const [searchParams] = useSearchParams();
  const queryPrompt = searchParams.get('q');
  const queryReportId = searchParams.get('reportId');

  const [messages, setMessages] = useState<ChatMessage[]>(mockChatSessions[0].messages);
  const [isLoading, setIsLoading] = useState(false);
  const [reports, setReports] = useState<MedicalReport[]>([]);
  const [selectedReportId, setSelectedReportId] = useState<string>(queryReportId || '');

  useEffect(() => {
    async function init() {
      try {
        const rList = await reportsService.getReports();
        setReports(rList);
      } catch {
        // ignore
      }
    }
    init();
  }, []);

  useEffect(() => {
    if (queryPrompt) {
      handleSendMessage(queryPrompt);
    }
  }, [queryPrompt]);

  const handleSendMessage = async (text: string) => {
    const userMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const responseMsg = await chatService.sendMessage(text, selectedReportId);
      setMessages((prev) => [...prev, responseMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `msg_err_${Date.now()}`,
          sender: 'ai',
          text: 'I encountered an error connecting to the AI medical server. Please check your network connection or try again.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const activeReport = reports.find((r) => r.id === selectedReportId);

  return (
    <div className="flex h-[calc(100vh-6rem)] flex-col space-y-4 pb-4">
      {/* Top Context Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-3xl border border-slate-200/90 bg-white/90 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-3">
          <MediMindLogo size="sm" showTagline={false} />
          <div className="border-l border-slate-200 dark:border-slate-800 pl-3">
            <h1 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              Clinical Intelligence Hub
              <span className="font-mono text-[9px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 px-2 py-0.5 rounded-full dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800 flex items-center gap-1">
                <ShieldCheck className="h-3 w-3 text-emerald-600" />
                Gemini 3.6 Flash
              </span>
            </h1>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Real-time cardiovascular telemetry & lab OCR reasoning engine
            </p>
          </div>
        </div>

        {/* Report Selector Dropdown */}
        <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
          <FileText className="h-4 w-4 text-emerald-600 dark:text-emerald-400 ml-1.5 shrink-0" />
          <select
            value={selectedReportId}
            onChange={(e) => setSelectedReportId(e.target.value)}
            className="rounded-xl border-none bg-transparent px-2 py-1 text-xs font-bold text-slate-800 focus:outline-none dark:text-slate-200 cursor-pointer"
          >
            <option value="">No Active Report Selected</option>
            {reports.map((r) => (
              <option key={r.id} value={r.id}>
                Context: {r.title} ({r.date})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Chat Box Container */}
      <div className="flex-1 min-h-0">
        <ChatBox
          messages={messages}
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          activeReportTitle={activeReport?.title}
        />
      </div>
    </div>
  );
};

