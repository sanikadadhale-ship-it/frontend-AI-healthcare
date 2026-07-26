import React from 'react';

interface EcgWaveProps {
  bpm?: number;
  height?: number;
  className?: string;
  showBpm?: boolean;
}

export const EcgWave: React.FC<EcgWaveProps> = ({
  bpm = 72,
  height = 48,
  className = '',
  showBpm = true,
}) => {
  return (
    <div className={`relative flex items-center gap-3 overflow-hidden rounded-2xl border border-emerald-200/80 bg-slate-950 px-3.5 py-2 text-white shadow-inner dark:border-emerald-900/60 ${className}`}>
      {showBpm && (
        <div className="flex items-center gap-2 shrink-0 border-r border-slate-800 pr-3">
          <div className="relative flex h-3 w-3 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </div>
          <div>
            <div className="flex items-baseline gap-1">
              <span className="font-mono text-xs font-black tracking-wider text-emerald-400">{bpm}</span>
              <span className="text-[9px] font-bold text-slate-400">BPM</span>
            </div>
            <span className="block text-[8px] font-semibold text-slate-500 uppercase tracking-widest">Sinus Rhythm</span>
          </div>
        </div>
      )}

      {/* SVG Animated Waveform */}
      <div className="relative flex-1 overflow-hidden" style={{ height: `${height}px` }}>
        <svg
          viewBox="0 0 500 100"
          preserveAspectRatio="none"
          className="h-full w-full stroke-emerald-400"
          style={{
            filter: 'drop-shadow(0px 0px 6px rgba(16, 185, 129, 0.8))',
          }}
        >
          {/* Grid Background Lines */}
          <pattern id="ecgGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(16, 185, 129, 0.08)" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#ecgGrid)" />

          {/* Static Waveform Path repeating */}
          <path
            d="M 0 50 L 50 50 L 60 50 L 70 35 L 80 65 L 90 20 L 105 90 L 120 10 L 135 60 L 145 50 L 200 50 L 210 50 L 220 35 L 230 65 L 240 20 L 255 90 L 270 10 L 285 60 L 295 50 L 350 50 L 360 50 L 370 35 L 380 65 L 390 20 L 405 90 L 420 10 L 435 60 L 445 50 L 500 50"
            fill="none"
            stroke="rgba(16, 185, 129, 0.25)"
            strokeWidth="2"
          />

          {/* Animated Sweeping High Contrast Waveform */}
          <path
            d="M 0 50 L 50 50 L 60 50 L 70 35 L 80 65 L 90 20 L 105 90 L 120 10 L 135 60 L 145 50 L 200 50 L 210 50 L 220 35 L 230 65 L 240 20 L 255 90 L 270 10 L 285 60 L 295 50 L 350 50 L 360 50 L 370 35 L 380 65 L 390 20 L 405 90 L 420 10 L 435 60 L 445 50 L 500 50"
            fill="none"
            stroke="#34D399"
            strokeWidth="3.5"
            strokeDasharray="100 400"
            className="animate-[ecgSweep_3s_linear_infinite]"
          />
        </svg>

        <style>{`
          @keyframes ecgSweep {
            0% {
              stroke-dashoffset: 500;
            }
            100% {
              stroke-dashoffset: 0;
            }
          }
        `}</style>
      </div>
    </div>
  );
};
