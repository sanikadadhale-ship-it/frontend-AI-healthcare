import React, { useEffect } from 'react';
import { Mic, MicOff, Loader2 } from 'lucide-react';
import { useSpeechToText } from '../hooks/useSpeechToText';

interface VoiceInputButtonProps {
  onTranscriptChange: (text: string) => void;
  className?: string;
}

export const VoiceInputButton: React.FC<VoiceInputButtonProps> = ({
  onTranscriptChange,
  className = '',
}) => {
  const {
    isListening,
    transcript,
    error,
    isSupported,
    startListening,
    stopListening,
  } = useSpeechToText();

  useEffect(() => {
    if (transcript) {
      onTranscriptChange(transcript);
    }
  }, [transcript, onTranscriptChange]);

  const handleToggle = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  if (!isSupported) {
    return (
      <button
        disabled
        title="Speech recognition is not supported in this browser."
        className={`flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-600 opacity-60 cursor-not-allowed ${className}`}
      >
        <MicOff className="h-4 w-4" />
      </button>
    );
  }

  return (
    <div className="relative inline-flex items-center">
      {/* Listening Pulse Effect Ring */}
      {isListening && (
        <span className="absolute -inset-1 rounded-2xl bg-rose-500/30 animate-ping" />
      )}

      <button
        type="button"
        onClick={handleToggle}
        className={`relative flex h-10 w-10 items-center justify-center rounded-xl transition-all ${
          isListening
            ? 'bg-rose-600 text-white shadow-lg shadow-rose-500/30 scale-105'
            : 'bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-slate-800 dark:text-blue-400 dark:hover:bg-slate-700'
        } ${className}`}
        title={isListening ? 'Stop listening' : 'Voice Input (Speech-to-Text)'}
      >
        {isListening ? (
          <Mic className="h-4 w-4 animate-bounce" />
        ) : (
          <Mic className="h-4 w-4" />
        )}
      </button>

      {error && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 rounded-lg bg-rose-900 p-2 text-[10px] font-medium text-white shadow-xl z-50">
          {error}
        </div>
      )}
    </div>
  );
};
