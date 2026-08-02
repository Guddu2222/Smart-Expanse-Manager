import React from 'react';

export const LogoIcon = ({ className = "w-9 h-9" }) => {
  return (
    <svg 
      className={className} 
      viewBox="0 0 100 110" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Main Ribbon & Shield Gradient */}
        <linearGradient id="smartXmHexGrad" x1="10" y1="5" x2="90" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="40%" stopColor="#5B5CEB" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>

        <linearGradient id="barGrad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
        </linearGradient>

        <filter id="logoGlow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#5B5CEB" floodOpacity="0.3" />
        </filter>
      </defs>

      {/* Hexagonal Outer S-Shield Shape */}
      <g filter="url(#logoGlow)">
        {/* Upper S-Curve Ribbon */}
        <path 
          d="M 50 8 
             C 65 8, 82 17, 85 28 
             C 88 38, 78 48, 65 52 
             L 38 60 
             C 28 63, 20 70, 22 80 
             C 24 90, 36 98, 50 98 
             C 66 98, 80 88, 84 76 
             L 94 80 
             C 88 98, 70 108, 50 108 
             C 28 108, 10 96, 6 80 
             C 2 62, 18 50, 32 46 
             L 60 38 
             C 70 35, 74 30, 72 24 
             C 70 18, 60 16, 50 16 
             C 38 16, 26 22, 20 30 
             L 10 24 
             C 18 13, 34 8, 50 8 Z" 
          fill="url(#smartXmHexGrad)"
        />

        {/* Solid Hex Shield Ribbon Emblem */}
        <path 
          d="M 50 4 
             L 86 24 
             C 90 45, 90 65, 86 86 
             L 50 106 
             L 14 86 
             C 10 65, 10 45, 14 24 
             Z" 
          fill="url(#smartXmHexGrad)"
          style={{ display: 'none' }}
        />

        {/* Accurate Hexagonal S-Shield Path */}
        <path
          d="M 50 6
             L 86 26
             V 64
             L 70 74
             V 44
             C 70 36, 64 30, 52 30
             H 38
             L 32 42
             H 54
             C 62 42, 68 48, 68 56
             V 84
             L 50 94
             L 14 74
             V 36
             L 30 26
             V 56
             C 30 64, 36 70, 48 70
             H 62
             L 68 58
             H 46
             C 38 58, 32 52, 32 44
             V 16
             Z"
          fill="url(#smartXmHexGrad)"
          style={{ display: 'none' }}
        />
        
        {/* Precise SVG Polygon S-Shield Logo Path */}
        <path
          d="M 46 4 
             C 65 4, 86 16, 90 32 
             C 94 48, 78 60, 62 65 
             L 42 71 
             C 32 74, 28 80, 30 87 
             C 32 94, 42 100, 54 100 
             C 68 100, 80 92, 84 82 
             L 94 87 
             C 88 101, 72 108, 54 108 
             C 32 108, 16 98, 12 84 
             C 8 68, 22 56, 36 51 
             L 56 45 
             C 68 41, 72 35, 70 28 
             C 68 21, 58 14, 46 14 
             C 34 14, 22 20, 16 28 
             L 8 20 
             C 16 10, 30 4, 46 4 Z"
          fill="url(#smartXmHexGrad)"
        />

        {/* 3 Growth Bar Chart Columns (Inside Emblem) */}
        <rect x="36" y="78" width="6.5" height="14" rx="2" fill="url(#barGrad)" />
        <rect x="46.5" y="68" width="6.5" height="24" rx="2" fill="url(#barGrad)" />
        <rect x="57" y="58" width="6.5" height="34" rx="2" fill="url(#barGrad)" />
      </g>
    </svg>
  );
};

const Logo = ({ showSubtitle = true, iconOnly = false, className = "" }) => {
  if (iconOnly) {
    return <LogoIcon className={className || "w-9 h-9"} />;
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Emblem */}
      <LogoIcon className="w-10 h-10 flex-shrink-0" />

      {/* Brand Text */}
      <div className="flex flex-col">
        <div className="flex items-center text-xl font-extrabold tracking-tight leading-none">
          <span className="text-[#0F172A] dark:text-white">Smart</span>
          <span className="bg-gradient-to-r from-[#7C3AED] via-[#5B5CEB] to-[#2563EB] bg-clip-text text-transparent">
            XM
          </span>
        </div>
        {showSubtitle && (
          <span className="text-[9px] font-extrabold text-gray-400 dark:text-gray-500 uppercase tracking-[0.25em] mt-1">
            Finance, Simplified
          </span>
        )}
      </div>
    </div>
  );
};

export default Logo;
