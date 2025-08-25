import { motion } from 'framer-motion';
import { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface AnimatedButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg';
  className?: string;
}

const AnimatedButton = ({
  children,
  variant = 'default',
  size = 'default',
  className,
  ...props
}: AnimatedButtonProps) => {
  // Base styles
  const baseStyles = cn(
    'relative inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background disabled:opacity-50 disabled:pointer-events-none',
    // Size variants
    {
      'h-10 py-2 px-4': size === 'default',
      'h-9 px-3': size === 'sm',
      'h-11 px-8': size === 'lg',
    },
    // Color variants
    {
      'bg-primary text-primary-foreground hover:bg-primary/90': variant === 'default',
      'border border-border bg-transparent hover:bg-accent/20 text-foreground': variant === 'outline',
      'hover:bg-accent/20 text-foreground': variant === 'ghost',
    },
    className
  );

  return (
    <motion.button
      className={baseStyles}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      
      {/* Animated background effect */}
      <motion.span
        className="absolute inset-0 rounded-md bg-accent/0"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 0.1 }}
        transition={{ duration: 0.2 }}
      />
      
      {/* Animated border effect */}
      {variant === 'outline' && (
        <motion.span
          className="absolute inset-0 rounded-md border border-border"
          initial={{ opacity: 1 }}
          whileHover={{ opacity: 0.5, borderWidth: '2px' }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.button>
  );
};

export { AnimatedButton };