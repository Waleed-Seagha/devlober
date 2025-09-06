import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface Project3DViewerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  images: string[];
  category: string;
  date: string;
  location: string;
}

const Project3DViewer = ({ 
  isOpen, 
  onClose, 
  title, 
  images, 
  category, 
  date, 
  location 
}: Project3DViewerProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const { isChoco } = useTheme();

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        nextImage();
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlaying]);

  // Reset image index when modal opens
  useEffect(() => {
    if (isOpen) {
      setCurrentImageIndex(0);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <motion.div
        className={`relative w-full max-w-6xl h-[80vh] rounded-2xl overflow-hidden ${
          isChoco ? 'bg-background' : 'bg-gray-900'
        } shadow-2xl`}
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 50 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
      >
        {/* Header */}
        <div className={`absolute top-0 left-0 right-0 z-20 p-6 ${
          isChoco ? 'bg-gradient-to-b from-background/90 to-transparent' : 'bg-gradient-to-b from-gray-900/90 to-transparent'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className={`text-2xl font-bold mb-2 ${
                isChoco ? 'text-foreground' : 'text-white'
              }`}>
                {title}
              </h2>
              <div className="flex items-center gap-4 text-sm">
                <span className={`px-3 py-1 rounded-full ${
                  isChoco ? 'bg-primary/20 text-primary' : 'bg-blue-500/20 text-blue-400'
                }`}>
                  {category}
                </span>
                <span className={`${isChoco ? 'text-foreground/70' : 'text-gray-300'}`}>
                  {date}
                </span>
                <span className={`${isChoco ? 'text-foreground/70' : 'text-gray-300'}`}>
                  {location}
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className={`p-2 rounded-full hover:bg-white/10 transition-colors ${
                isChoco ? 'text-foreground' : 'text-white'
              }`}
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* 3D Image Viewer */}
        <div className="relative w-full h-full">
          <motion.div
            key={currentImageIndex}
            className="absolute inset-0"
            initial={{ 
              opacity: 0,
              rotateY: 90,
              scale: 0.8
            }}
            animate={{ 
              opacity: 1,
              rotateY: 0,
              scale: 1
            }}
            exit={{ 
              opacity: 0,
              rotateY: -90,
              scale: 0.8
            }}
            transition={{ 
              duration: 0.6,
              ease: "easeInOut"
            }}
            style={{
              transformStyle: 'preserve-3d',
              perspective: '1000px'
            }}
          >
            {/* Main Image */}
            <div className="w-full h-full flex items-center justify-center">
              <div className="relative w-full h-full">
                <div className={`w-full h-full bg-gradient-to-br ${
                  isChoco ? 'from-gray-200 to-gray-300' : 'from-gray-700 to-gray-800'
                } flex items-center justify-center text-lg ${
                  isChoco ? 'text-gray-600' : 'text-gray-400'
                }`}>
                  <div className="text-center">
                    <div className="text-4xl mb-4">🏗️</div>
                    <div className="text-xl font-bold mb-2">{title}</div>
                    <div className="text-base">صورة المشروع {currentImageIndex + 1}</div>
                    <div className="text-sm mt-2">عدد الصور: {images.length}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* 3D Effects */}
            <motion.div
              className="absolute inset-0"
              animate={{
                rotateY: [0, 5, -5, 0],
                rotateX: [0, 3, -3, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              style={{
                transformStyle: 'preserve-3d',
                perspective: '1000px'
              }}
            >
              {/* Glow Effect */}
              <div className={`absolute inset-0 rounded-2xl ${
                isChoco 
                  ? 'shadow-[0_0_50px_rgba(139,69,19,0.3)]' 
                  : 'shadow-[0_0_50px_rgba(0,191,255,0.3)]'
              }`} />
            </motion.div>
          </motion.div>

          {/* Navigation Controls */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20">
            <div className="flex items-center gap-4">
              {/* Previous Button */}
              <motion.button
                onClick={prevImage}
                className={`p-3 rounded-full ${
                  isChoco 
                    ? 'bg-primary/20 text-primary hover:bg-primary/30' 
                    : 'bg-blue-500/20 text-blue-400 hover:bg-blue-500/30'
                } transition-colors`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronLeft className="h-6 w-6" />
              </motion.button>

              {/* Auto-play Button */}
              <motion.button
                onClick={toggleAutoPlay}
                className={`p-3 rounded-full ${
                  isChoco 
                    ? 'bg-primary/20 text-primary hover:bg-primary/30' 
                    : 'bg-blue-500/20 text-blue-400 hover:bg-blue-500/30'
                } transition-colors`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {isAutoPlaying ? (
                  <Pause className="h-6 w-6" />
                ) : (
                  <Play className="h-6 w-6" />
                )}
              </motion.button>

              {/* Next Button */}
              <motion.button
                onClick={nextImage}
                className={`p-3 rounded-full ${
                  isChoco 
                    ? 'bg-primary/20 text-primary hover:bg-primary/30' 
                    : 'bg-blue-500/20 text-blue-400 hover:bg-blue-500/30'
                } transition-colors`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronRight className="h-6 w-6" />
              </motion.button>
            </div>
          </div>

          {/* Image Indicators */}
          <div className="absolute bottom-6 right-6 z-20">
            <div className="flex gap-2">
              {images.map((_, index) => (
                <motion.div
                  key={index}
                  className={`w-3 h-3 rounded-full cursor-pointer transition-colors ${
                    index === currentImageIndex
                      ? (isChoco ? 'bg-primary' : 'bg-blue-400')
                      : (isChoco ? 'bg-foreground/30' : 'bg-white/30')
                  }`}
                  onClick={() => setCurrentImageIndex(index)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                />
              ))}
            </div>
          </div>

          {/* 3D Rotation Indicator */}
          <div className="absolute top-6 right-6 z-20">
            <motion.div
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                isChoco 
                  ? 'bg-primary/20 text-primary' 
                  : 'bg-blue-500/20 text-blue-400'
              }`}
              animate={{
                rotate: [0, 360]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "linear"
              }}
            >
              3D
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Project3DViewer;
