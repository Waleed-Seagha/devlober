import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Text, Html, Box, Sphere, Cylinder } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { RotateCcw, Play, Pause, BookOpen, Award, Users, Clock } from 'lucide-react';
import * as THREE from 'three';
import { Course } from './AnimatedCoursesSection';

interface Course3DViewerProps {
  course: Course;
}

interface FloatingElementProps {
  position: [number, number, number];
  color: string;
  text: string;
  icon: string;
  isActive: boolean;
  onClick: () => void;
}

const FloatingElement = ({ position, color, text, icon, isActive, onClick }: FloatingElementProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      // تأثير الطفو
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.3;
      
      // تأثير الدوران
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      
      // تأثير التكبير عند النشاط
      const targetScale = isActive ? 1.3 : hovered ? 1.1 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  const getIconGeometry = (iconType: string) => {
    switch (iconType) {
      case 'book':
        return <Box args={[1, 1.5, 0.2]} />;
      case 'award':
        return <Cylinder args={[0.8, 0.8, 0.3, 6]} />;
      case 'users':
        return <Sphere args={[0.8]} />;
      case 'clock':
        return <Cylinder args={[0.8, 0.8, 0.2, 12]} />;
      default:
        return <Box args={[1, 1, 1]} />;
    }
  };

  return (
    <mesh
      ref={meshRef}
      position={position}
      onClick={onClick}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {getIconGeometry(icon)}
      <meshStandardMaterial 
        color={color} 
        transparent 
        opacity={isActive ? 1 : 0.8}
        emissive={isActive ? new THREE.Color(color).multiplyScalar(0.3) : new THREE.Color(0x000000)}
      />
      
      {(hovered || isActive) && (
        <Html position={[0, 2, 0]} center>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-background/90 backdrop-blur-sm px-4 py-2 rounded-lg border border-border shadow-lg"
          >
            <p className="text-sm text-foreground font-medium whitespace-nowrap">{text}</p>
          </motion.div>
        </Html>
      )}
    </mesh>
  );
};

const CentralCourse = ({ course, activeSection }: { course: Course; activeSection: string }) => {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
      
      // تأثير النبض
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
      meshRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group ref={meshRef}>
      {/* الشكل الأساسي للكورس */}
      <mesh>
        <cylinderGeometry args={[2, 2, 1, 8]} />
        <meshStandardMaterial 
          color="#3b82f6" 
          transparent 
          opacity={0.8}
          emissive={new THREE.Color(0x1e40af)}
          emissiveIntensity={0.2}
        />
      </mesh>
      
      {/* الحلقات الدوارة */}
      {[...Array(3)].map((_, i) => (
        <mesh key={i} rotation={[0, (i * Math.PI * 2) / 3, 0]}>
          <torusGeometry args={[3 + i * 0.5, 0.1, 8, 16]} />
          <meshStandardMaterial 
            color={i === 0 ? "#ef4444" : i === 1 ? "#10b981" : "#f59e0b"} 
            transparent 
            opacity={0.6}
          />
        </mesh>
      ))}
      
      {/* النص المركزي */}
      <Text
        position={[0, 0, 0]}
        fontSize={0.3}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        maxWidth={4}
      >
        {course.title}
      </Text>
    </group>
  );
};

const Course3DViewer = ({ course }: Course3DViewerProps) => {
  const [activeSection, setActiveSection] = useState('overview');
  const [isPlaying, setIsPlaying] = useState(true);

  const courseElements = [
    {
      id: 'overview',
      position: [4, 2, 0] as [number, number, number],
      color: '#3b82f6',
      text: 'نظرة عامة على الكورس',
      icon: 'book'
    },
    {
      id: 'modules',
      position: [-4, 2, 0] as [number, number, number],
      color: '#10b981',
      text: 'وحدات الكورس',
      icon: 'book'
    },
    {
      id: 'certificate',
      position: [0, 4, 4] as [number, number, number],
      color: '#f59e0b',
      text: 'الشهادة',
      icon: 'award'
    },
    {
      id: 'students',
      position: [0, 4, -4] as [number, number, number],
      color: '#ef4444',
      text: `${course.students} طالب`,
      icon: 'users'
    },
    {
      id: 'duration',
      position: [4, 0, 4] as [number, number, number],
      color: '#8b5cf6',
      text: course.duration,
      icon: 'clock'
    },
    {
      id: 'level',
      position: [-4, 0, -4] as [number, number, number],
      color: '#06b6d4',
      text: course.level,
      icon: 'award'
    }
  ];

  // TODO: يمكن تخصيص محتوى كل قسم حسب نوع الكورس والمستوى
  // يمكن إضافة المزيد من التفاصيل والمعلومات التفاعلية
  const getSectionContent = (sectionId: string) => {
    switch (sectionId) {
      case 'overview':
        return {
          title: 'نظرة عامة على الكورس',
          content: `${course.description}\n\nهذا الكورس مصمم خصيصاً للمهتمين بتطوير مهاراتهم في مجال الهندسة المعمارية والتصميم. يجمع بين النظرية والتطبيق العملي لضمان فهم شامل ومتكامل.`
        };
      case 'modules':
        return {
          title: 'وحدات الكورس التفصيلية',
          content: `يتضمن الكورس 8 وحدات تعليمية متدرجة:\n• مقدمة شاملة ونظرة عامة\n• الأساسيات النظرية والعملية\n• استخدام الأدوات والبرامج المتخصصة\n• مشاريع تطبيقية متدرجة\n• ورش عمل تفاعلية\n• دراسات حالة حقيقية\n• تقييمات ومراجعات\n• مشروع التخرج النهائي`
        };
      case 'certificate':
        return {
          title: 'الشهادة المعتمدة',
          content: `ستحصل على شهادة معتمدة دولياً عند إتمام الكورس بنجاح. الشهادة معترف بها من قبل الجهات المهنية المتخصصة وتضيف قيمة كبيرة لسيرتك الذاتية ومسارك المهني.`
        };
      case 'students':
        return {
          title: 'مجتمع الطلاب',
          content: `انضم إلى ${course.students} طالب آخر من مختلف أنحاء العالم العربي. استفد من التفاعل مع زملائك، شارك الخبرات، وابني شبكة علاقات مهنية قوية تساعدك في مسيرتك المهنية.`
        };
      case 'duration':
        return {
          title: 'مدة الكورس والجدولة',
          content: `مدة الكورس ${course.duration} موزعة على جلسات تفاعلية. يمكنك الدراسة بالوتيرة التي تناسبك مع إمكانية الوصول للمحتوى 24/7. متوسط الوقت المطلوب: ساعتان يومياً.`
        };
      case 'level':
        return {
          title: 'مستوى الكورس والمتطلبات',
          content: `هذا الكورس مناسب للمستوى ${course.level}. ${course.level === 'مبتدئ' ? 'لا يتطلب خبرة سابقة، مناسب للمبتدئين تماماً.' : course.level === 'متوسط' ? 'يتطلب معرفة أساسية بالموضوع أو خبرة بسيطة.' : 'يتطلب خبرة متقدمة ومعرفة عميقة بالأساسيات.'}`
        };
      default:
        return {
          title: 'معلومات الكورس',
          content: course.description
        };
    }
  };

  const currentContent = getSectionContent(activeSection);

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-background to-muted rounded-lg overflow-hidden">
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [8, 6, 8], fov: 60 }}
        className="w-full h-full"
      >
        {/* الإضاءة المتقدمة */}
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#3b82f6" />
        <spotLight 
          position={[0, 15, 0]} 
          angle={0.4} 
          penumbra={1} 
          intensity={1}
          color="#f59e0b"
        />

        {/* التحكم في الكاميرا */}
        <OrbitControls 
          enablePan={true} 
          enableZoom={true} 
          enableRotate={true}
          autoRotate={isPlaying}
          autoRotateSpeed={1}
          minDistance={5}
          maxDistance={20}
        />

        {/* الكورس المركزي */}
        <CentralCourse course={course} activeSection={activeSection} />

        {/* العناصر الطافية */}
        {courseElements.map((element) => (
          <FloatingElement
            key={element.id}
            position={element.position}
            color={element.color}
            text={element.text}
            icon={element.icon}
            isActive={activeSection === element.id}
            onClick={() => setActiveSection(element.id)}
          />
        ))}

        {/* الأرضية العاكسة */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -6, 0]}>
          <planeGeometry args={[30, 30]} />
          <meshStandardMaterial 
            color="#1a1a1a" 
            transparent 
            opacity={0.2}
            roughness={0.1}
            metalness={0.8}
          />
        </mesh>

        {/* الجسيمات المحيطة */}
        {[...Array(50)].map((_, i) => (
          <mesh key={i} position={[
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20
          ]}>
            <sphereGeometry args={[0.05]} />
            <meshStandardMaterial 
              color={Math.random() > 0.5 ? "#3b82f6" : "#10b981"} 
              transparent 
              opacity={0.6}
            />
          </mesh>
        ))}
      </Canvas>

      {/* أدوات التحكم */}
      <motion.div 
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3 bg-background/90 backdrop-blur-sm p-4 rounded-2xl border border-border shadow-2xl"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsPlaying(!isPlaying)}
          className={`${isPlaying ? 'bg-primary text-primary-foreground' : ''}`}
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </Button>
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => setActiveSection('overview')}
          className="hover:bg-primary hover:text-primary-foreground"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
      </motion.div>

      {/* معلومات القسم النشط */}
      <motion.div 
        className="absolute top-6 left-6 bg-background/90 backdrop-blur-sm p-6 rounded-xl border border-border max-w-md"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
        key={activeSection}
      >
        <h4 className="text-xl font-bold text-foreground mb-3">{currentContent.title}</h4>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {currentContent.content}
        </p>
      </motion.div>

      {/* إحصائيات الكورس */}
      <motion.div 
        className="absolute top-6 right-6 bg-background/90 backdrop-blur-sm p-4 rounded-xl border border-border"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            <span className="text-sm text-foreground">{course.duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-primary" />
            <span className="text-sm text-foreground">{course.students} طالب</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-primary" />
            <span className="text-sm text-foreground">{course.level}</span>
          </div>
          <div className="text-lg font-bold text-primary">{course.price}</div>
        </div>
      </motion.div>

      {/* مؤشر التفاعل */}
      <motion.div 
        className="absolute bottom-6 right-6 bg-background/90 backdrop-blur-sm p-3 rounded-xl border border-border"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
      >
        <p className="text-xs text-muted-foreground mb-2">انقر على العناصر للتفاعل</p>
        <div className="flex gap-1">
          {courseElements.map((element, index) => (
            <motion.div
              key={element.id}
              className={`w-2 h-2 rounded-full cursor-pointer ${
                activeSection === element.id ? 'bg-primary' : 'bg-muted-foreground/50'
              }`}
              whileHover={{ scale: 1.5 }}
              onClick={() => setActiveSection(element.id)}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Course3DViewer;
