'use client';

import { ReactNode } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassCardProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'violet' | 'static';
  hoverEffect?: boolean;
}

export default function GlassCard({
  children,
  className,
  variant = 'default',
  hoverEffect = true,
  ...props
}: GlassCardProps) {
  const baseClasses = {
    default: hoverEffect ? 'glass-card' : 'glass-card-static',
    violet: hoverEffect ? 'glass-card-violet' : 'glass-card-static',
    static: 'glass-card-static',
  };

  return (
    <motion.div
      className={cn(baseClasses[variant], className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
