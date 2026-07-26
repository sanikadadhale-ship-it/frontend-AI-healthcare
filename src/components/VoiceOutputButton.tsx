import React from 'react';
import { Volume2, VolumeX, Pause, Play } from 'lucide-react';
import { useTextToSpeech } from '../hooks/useTextToSpeech';

interface VoiceOutputButtonProps {
  text: string;
  className?: string;
  label?: string;
}

export const VoiceOutputButton: React.FC<VoiceOutputButtonProps> = ({
  text,
  className = '',
  label = 'Read Aloud',
}) => {
  const { speak, pause, resume, stop, isPlaying, isPaused, isSupported } = useTextToSpeech();

  if (!isSupported) return null;

  const handleClick = () => {
    if (!isPlaying) {
      speak(text);
    } else if (isPaused) {
      resume();
    } else {
      pause();
    }
  };

  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        onClick={handleClick}
        className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
          isPlaying
            ? 'bg-blue-600 text-white shadow-sm ring-2 ring-blue-400/30'
            : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
        } ${className}`}
        title={isPlaying ? (isPaused ? 'Resume' : 'Pause speech') : 'Read response aloud'}
      >
        {isPlaying && !isPaused ? (
          <>
            <Pause className="h-3.5 w-3.5 text-white" />
            <span className="flex items-center gap-0.5">
              <span className="h-2 w-0.5 animate-pulse bg-white" />
              <span className="h-3 w-0.5 animate-pulse bg-white delay-75" />
              <span className="h-1.5 w-0.5 animate-pulse bg-white delay-150" />
            </span>
          </>
        ) : (
          <>
            <Volume2 className="h-3.5 w-3.5" />
            {label && <span>{isPaused ? 'Resume' : label}</span>}
          </>
        )}
      </button>

      {isPlaying && (
        <button
          type="button"
          onClick={stop}
          className="rounded-lg p-1 text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          title="Stop Speech"
        >
          <VolumeX className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
};
