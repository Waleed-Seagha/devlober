import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface AnimatedTextProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
  animation?: 'fadeIn' | 'slideUp' | 'slideDown' | 'slideLeft' | 'slideRight' | 'scale' | 'typewriter';
}

const AnimatedText = ({
  children,
  className,
  delay = 0,
  duration = 0.5,
  as = 'div',
  animation = 'fadeIn',
}: AnimatedTextProps) => {
  // Animation variants
  const variants = {
    fadeIn: {
      hidden: { opacity: 0 },
      visible: { opacity: 1 },
    },
    slideUp: {
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0 },
    },
    slideDown: {
      hidden: { opacity: 0, y: -20 },
      visible: { opacity: 1, y: 0 },
    },
    slideLeft: {
      hidden: { opacity: 0, x: 20 },
      visible: { opacity: 1, x: 0 },
    },
    slideRight: {
      hidden: { opacity: 0, x: -20 },
      visible: { opacity: 1, x: 0 },
    },
    scale: {
      hidden: { opacity: 0, scale: 0.8 },
      visible: { opacity: 1, scale: 1 },
    },
  };

  // For typewriter effect
  const isTypewriter = animation === 'typewriter';
  const text = typeof children === 'string' ? children : '';
  const letters = Array.from(text);

  // Typewriter container variants
  const typewriterContainerVariants = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: delay },
    }),
  };

  // Typewriter letter variants
  const typewriterLetterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  // Render the appropriate component based on 'as' prop
  const Component = motion[as];

  if (isTypewriter && typeof children === 'string') {
    return (
      <motion.div
        className={cn('inline-block', className)}
        variants={typewriterContainerVariants}
        initial="hidden"
        animate="visible"
      >
        {letters.map((letter, index) => (
          <motion.span
            key={index}
            variants={typewriterLetterVariants}
            className="inline-block"
          >
            {letter === ' ' ? '\u00A0' : letter}
          </motion.span>
        ))}
      </motion.div>
    );
  }

  return (
    <Component
      className={className}
      initial="hidden"
      animate="visible"
      variants={variants[animation]}
      transition={{ duration, delay, ease: 'easeOut' }}
    >
      {children}
    </Component>
  );
};

export default AnimatedText;