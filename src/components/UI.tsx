import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface ProgressBarProps {
  value: number;
  max: number;
  color?: string;
  label?: string;
  unit?: string;
  className?: string;
}

export function ProgressBar({ value, max, color = "bg-brand", label, unit, className }: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={cn("w-full", className)}>
      <div className="flex justify-between items-end mb-2">
        {label && <span className="text-sm font-medium text-neutral-400">{label}</span>}
        <span className="text-sm font-bold">
          {value} / {max} <span className="text-neutral-500 font-normal">{unit}</span>
        </span>
      </div>
      <div className="h-2.5 w-full bg-neutral-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={cn("h-full rounded-full", color)}
        />
      </div>
    </div>
  );
}

export function Card({ children, className, title, subtitle }: { children: React.ReactNode, className?: string, title?: string, subtitle?: string }) {
  return (
    <div className={cn("bg-card-dark border border-border-dark rounded-2xl p-5", className)}>
      {(title || subtitle) && (
        <div className="mb-4">
          {title && <h3 className="text-lg font-bold group-hover:text-brand transition-colors">{title}</h3>}
          {subtitle && <p className="text-sm text-neutral-400">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  );
}
