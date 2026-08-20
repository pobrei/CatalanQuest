import React from 'react';

interface ProgressBarProps {
  progress: number; // 0 to 100
  color?: 'cerulean' | 'gold' | 'emerald' | 'rose' | 'terracotta';
  height?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  color = 'cerulean',
  height = 'md',
  showLabel = false,
  className = '',
}) => {
  const clampedProgress = Math.min(100, Math.max(0, progress));

  const getColorClass = () => {
    switch (color) {
      case 'cerulean':
        return 'bg-gradient-to-r from-sky-500 to-cerulean-600';
      case 'gold':
        return 'bg-gradient-to-r from-amber-400 to-amber-500';
      case 'emerald':
        return 'bg-gradient-to-r from-emerald-400 to-emerald-600';
      case 'rose':
        return 'bg-gradient-to-r from-rose-500 to-rose-600';
      case 'terracotta':
        return 'bg-gradient-to-r from-orange-500 to-terracotta-600';
      default:
        return 'bg-cerulean-600';
    }
  };

  const getHeightClass = () => {
    switch (height) {
      case 'sm':
        return 'h-2';
      case 'md':
        return 'h-3.5';
      case 'lg':
        return 'h-5';
      default:
        return 'h-3.5';
    }
  };

  return (
    <div className={`w-full flex items-center gap-3 ${className}`}>
      <div className={`w-full bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700/80 ${getHeightClass()}`}>
        <div
          className={`h-full rounded-full transition-all duration-300 relative shadow-inner ${getColorClass()}`}
          style={{ width: `${clampedProgress}%` }}
        >
          {/* Highlight line on top for tactile 3D effect */}
          <div className="absolute inset-x-1 top-0.5 h-1/3 bg-white/30 rounded-full" />
        </div>
      </div>
      {showLabel && (
        <span className="text-xs font-bold text-slate-400 min-w-[3rem] text-right">
          {Math.round(clampedProgress)}%
        </span>
      )}
    </div>
  );
};
