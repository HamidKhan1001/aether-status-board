import React from 'react';

interface LoadingSpinnerProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeMap = {
  sm: 'h-4 w-4 border-2',
  md: 'h-8 w-8 border-2',
  lg: 'h-12 w-12 border-[3px]',
} as const;

export function LoadingSpinner({
  label,
  size = 'md',
}: LoadingSpinnerProps): React.ReactElement {
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div
        className={`animate-spin rounded-full border-indigo-500/30 border-t-indigo-400 ${sizeMap[size]}`}
        role="status"
        aria-label={label ?? 'Loading'}
      />
      {label && (
        <p className="text-sm font-medium text-slate-400">{label}</p>
      )}
    </div>
  );
}
