import type { ReactNode } from 'react';

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={`rounded-sm border border-white/10 bg-white/[0.03] p-6 shadow-panel backdrop-blur-sm ${className}`}
    >
      {children}
    </div>
  );
}
