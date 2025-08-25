import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface TypewriterTextProps {
  text: string;
  className?: string;
  speed?: number;
  delay?: number;
  loop?: boolean;
  pauseDuration?: number;
}

const TypewriterText = ({ 
  text, 
  className = '', 
  speed = 100, 
  delay = 0, 
  loop = true, 
  pauseDuration = 2000 
}: TypewriterTextProps) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isStarted, setIsStarted] = useState(false);

  useEffect(() => {
    if (!isStarted) return;
    
    const timeout = setTimeout(() => {
      if (isPaused) {
        setIsPaused(false);
        if (loop) {
          setIsDeleting(true);
        }
        return;
      }

      if (!isDeleting && currentIndex < text.length) {
        // كتابة النص
        setDisplayText(text.slice(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      } else if (isDeleting && currentIndex > 0) {
        // حذف النص
        setDisplayText(text.slice(0, currentIndex - 1));
        setCurrentIndex(currentIndex - 1);
      } else if (!isDeleting && currentIndex === text.length) {
        // انتهى من الكتابة
        if (loop) {
          setIsPaused(true);
        }
      } else if (isDeleting && currentIndex === 0) {
        // انتهى من الحذف
        setIsDeleting(false);
      }
    }, isPaused ? pauseDuration : isDeleting ? speed / 2 : speed);

    return () => clearTimeout(timeout);
  }, [currentIndex, isDeleting, isPaused, text, speed, loop, pauseDuration, isStarted]);

  // تأخير البداية
  useEffect(() => {
    if (delay > 0) {
      const delayTimeout = setTimeout(() => {
        setIsStarted(true);
        setCurrentIndex(0);
      }, delay);
      return () => clearTimeout(delayTimeout);
    } else {
      // بدء فوري إذا لم يكن هناك تأخير
      setIsStarted(true);
      setCurrentIndex(0);
    }
  }, [delay]);

  return (
    <span className={className}>
      {displayText}
      <motion.span
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        className="inline-block ml-1"
      >
        |
      </motion.span>
    </span>
  );
};

export default TypewriterText;
