import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { History, MessageSquare, Search, Trash2, ArrowRight, Calendar, Sparkles } from 'lucide-react';
import { chatService } from '../services/services';
import { ChatSession } from '../types';

export const ChatHistory: React.FC = () => {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    async function loadHistory() {
      try {
        const data = await chatService.getSessions();
        setSessions(data);
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    }
    loadHistory();
  }, []);

  const filtered = sessions.filter((s) =>
    s.title.toLowerCase().includes(search.toLowerCase()) ||
    s.lastMessage.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
            Clinical Chat History Archive
          </h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Review past voice interactions, symptom consultations, and report analysis threads.
          </p>
        </div>

        <Link
          to="/chat"
          className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-emerald-600/20 hover:bg-emerald-500 transition-all"
        >
          <Sparkles className="h-4 w-4" />
          Start New Consultation
        </Link>
      </div>

      {/* Search Filter Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search conversation topics (e.g., Blood Pressure, Cholesterol)..."
          className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
        />
      </div>

      {/* Sessions Grid */}
      <div className="space-y-3">
        {filtered.map((s) => (
          <div
            key={s.id}
            onClick={() => navigate(`/chat`)}
            className="group flex flex-col sm:flex-row sm:items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs hover:border-emerald-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-800 transition-all cursor-pointer space-y-3 sm:space-y-0"
          >
            <div className="flex items-start gap-3.5 max-w-2xl">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/80 dark:text-emerald-400 border border-emerald-200/80">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {s.title}
                  </h3>
                  <span className="rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200/80 px-2 py-0.5 text-[10px] font-bold dark:bg-emerald-950/60 dark:text-emerald-300">
                    {s.category.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  "{s.lastMessage}"
                </p>
                <div className="flex items-center gap-3 text-[11px] text-slate-400 pt-1">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {new Date(s.createdAt).toLocaleDateString()}
                  </span>
                  <span>{s.messageCount} messages exchanged</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center">
              <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                Resume
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
