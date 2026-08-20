import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { soundService } from '../../services/soundService';

export type ButtonVariant =
  | 'cerulean'
  | 'primary'
  | 'gold'
  | 'terracotta'
  | 'emerald'
  | 'success'
  | 'rose'
  | 'danger'
  | 'slate'
  | 'secondary'
  | 'outline'
  | 'ghost';

export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

interface TactileButtonProps extends Omit<HTMLMotionProps<'button'>, 'size'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children: React.ReactNode;
  icon?: React.ReactNode;
  active?: boolean;
  disableSound?: boolean;
}

export const TactileButton: React.FC<TactileButtonProps> = ({
  variant = 'cerulean',
  size = 'md',
  fullWidth = false,
  children,
  icon,
  active = false,
  disableSound = false,
  className = '',
  onClick,
  disabled,
  ...props
}) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!disabled) {
      if (!disableSound) {
        soundService.playClick();
      }
      onClick?.(e);
    }
  };

  const getVariantStyles = (): string => {
    if (disabled) {
      return 'bg-slate-800 border-b-4 border-slate-900 text-slate-500 cursor-not-allowed opacity-50 shadow-none';
    }

    switch (variant) {
      case 'primary':
      case 'cerulean':
        return active
          ? 'bg-cerulean-500 text-white border-b-2 border-cerulean-700 shadow-tactile-cerulean-active translate-y-[2px]'
          : 'bg-cerulean-600 hover:bg-cerulean-500 text-white border-b-4 border-cerulean-800 shadow-tactile-cerulean';

      case 'gold':
        return active
          ? 'bg-catalanGold-400 text-slate-950 border-b-2 border-catalanGold-700 shadow-tactile-gold-active translate-y-[2px]'
          : 'bg-catalanGold-500 hover:bg-catalanGold-400 text-slate-950 font-black border-b-4 border-catalanGold-700 shadow-tactile-gold';

      case 'terracotta':
        return active
          ? 'bg-terracotta-500 text-white border-b-2 border-terracotta-800 shadow-tactile-terracotta-active translate-y-[2px]'
          : 'bg-terracotta-600 hover:bg-terracotta-500 text-white border-b-4 border-terracotta-800 shadow-tactile-terracotta';

      case 'success':
      case 'emerald':
        return active
          ? 'bg-jade-500 text-white border-b-2 border-jade-600 shadow-tactile-emerald-active translate-y-[2px]'
          : 'bg-jade-500 hover:bg-jade-400 text-white border-b-4 border-emerald-700 shadow-tactile-emerald';

      case 'danger':
      case 'rose':
        return active
          ? 'bg-roseFeedback-500 text-white border-b-2 border-roseFeedback-600 shadow-tactile-rose-active translate-y-[2px]'
          : 'bg-roseFeedback-500 hover:bg-roseFeedback-400 text-white border-b-4 border-rose-700 shadow-tactile-rose';

      case 'secondary':
      case 'slate':
        return active
          ? 'bg-slate-700 text-white border-b-2 border-slate-900 shadow-tactile-slate-active translate-y-[2px]'
          : 'bg-slate-800 hover:bg-slate-750 text-slate-200 border-b-4 border-slate-900 shadow-tactile-slate';

      case 'outline':
        return active
          ? 'bg-slate-800 text-sky-300 border border-sky-500'
          : 'bg-transparent hover:bg-slate-800/60 text-slate-300 hover:text-white border border-slate-700 hover:border-slate-600';

      case 'ghost':
        return active
          ? 'bg-slate-800 text-white'
          : 'bg-transparent hover:bg-slate-800/50 text-slate-400 hover:text-slate-200';

      default:
        return 'bg-cerulean-600 text-white border-b-4 border-cerulean-800';
    }
  };

  const getSizeStyles = (): string => {
    switch (size) {
      case 'sm':
        return 'px-3 py-1.5 text-xs rounded-xl font-bold gap-1.5';
      case 'md':
        return 'px-5 py-2.5 text-sm rounded-2xl font-bold gap-2';
      case 'lg':
        return 'px-6 py-3.5 text-base rounded-2xl font-black gap-2.5';
      case 'xl':
        return 'px-8 py-4 text-lg rounded-3xl font-black gap-3 tracking-wide';
      default:
        return 'px-5 py-2.5 text-sm rounded-2xl font-bold gap-2';
    }
  };

  return (
    <motion.button
      whileHover={disabled ? undefined : { y: -1 }}
      whileTap={disabled ? undefined : { y: 3 }}
      transition={{ type: 'spring', stiffness: 500, damping: 25 }}
      onClick={handleClick}
      disabled={disabled}
      className={`
        relative inline-flex items-center justify-center
        select-none cursor-pointer uppercase font-sans tracking-wider
        transition-colors duration-150 active:border-b-2
        ${fullWidth ? 'w-full' : ''}
        ${getVariantStyles()}
        ${getSizeStyles()}
        ${className}
      `}
      {...props}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
    </motion.button>
  );
};
