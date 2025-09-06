import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

type LogoCubeProps = {
  companyName?: string;
  size?: number;
};

export default function LogoCube({ companyName = 'xbuild', size = 120 }: LogoCubeProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isMoving, setIsMoving] = useState(false);

  useEffect(() => {
    const moveCube = () => {
      if (isMoving) return;
      
      setIsMoving(true);
      const newX = Math.random() * (window.innerWidth - size);
      const newY = Math.random() * (window.innerHeight - size);
      
      setPosition({ x: newX, y: newY });
      
      setTimeout(() => setIsMoving(false), 2000);
    };

    const interval = setInterval(moveCube, 8000);
    return () => clearInterval(interval);
  }, [size, isMoving]);

  return (
    <motion.div
      className="fixed z-40 pointer-events-none"
      style={{
        width: size,
        height: size,
        left: position.x,
        top: position.y,
      }}
      animate={{
        x: [0, 20, -20, 0],
        y: [0, -20, 20, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      whileHover={{
        scale: 1.2,
        rotate: 360,
        transition: { duration: 0.6 }
      }}
    >
      <div className="relative w-full h-full">
        {/* 3D Cube using CSS */}
        <motion.div
          className="relative w-full h-full"
          style={{
            transformStyle: 'preserve-3d',
            transform: 'rotateX(-15deg) rotateY(15deg)',
          }}
          animate={{
            rotateX: [-15, 15, -15],
            rotateY: [15, -15, 15],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          {/* Front Face */}
          <motion.div
            className="absolute w-full h-full bg-black border-2 border-white flex items-center justify-center"
            style={{
              transform: 'translateZ(60px)',
            }}
            whileHover={{
              scale: 1.1,
              backgroundColor: '#1a1a1a',
            }}
          >
            <span className="text-white text-sm font-bold font-baskerville">
              {companyName}
            </span>
          </motion.div>

          {/* Back Face */}
          <motion.div
            className="absolute w-full h-full bg-black border-2 border-white flex items-center justify-center"
            style={{
              transform: 'translateZ(-60px) rotateY(180deg)',
            }}
          >
            <span className="text-white text-sm font-bold font-baskerville">
              {companyName}
            </span>
          </motion.div>

          {/* Right Face */}
          <motion.div
            className="absolute w-full h-full bg-gray-800 border-2 border-white flex items-center justify-center"
            style={{
              transform: 'translateX(60px) rotateY(90deg)',
            }}
          >
            <span className="text-white text-sm font-bold font-baskerville">
              {companyName}
            </span>
          </motion.div>

          {/* Left Face */}
          <motion.div
            className="absolute w-full h-full bg-gray-800 border-2 border-white flex items-center justify-center"
            style={{
              transform: 'translateX(-60px) rotateY(-90deg)',
            }}
          >
            <span className="text-white text-sm font-bold font-baskerville">
              {companyName}
            </span>
          </motion.div>

          {/* Top Face */}
          <motion.div
            className="absolute w-full h-full bg-gray-900 border-2 border-white flex items-center justify-center"
            style={{
              transform: 'translateY(-60px) rotateX(90deg)',
            }}
          >
            <span className="text-white text-sm font-bold font-baskerville">
              {companyName}
            </span>
          </motion.div>

          {/* Bottom Face */}
          <motion.div
            className="absolute w-full h-full bg-gray-900 border-2 border-white flex items-center justify-center"
            style={{
              transform: 'translateY(60px) rotateX(-90deg)',
            }}
          >
            <span className="text-white text-sm font-bold font-baskerville">
              {companyName}
            </span>
          </motion.div>
        </motion.div>

        {/* Glow Effect */}
        <motion.div
          className="absolute inset-0 rounded-lg"
          style={{
            boxShadow: '0 0 30px rgba(255, 255, 255, 0.3)',
            filter: 'blur(20px)',
          }}
          animate={{
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </motion.div>
  );
}


