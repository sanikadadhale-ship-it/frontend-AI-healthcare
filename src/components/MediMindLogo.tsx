import React from 'react';

interface MediMindLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  variant?: 'full' | 'icon-only';
  lightText?: boolean;
}

export const MediMindLogo: React.FC<MediMindLogoProps> = ({
  className = '',
  size = 'md',
  showTagline = false,
  variant = 'full',
  lightText = false,
}) => {
  const sizeMap = {
    sm: { icon: 'h-8 w-8', text: 'text-lg', tagline: 'text-[8px]' },
    md: { icon: 'h-10 w-10', text: 'text-xl', tagline: 'text-[9px]' },
    lg: { icon: 'h-14 w-14', text: 'text-2xl', tagline: 'text-[10px]' },
    xl: { icon: 'h-24 w-24', text: 'text-4xl', tagline: 'text-xs' },
  };

  const selectedSize = sizeMap[size] || sizeMap.md;

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Brain + Heart Hybrid Symbol */}
      <div className={`relative shrink-0 ${selectedSize.icon}`}>
        <svg
          viewBox="0 0 300 300"
          className="h-full w-full drop-shadow-[0_0_12px_rgba(16,185,129,0.3)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="logoBrainGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="50%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
            <linearGradient id="logoHeartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="60%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
            <linearGradient id="logoTextGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="50%" stopColor="#0891B2" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>

          {/* Left Brain Circuit */}
          <g>
            <path
              d="M 140 50 C 115 40, 80 55, 65 80 C 45 105, 45 140, 55 170 C 45 190, 40 220, 55 250 C 70 280, 105 295, 135 298 C 150 298, 155 270, 155 240"
              fill="none"
              stroke="url(#logoBrainGrad)"
              strokeWidth="10"
              strokeLinecap="round"
            />
            {/* Mesh lines */}
            <line x1="75" y1="100" x2="110" y2="130" stroke="url(#logoBrainGrad)" strokeWidth="4" />
            <line x1="110" y1="130" x2="85" y2="170" stroke="url(#logoBrainGrad)" strokeWidth="4" />
            <line x1="85" y1="170" x2="125" y2="190" stroke="url(#logoBrainGrad)" strokeWidth="4" />
            <line x1="125" y1="190" x2="75" y2="230" stroke="url(#logoBrainGrad)" strokeWidth="4" />
            <line x1="110" y1="130" x2="145" y2="150" stroke="url(#logoBrainGrad)" strokeWidth="4" />
            <line x1="145" y1="150" x2="135" y2="220" stroke="url(#logoBrainGrad)" strokeWidth="4" />

            {/* Circuit Bus Lines down */}
            <path d="M 110 240 L 130 255 L 130 290" fill="none" stroke="url(#logoBrainGrad)" strokeWidth="5" />
            <path d="M 130 220 L 148 238 L 148 290" fill="none" stroke="url(#logoBrainGrad)" strokeWidth="5" strokeLinejoin="round" />

            {/* Nodes */}
            <circle cx="75" cy="100" r="8" fill="#10B981" />
            <circle cx="110" cy="130" r="9" fill="#06B6D4" />
            <circle cx="85" cy="170" r="8" fill="#10B981" />
            <circle cx="125" cy="190" r="9" fill="#3B82F6" />
            <circle cx="75" cy="230" r="8" fill="#06B6D4" />
            <circle cx="145" cy="150" r="8" fill="#10B981" />
            <circle cx="130" cy="290" r="6" fill="#06B6D4" />
            <circle cx="148" cy="290" r="6" fill="#3B82F6" />
          </g>

          {/* Right Heart with ECG */}
          <g>
            <path
              d="M 160 65 C 180 40, 225 35, 255 60 C 290 90, 290 140, 265 190 C 235 240, 180 280, 160 295"
              fill="none"
              stroke="url(#logoHeartGrad)"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d="M 160 170 L 195 170 L 205 130 L 220 200 L 235 145 L 247 180 L 255 170 L 270 170"
              fill="none"
              stroke="#34D399"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Top Right Floating Cubes */}
          <g fill="#06B6D4">
            <rect x="260" y="40" width="14" height="14" rx="3" />
            <rect x="280" y="40" width="14" height="14" rx="3" />
            <rect x="280" y="60" width="14" height="14" rx="3" />
          </g>
        </svg>
      </div>

      {/* Wordmark */}
      {variant === 'full' && (
        <div className="flex flex-col">
          <div className={`font-black tracking-tight leading-none ${selectedSize.text}`}>
            <span className={lightText ? 'text-white' : 'text-slate-900 dark:text-white font-black'}>
              Medi
            </span>
            <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 font-black">
              Mind
              {/* Leaf Icon on the 'i' */}
              <span className="absolute -top-1 left-[14px] text-emerald-500 text-[10px]">🍃</span>
            </span>
          </div>

          {showTagline && (
            <div className={`mt-1 font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400 ${selectedSize.tagline}`}>
              AI-POWERED • HEART-CENTERED
            </div>
          )}
        </div>
      )}
    </div>
  );
};
