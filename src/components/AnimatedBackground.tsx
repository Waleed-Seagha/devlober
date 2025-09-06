import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

interface AnimatedBackgroundProps {
  count?: number;
}

const AnimatedBackground = ({ count = 0 }: AnimatedBackgroundProps) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { isChoco } = useTheme();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // خريطة العالم الاحترافية مع تمييز منطقة الخليج العربي
  const WorldMap = () => {
    return (
      <svg
        viewBox="0 0 1000 500"
        className="w-full h-full opacity-60"
        style={{
          filter: isChoco 
            ? 'drop-shadow(0 0 40px rgba(139, 69, 19, 0.6))' 
            : 'drop-shadow(0 0 40px rgba(255, 255, 255, 0.4))'
        }}
        preserveAspectRatio="xMidYMid meet"
      >
        {/* خريطة العالم الاحترافية */}
        
        {/* أمريكا الشمالية - احترافية */}
        <motion.path
          d="M50 150 Q80 120 120 140 L180 130 Q200 140 220 160 L250 150 Q280 170 300 180 L320 200 Q340 220 360 210 L380 220 Q400 240 420 230 L450 240 Q480 260 500 250 L520 260 Q540 280 560 270 L580 280 Q600 300 620 290 L640 300 Q660 320 680 310 L700 320 Q720 340 740 330 L760 340 Q780 360 800 350 L820 360 Q840 380 860 370 L880 380 Q900 400 920 390 L940 400 Q960 420 980 410 L1000 420 L1000 0 L0 0 Z"
          fill={isChoco ? 'rgba(139, 69, 19, 0.25)' : 'rgba(255, 255, 255, 0.15)'}
          stroke={isChoco ? 'rgba(139, 69, 19, 0.8)' : 'rgba(255, 255, 255, 0.3)'}
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 3, delay: 0.5, ease: "easeOut" }}
        />
        
        {/* أوروبا - احترافية */}
        <motion.path
          d="M400 100 Q420 80 440 90 L460 85 Q480 95 500 105 L520 100 Q540 110 560 120 L580 115 Q600 125 620 135 L640 130 Q660 140 680 150 L700 145 Q720 155 740 165 L760 160 Q780 170 800 180 L820 175 Q840 185 860 195 L880 190 Q900 200 920 210 L940 205 Q960 215 980 225 L1000 220 L1000 0 L400 0 Z"
          fill={isChoco ? 'rgba(139, 69, 19, 0.2)' : 'rgba(255, 255, 255, 0.1)'}
          stroke={isChoco ? 'rgba(139, 69, 19, 0.7)' : 'rgba(255, 255, 255, 0.25)'}
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.5, delay: 1, ease: "easeOut" }}
        />
        
        {/* آسيا - احترافية */}
        <motion.path
          d="M500 80 Q520 60 540 70 L560 65 Q580 75 600 85 L620 80 Q640 90 660 100 L680 95 Q700 105 720 115 L740 110 Q760 120 780 130 L800 125 Q820 135 840 145 L860 140 Q880 150 900 160 L920 155 Q940 165 960 175 L980 170 Q1000 180 1000 200 L1000 300 Q980 290 960 300 L940 295 Q920 305 900 315 L880 310 Q860 320 840 330 L820 325 Q800 335 780 345 L760 340 Q740 350 720 360 L700 355 Q680 365 660 375 L640 370 Q620 380 600 390 L580 385 Q560 395 540 405 L520 400 Q500 410 480 420 L460 415 Q440 425 420 435 L400 430 Q380 440 360 450 L340 445 Q320 455 300 465 L280 460 Q260 470 240 480 L220 475 Q200 485 180 495 L160 490 Q140 500 120 500 L100 500 Q80 500 60 500 L40 500 Q20 500 0 500 L0 300 Q20 290 40 300 L60 295 Q80 305 100 315 L120 310 Q140 320 160 330 L180 325 Q200 335 220 345 L240 340 Q260 350 280 360 L300 355 Q320 365 340 375 L360 370 Q380 380 400 390 L420 385 Q440 395 460 405 L480 400 Q500 410 500 380 Z"
          fill={isChoco ? 'rgba(139, 69, 19, 0.18)' : 'rgba(255, 255, 255, 0.08)'}
          stroke={isChoco ? 'rgba(139, 69, 19, 0.6)' : 'rgba(255, 255, 255, 0.2)'}
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 3.5, delay: 1.5, ease: "easeOut" }}
        />
        
        {/* أفريقيا - احترافية */}
        <motion.path
          d="M350 200 Q370 180 390 190 L410 185 Q430 195 450 205 L470 200 Q490 210 510 220 L530 215 Q550 225 570 235 L590 230 Q610 240 630 250 L650 245 Q670 255 690 265 L710 260 Q730 270 750 280 L770 275 Q790 285 810 295 L830 290 Q850 300 870 310 L890 305 Q910 315 930 325 L950 320 Q970 330 990 340 L1000 335 L1000 500 L350 500 Z"
          fill={isChoco ? 'rgba(139, 69, 19, 0.22)' : 'rgba(255, 255, 255, 0.08)'}
          stroke={isChoco ? 'rgba(139, 69, 19, 0.6)' : 'rgba(255, 255, 255, 0.2)'}
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.8, delay: 2, ease: "easeOut" }}
        />
        
        {/* منطقة الخليج العربي - مميزة واحترافية */}
        <motion.g>
          {/* الخليج العربي - محسن ومميز */}
          <motion.path
            d="M580 280 Q590 270 600 275 L610 270 Q620 275 630 280 L640 275 Q650 280 660 285 L670 280 Q680 285 690 290 L700 285 Q710 290 720 295 L730 290 Q740 295 750 300 L760 295 Q770 300 780 305 L790 300 Q800 305 810 310 L820 305 Q830 310 840 315 L850 310 Q860 315 870 320 L880 315 Q890 320 900 325 L910 320 Q920 325 930 330 L940 325 Q950 330 960 335 L970 330 Q980 335 990 340 L1000 335 L1000 360 Q990 355 980 360 L970 355 Q960 360 950 365 L940 360 Q930 365 920 370 L910 365 Q900 370 890 375 L880 370 Q870 375 860 380 L850 375 Q840 380 830 385 L820 380 Q810 385 800 390 L790 385 Q780 390 770 395 L760 390 Q750 395 740 400 L730 395 Q720 400 710 405 L700 400 Q690 405 680 410 L670 405 Q660 410 650 415 L640 410 Q630 415 620 420 L610 415 Q600 420 590 425 L580 420 Z"
            fill={isChoco ? 'rgba(218, 165, 32, 0.6)' : 'rgba(0, 191, 255, 0.5)'}
            stroke={isChoco ? 'rgba(218, 165, 32, 1.2)' : 'rgba(0, 191, 255, 1)'}
            strokeWidth="4"
            initial={{ pathLength: 0, scale: 0.8, opacity: 0 }}
            animate={{ 
              pathLength: 1, 
              scale: [0.8, 1.1, 1],
              opacity: [0.4, 1, 0.8]
            }}
            transition={{ 
              duration: 2.5, 
              delay: 3,
              repeat: Infinity,
              repeatType: "reverse",
              repeatDelay: 2,
              ease: "easeInOut"
            }}
          />
          
          {/* نقاط المدن الرئيسية في الخليج - احترافية */}
          {[
            { x: 620, y: 290, name: 'الكويت', size: 6, importance: 'high' },
            { x: 680, y: 310, name: 'الرياض', size: 8, importance: 'high' },
            { x: 720, y: 320, name: 'الدوحة', size: 6, importance: 'medium' },
            { x: 760, y: 330, name: 'أبوظبي', size: 8, importance: 'high' },
            { x: 800, y: 340, name: 'مسقط', size: 5, importance: 'medium' },
            { x: 650, y: 300, name: 'البحرين', size: 5, importance: 'medium' }
          ].map((city, index) => (
            <motion.g key={city.name}>
              {/* النقطة الرئيسية */}
              <motion.circle
                cx={city.x}
                cy={city.y}
                r={city.size}
                fill={isChoco ? '#DAA520' : '#00BFFF'}
                stroke={isChoco ? '#B8860B' : '#0080FF'}
                strokeWidth="3"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ 
                  scale: [0, 1.5, 1],
                  opacity: [0, 1, 0.95]
                }}
                transition={{ 
                  duration: 1.2, 
                  delay: 3.5 + index * 0.2,
                  repeat: Infinity,
                  repeatType: "reverse",
                  repeatDelay: 3,
                  ease: "easeOut"
                }}
              />
              
              {/* هالة النقطة */}
              <motion.circle
                cx={city.x}
                cy={city.y}
                r={city.size + 6}
                fill="none"
                stroke={isChoco ? 'rgba(218, 165, 32, 0.6)' : 'rgba(0, 191, 255, 0.6)'}
                strokeWidth="2"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ 
                  scale: [0, 2.5, 2],
                  opacity: [0, 0.8, 0]
                }}
                transition={{ 
                  duration: 3, 
                  delay: 4 + index * 0.2,
                  repeat: Infinity,
                  repeatDelay: 2,
                  ease: "easeOut"
                }}
              />
              
              {/* اسم المدينة */}
              <motion.text
                x={city.x}
                y={city.y - city.size - 12}
                textAnchor="middle"
                className="text-sm font-bold"
                fill={isChoco ? '#DAA520' : '#00BFFF'}
                fontSize="14"
                fontWeight="bold"
                initial={{ opacity: 0, y: 15 }}
                animate={{ 
                  opacity: [0, 1, 0.9],
                  y: [15, 0, 0]
                }}
                transition={{ 
                  duration: 1.5, 
                  delay: 4.5 + index * 0.2,
                  repeat: Infinity,
                  repeatType: "reverse",
                  repeatDelay: 4,
                  ease: "easeOut"
                }}
              >
                {city.name}
              </motion.text>
            </motion.g>
          ))}
        </motion.g>
        
        {/* خطوط الشبكة التفاعلية - احترافية */}
        {Array.from({ length: 25 }, (_, i) => (
          <motion.line
            key={`grid-h-${i}`}
            x1="0"
            y1={i * 20}
            x2="1000"
            y2={i * 20}
            stroke={isChoco ? 'rgba(139, 69, 19, 0.12)' : 'rgba(255, 255, 255, 0.06)'}
            strokeWidth="1"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 4, delay: i * 0.08, ease: "easeOut" }}
          />
        ))}
        
        {Array.from({ length: 50 }, (_, i) => (
          <motion.line
            key={`grid-v-${i}`}
            x1={i * 20}
            y1="0"
            x2={i * 20}
            y2="500"
            stroke={isChoco ? 'rgba(139, 69, 19, 0.12)' : 'rgba(255, 255, 255, 0.06)'}
            strokeWidth="1"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 4, delay: i * 0.04, ease: "easeOut" }}
          />
        ))}
        
        {/* خطوط الطول والعرض - احترافية */}
        <motion.g>
          {/* خط الاستواء */}
          <motion.line
            x1="0"
            y1="250"
            x2="1000"
            y2="250"
            stroke={isChoco ? 'rgba(218, 165, 32, 0.8)' : 'rgba(0, 191, 255, 0.7)'}
            strokeWidth="3"
            strokeDasharray="15,8"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 3, delay: 5, ease: "easeOut" }}
          />
          
          {/* خط غرينتش */}
          <motion.line
            x1="500"
            y1="0"
            x2="500"
            y2="500"
            stroke={isChoco ? 'rgba(218, 165, 32, 0.8)' : 'rgba(0, 191, 255, 0.7)'}
            strokeWidth="3"
            strokeDasharray="15,8"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 3, delay: 5.5, ease: "easeOut" }}
          />
          
          {/* خطوط عرض إضافية */}
          <motion.line
            x1="0"
            y1="125"
            x2="1000"
            y2="125"
            stroke={isChoco ? 'rgba(218, 165, 32, 0.4)' : 'rgba(0, 191, 255, 0.3)'}
            strokeWidth="2"
            strokeDasharray="8,4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2.5, delay: 6, ease: "easeOut" }}
          />
          
          <motion.line
            x1="0"
            y1="375"
            x2="1000"
            y2="375"
            stroke={isChoco ? 'rgba(218, 165, 32, 0.4)' : 'rgba(0, 191, 255, 0.3)'}
            strokeWidth="2"
            strokeDasharray="8,4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2.5, delay: 6.5, ease: "easeOut" }}
          />
        </motion.g>
        
        {/* إضافة أسماء القارات */}
        <motion.g>
          <motion.text
            x="200"
            y="100"
            textAnchor="middle"
            fill={isChoco ? 'rgba(139, 69, 19, 0.8)' : 'rgba(255, 255, 255, 0.6)'}
            fontSize="18"
            fontWeight="bold"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, delay: 7, ease: "easeOut" }}
          >
            أمريكا الشمالية
          </motion.text>
          
          <motion.text
            x="700"
            y="80"
            textAnchor="middle"
            fill={isChoco ? 'rgba(139, 69, 19, 0.8)' : 'rgba(255, 255, 255, 0.6)'}
            fontSize="18"
            fontWeight="bold"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, delay: 7.5, ease: "easeOut" }}
          >
            آسيا
          </motion.text>
          
          <motion.text
            x="600"
            y="350"
            textAnchor="middle"
            fill={isChoco ? 'rgba(139, 69, 19, 0.8)' : 'rgba(255, 255, 255, 0.6)'}
            fontSize="18"
            fontWeight="bold"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, delay: 8, ease: "easeOut" }}
          >
            أفريقيا
          </motion.text>
        </motion.g>
      </svg>
    );
  };

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      {/* تأثير المنظور ثلاثي الأبعاد المحسن */}
      <motion.div
        className="absolute inset-0"
        animate={{
          rotateX: mousePosition.y / 200,
          rotateY: mousePosition.x / 200,
        }}
        transition={{ type: 'spring', damping: 70, stiffness: 150 }}
        style={{
          transformStyle: 'preserve-3d',
          perspective: '1500px'
        }}
      >
        {/* الخريطة التفاعلية */}
        <WorldMap />
        
        {/* تأثيرات الإضاءة المتحركة - محسنة */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: isChoco 
              ? 'radial-gradient(circle at 70% 60%, rgba(218, 165, 32, 0.2) 0%, transparent 70%)'
              : 'radial-gradient(circle at 70% 60%, rgba(0, 191, 255, 0.18) 0%, transparent 70%)'
          }}
          animate={{
            opacity: [0.5, 0.9, 0.5],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        
        {/* نقاط ضوئية متحركة - محسنة */}
        {Array.from({ length: 15 }, (_, i) => (
          <motion.div
            key={`light-${i}`}
            className="absolute rounded-full"
            style={{
              width: `${4 + Math.sin(i) * 3}px`,
              height: `${4 + Math.sin(i) * 3}px`,
              background: isChoco ? '#DAA520' : '#00BFFF',
              boxShadow: isChoco 
                ? `0 0 ${25 + Math.sin(i) * 15}px rgba(218, 165, 32, 0.8)`
                : `0 0 ${25 + Math.sin(i) * 15}px rgba(0, 191, 255, 0.8)`,
              left: `${10 + i * 6}%`,
              top: `${20 + Math.sin(i * 0.6) * 30}%`
            }}
            animate={{
              x: [0, 70, 0],
              y: [0, -50, 0],
              opacity: [0.5, 1, 0.5],
              scale: [1, 1.4, 1]
            }}
            transition={{
              duration: 5 + i * 0.3,
              repeat: Infinity,
              delay: i * 0.15,
              ease: 'easeInOut'
            }}
          />
        ))}
      </motion.div>

      {/* تدرج الخلفية - محسن */}
      <div className={`absolute inset-0 bg-gradient-to-b ${
        isChoco 
          ? 'from-transparent via-background/50 to-background/90'
          : 'from-transparent via-muted/40 to-muted/80'
      }`} />
      
      {/* تأثير الضباب - محسن */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: isChoco
            ? 'radial-gradient(ellipse at center, transparent 20%, rgba(139, 69, 19, 0.2) 80%)'
            : 'radial-gradient(ellipse at center, transparent 20%, rgba(0, 0, 0, 0.3) 80%)'
        }}
        animate={{
          opacity: [0.7, 1, 0.7]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      />
      
      {/* تأثير الإضاءة الإضافية */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: isChoco
            ? 'radial-gradient(circle at 30% 40%, rgba(218, 165, 32, 0.12) 0%, transparent 50%)'
            : 'radial-gradient(circle at 30% 40%, rgba(0, 191, 255, 0.1) 0%, transparent 50%)'
        }}
        animate={{
          opacity: [0.4, 0.7, 0.4]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 3
        }}
      />
    </div>
  );
};

export default AnimatedBackground;