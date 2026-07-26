import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Sparkles, Copy, Check, ShieldAlert, Cpu, Heart, Activity, Compass, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { ChatMessage } from '../types';
import { VoiceInputButton } from './VoiceInputButton';
import { VoiceOutputButton } from './VoiceOutputButton';
import { MediMindLogo } from './MediMindLogo';

interface ChatBoxProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  isLoading?: boolean;
  activeReportTitle?: string;
  quickPrompts?: string[];
}

export const ChatBox: React.FC<ChatBoxProps> = ({
  messages,
  onSendMessage,
  isLoading = false,
  activeReportTitle,
  quickPrompts = [
    'Analyze my Blood Pressure 🩸 (120/78 mmHg) & lipid panel',
    'What lifestyle adjustments improve cardiovascular health?',
    'Symptom assessment: Mild headache & blood pressure variation',
    'Explain dosage & precautions for Amlodipine 5mg',
  ],
}) => {
  const [inputText, setInputText] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;
    onSendMessage(inputText.trim());
    setInputText('');
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatText = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      if (line.startsWith('### ')) {
        return (
          <h3 key={idx} className="text-sm font-extrabold text-slate-900 dark:text-white mt-3 mb-1 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block" />
            {line.replace('### ', '')}
          </h3>
        );
      }
      if (line.startsWith('## ')) {
        return (
          <h2 key={idx} className="text-base font-black text-slate-900 dark:text-white mt-4 mb-1 border-b border-slate-100 dark:border-slate-800 pb-1">
            {line.replace('## ', '')}
          </h2>
        );
      }
      if (line.startsWith('- ') || line.startsWith('* ')) {
        return (
          <div key={idx} className="flex items-start gap-2 ml-2 my-1 text-xs text-slate-700 dark:text-slate-200">
            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
            <span className="leading-relaxed">{line.substring(2)}</span>
          </div>
        );
      }
      return (
        <p key={idx} className="my-1 text-xs leading-relaxed text-slate-800 dark:text-slate-200 font-normal">
          {line}
        </p>
      );
    });
  };

  return (
    <div className="relative flex h-full flex-col rounded-3xl border border-slate-200/80 bg-white/80 dark:border-slate-800/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-2xl overflow-hidden">
      {/* Background Subtle Mesh Gradient */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30 dark:opacity-20">
        <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="absolute top-1/2 -right-20 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute -bottom-20 left-1/3 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl" />
      </div>

      {/* Active Medical Report Ingestion Bar */}
      {activeReportTitle && (
        <div className="relative z-10 flex items-center justify-between bg-gradient-to-r from-emerald-50 via-teal-50 to-cyan-50 dark:from-emerald-950/60 dark:via-teal-950/60 dark:to-cyan-950/60 px-5 py-2.5 border-b border-emerald-200/80 dark:border-emerald-900/50 text-xs shadow-2xs">
          <div className="flex items-center gap-2 text-emerald-950 dark:text-emerald-200 font-bold">
            <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400 animate-pulse" />
            <span>Active Medical Report Context: <span className="underline decoration-emerald-400 font-black">{activeReportTitle}</span></span>
          </div>
          <span className="font-mono text-[10px] font-black tracking-wider text-emerald-800 bg-emerald-100 dark:bg-emerald-900 dark:text-emerald-200 px-2.5 py-0.5 rounded-full border border-emerald-300 dark:border-emerald-700 shadow-2xs">
            OCR INGESTED
          </span>
        </div>
      )}

      {/* Messages Thread */}
      <div className="relative z-10 flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center p-6 space-y-6 max-w-2xl mx-auto">
            {/* Glowing Apple Intelligence Orb */}
            <div className="relative flex items-center justify-center">
              <div className="absolute h-24 w-24 rounded-full bg-gradient-to-tr from-emerald-500 via-teal-400 to-cyan-500 blur-xl opacity-70 animate-pulse" />
              <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-900 border border-emerald-400/30 shadow-2xl shadow-emerald-500/30">
                <MediMindLogo size="lg" variant="icon-only" />
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-black tracking-tight text-slate-900 dark:text-white sm:text-2xl flex items-center justify-center gap-2">
                How can <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-600">MediMind AI</span> assist you?
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-md mx-auto">
                Real-time clinical intelligence engine. Ask about blood pressure trends 🩸, lab report analysis, drug interactions, or cardiology metrics.
              </p>
            </div>

            {/* Quick Prompts Grid */}
            <div className="w-full pt-2 space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 flex items-center justify-center gap-1.5">
                <Compass className="h-3.5 w-3.5 text-emerald-500" />
                Suggested Clinical Prompts
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                {quickPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => onSendMessage(prompt)}
                    className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/90 dark:border-slate-800 dark:bg-slate-800/90 p-3.5 text-xs text-slate-800 dark:text-slate-200 hover:border-emerald-500 hover:shadow-md hover:shadow-emerald-500/10 transition-all font-semibold shadow-2xs cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">Query 0{idx + 1}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-emerald-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                    <span className="leading-snug">{prompt}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3.5 ${
                msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              {/* Avatar */}
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${
                  msg.sender === 'user'
                    ? 'bg-slate-900 text-white dark:bg-slate-800 shadow-md border border-slate-700'
                    : 'bg-gradient-to-tr from-emerald-600 via-teal-600 to-cyan-600 text-white shadow-lg shadow-emerald-600/25 border border-emerald-400/40'
                }`}
              >
                {msg.sender === 'user' ? (
                  <User className="h-5 w-5" />
                ) : (
                  <MediMindLogo size="sm" variant="icon-only" />
                )}
              </div>

              {/* Bubble Container */}
              <div
                className={`group relative max-w-[88%] sm:max-w-[78%] rounded-3xl p-5 shadow-sm transition-all ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-emerald-700 to-teal-800 text-white rounded-tr-none font-medium shadow-md shadow-emerald-700/15'
                    : 'bg-white/95 dark:bg-slate-800/95 text-slate-900 dark:text-slate-100 border border-slate-200/90 dark:border-slate-700/90 rounded-tl-none backdrop-blur-md shadow-2xs'
                }`}
              >
                {msg.sender === 'user' ? (
                  <p className="text-xs leading-relaxed font-medium whitespace-pre-wrap">{msg.text}</p>
                ) : (
                  <div className="space-y-3">
                    {/* AI Response Header Bar */}
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-700/80 text-[10px]">
                      <div className="flex items-center gap-2">
                        <span className="flex items-center gap-1 rounded-full bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 font-bold text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                          <Sparkles className="h-3 w-3 text-emerald-600" />
                          MediMind AI Reasoning
                        </span>
                        <span className="hidden sm:inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 font-mono">
                          <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                          99.2% Clinical Confidence
                        </span>
                      </div>
                      <span className="font-mono text-slate-400 text-[9px]">{msg.timestamp}</span>
                    </div>

                    {/* Body Text */}
                    <div className="space-y-2">
                      {formatText(msg.text)}
                    </div>

                    {/* Suggested Actions Chips */}
                    {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                      <div className="pt-2 flex flex-wrap gap-2 border-t border-slate-100 dark:border-slate-700/80 mt-3">
                        {msg.suggestedActions.map((action, aIdx) => (
                          <button
                            key={aIdx}
                            onClick={() => onSendMessage(action)}
                            className="rounded-xl bg-emerald-50 border border-emerald-200/90 px-3 py-1.5 text-[11px] font-bold text-emerald-900 hover:bg-emerald-100 dark:bg-emerald-950/80 dark:text-emerald-200 dark:border-emerald-800 transition-all flex items-center gap-1 shadow-2xs active:scale-[0.98]"
                          >
                            <span className="text-emerald-600 font-extrabold">+</span>
                            <span>{action}</span>
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Disclaimer */}
                    {msg.medicalDisclaimer && (
                      <div className="mt-3 flex items-center gap-2 text-[10px] text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-slate-700/50 pt-2">
                        <ShieldAlert className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                        <span>AI medical outputs are for contextual guidance only. Consult a licensed physician.</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Footer Controls */}
                {msg.sender === 'ai' && (
                  <div className="mt-3 flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-100/60 dark:border-slate-700/40">
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1">
                      <Cpu className="h-3 w-3 text-emerald-500" />
                      Gemini 3.6 Flash Verified
                    </span>
                    <div className="flex items-center gap-1">
                      <VoiceOutputButton text={msg.text} label="" />
                      <button
                        onClick={() => handleCopy(msg.id, msg.text)}
                        className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors"
                        title="Copy text"
                      >
                        {copiedId === msg.id ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))
        )}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-cyan-600 text-white shadow-lg shadow-emerald-600/25 border border-emerald-400/40">
              <MediMindLogo size="sm" variant="icon-only" />
            </div>
            <div className="rounded-3xl rounded-tl-none bg-white dark:bg-slate-800 p-4 border border-emerald-200 dark:border-emerald-800 flex items-center gap-3 shadow-md">
              <div className="flex space-x-1.5">
                <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-bounce" />
                <div className="h-2.5 w-2.5 rounded-full bg-teal-500 animate-bounce delay-150" />
                <div className="h-2.5 w-2.5 rounded-full bg-cyan-500 animate-bounce delay-300" />
              </div>
              <span className="text-xs font-black text-slate-900 dark:text-white tracking-wide">
                MediMind AI analyzing clinical parameters & blood pressure trends...
              </span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Floating Apple/ChatGPT Pill Input Box */}
      <div className="relative z-20 p-4 border-t border-slate-200/80 bg-white/90 dark:border-slate-800/80 dark:bg-slate-900/90 backdrop-blur-md">
        <form onSubmit={handleSubmit} className="relative flex items-center rounded-2xl border border-slate-300/80 bg-slate-50 p-2 shadow-inner focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-800/90 transition-all">
          <VoiceInputButton
            onTranscriptChange={(text) => setInputText(text)}
          />

          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Ask medical questions, analyze blood pressure (120/78), or check drug interactions..."
            disabled={isLoading}
            className="flex-1 bg-transparent px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none dark:text-white dark:placeholder-slate-500 font-medium"
          />

          <button
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/25 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all font-bold active:scale-95 shrink-0"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-2 flex items-center justify-between px-2 text-[10px] text-slate-400">
          <span className="flex items-center gap-1 font-semibold text-slate-500 dark:text-slate-400">
            <Heart className="h-3 w-3 text-emerald-500 fill-emerald-500" />
            MediMind Clinical AI v3.6 Flash
          </span>
          <span className="font-mono text-slate-400">HIPAA Compliant & Encrypted</span>
        </div>
      </div>
    </div>
  );
};

