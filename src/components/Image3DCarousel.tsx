import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Text, Html } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import * as THREE from 'three';

interface Image3DCarouselProps {
  images: string[];
  title: string;
}

interface ImagePlaneProps {
  imageUrl: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  isActive: boolean;
}

const ImagePlane = ({ imageUrl, position, rotation, scale, isActive }: ImagePlaneProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    
    console.log('محاولة تحميل الصورة:', imageUrl);
    
    // تحميل الصور الحقيقية من /public/images/
    loader.load(
      imageUrl,
      // عند نجاح التحميل
      (loadedTexture) => {
        console.log('تم تحميل الصورة بنجاح:', imageUrl);
        loadedTexture.wrapS = THREE.RepeatWrapping;
        loadedTexture.wrapT = THREE.RepeatWrapping;
        loadedTexture.minFilter = THREE.LinearFilter;
        loadedTexture.magFilter = THREE.LinearFilter;
        setTexture(loadedTexture);
      },
      // أثناء التحميل (اختياري)
      (progress) => {
        console.log('تحميل الصورة:', imageUrl, (progress.loaded / progress.total * 100) + '%');
      },
      // عند فشل التحميل - إنشاء صورة افتراضية
      (error) => {
        console.error('فشل تحميل الصورة:', imageUrl, error);
        console.warn('سيتم استخدام صورة افتراضية');
        
        // إنشاء صورة افتراضية جميلة في حالة فشل التحميل
        const canvas = document.createElement('canvas');
        canvas.width = 1024;
        canvas.height = 768;
        const ctx = canvas.getContext('2d')!;
        
        // مجموعة من التدرجات الجميلة للصور الافتراضية
        const gradients = [
          ['#667eea', '#764ba2'], // بنفسجي-أزرق
          ['#f093fb', '#f5576c'], // وردي-أحمر
          ['#4facfe', '#00f2fe'], // أزرق فاتح
          ['#43e97b', '#38f9d7'], // أخضر-تركوازي
          ['#fa709a', '#fee140'], // وردي-أصفر
          ['#a8edea', '#fed6e3'], // تركوازي-وردي فاتح
          ['#ff9a9e', '#fecfef'], // وردي فاتح
          ['#ffecd2', '#fcb69f'], // برتقالي فاتح
          ['#667db6', '#0082c8'], // أزرق داكن
          ['#f12711', '#f5af19'], // أحمر-برتقالي
          ['#4776e6', '#8e54e9'], // أزرق-بنفسجي
          ['#11998e', '#38ef7d']  // تركوازي-أخضر
        ];
        
        const gradientIndex = Math.abs(imageUrl.split('').reduce((a, b) => a + b.charCodeAt(0), 0)) % gradients.length;
        const [color1, color2] = gradients[gradientIndex];
        
        // إنشاء خلفية متدرجة جميلة
        const gradient = ctx.createRadialGradient(canvas.width/2, canvas.height/2, 0, canvas.width/2, canvas.height/2, canvas.width/2);
        gradient.addColorStop(0, color1);
        gradient.addColorStop(1, color2);
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // إضافة أشكال هندسية جميلة
        ctx.globalAlpha = 0.3;
        ctx.fillStyle = 'white';
        for (let i = 0; i < 5; i++) {
          ctx.beginPath();
          ctx.arc(
            Math.random() * canvas.width,
            Math.random() * canvas.height,
            Math.random() * 100 + 50,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
        
        // إضافة النص الرئيسي
        ctx.globalAlpha = 1;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.font = 'bold 48px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
        ctx.shadowBlur = 10;
        ctx.fillText('صورة المشروع', canvas.width / 2, canvas.height / 2 - 40);
        
        // إضافة النص الفرعي
        ctx.font = 'bold 24px Arial, sans-serif';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        const imageName = imageUrl.split('/').pop()?.split('.')[0] || 'صورة افتراضية';
        ctx.fillText(imageName, canvas.width / 2, canvas.height / 2 + 20);
        
        // إضافة رقم الصورة
        ctx.font = '18px Arial, sans-serif';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.fillText('صورة غير متوفرة', canvas.width / 2, canvas.height / 2 + 60);
        
        const canvasTexture = new THREE.CanvasTexture(canvas);
        setTexture(canvasTexture);
      }
    );
  }, [imageUrl]);

  useFrame((state) => {
    if (meshRef.current) {
      // تأثير التنفس للصورة النشطة
      if (isActive) {
        meshRef.current.scale.setScalar(scale + Math.sin(state.clock.elapsedTime * 2) * 0.05);
      } else {
        meshRef.current.scale.setScalar(scale);
      }
      
      // تأثير الإضاءة
      const material = meshRef.current.material as THREE.MeshStandardMaterial;
      if (material) {
        material.emissiveIntensity = isActive ? 0.2 : 0.1;
      }
    }
  });

  return (
    <mesh ref={meshRef} position={position} rotation={rotation}>
      <planeGeometry args={[4, 3]} />
      {texture ? (
        <meshStandardMaterial 
          map={texture} 
          transparent 
          opacity={isActive ? 1 : 0.7}
          emissive={isActive ? new THREE.Color(0x444444) : new THREE.Color(0x222222)}
        />
      ) : (
        <meshStandardMaterial 
          color="#666666"
          transparent 
          opacity={isActive ? 1 : 0.7}
          emissive={isActive ? new THREE.Color(0x444444) : new THREE.Color(0x222222)}
        />
      )}
      {isActive && (
        <Html position={[0, -2, 0]} center>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-background/90 backdrop-blur-sm px-4 py-2 rounded-lg border border-border"
          >
            <p className="text-sm text-foreground font-medium">
              {texture ? 'صورة محملة' : 'جاري التحميل...'}
            </p>
          </motion.div>
        </Html>
      )}
    </mesh>
  );
};

const CameraController = ({ currentIndex, totalImages }: { currentIndex: number; totalImages: number }) => {
  const { camera } = useThree();
  
  useFrame(() => {
    const angle = (currentIndex / totalImages) * Math.PI * 2;
    const radius = 8;
    const targetX = Math.sin(angle) * radius;
    const targetZ = Math.cos(angle) * radius;
    
    camera.position.lerp(new THREE.Vector3(targetX, 2, targetZ), 0.05);
    camera.lookAt(0, 0, 0);
  });
  
  return null;
};

const Image3DCarousel = ({ images, title }: Image3DCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoom, setZoom] = useState(1);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const resetView = () => {
    setCurrentIndex(0);
    setZoom(1);
    setAutoRotate(true);
  };

  // حساب مواضع الصور في دائرة ثلاثية الأبعاد
  const getImagePosition = (index: number): [number, number, number] => {
    const angle = (index / images.length) * Math.PI * 2;
    const radius = 6;
    return [
      Math.sin(angle) * radius,
      Math.sin(index * 0.5) * 2, // تنويع الارتفاع
      Math.cos(angle) * radius
    ];
  };

  const getImageRotation = (index: number): [number, number, number] => {
    const angle = (index / images.length) * Math.PI * 2;
    return [0, -angle + Math.PI, 0];
  };

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-background to-muted rounded-lg overflow-hidden">
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 2, 8], fov: 60 }}
        className="w-full h-full"
      >
        {/* الإضاءة */}
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={0.8} />

        {/* التحكم في الكاميرا */}
        <OrbitControls 
          enablePan={true} 
          enableZoom={true} 
          enableRotate={true}
          autoRotate={autoRotate}
          autoRotateSpeed={2}
          minDistance={5}
          maxDistance={15}
        />
        
        <CameraController currentIndex={currentIndex} totalImages={images.length} />

        {/* عرض الصور */}
        {images.map((image, index) => (
          <ImagePlane
            key={index}
            imageUrl={image}
            position={getImagePosition(index)}
            rotation={getImageRotation(index)}
            scale={index === currentIndex ? 1.2 : 0.8}
            isActive={index === currentIndex}
          />
        ))}

        {/* النص المركزي */}
        <Text
          position={[0, -3, 0]}
          fontSize={0.8}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          {title}
        </Text>

        {/* أرضية عاكسة */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4, 0]}>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#1a1a1a" transparent opacity={0.3} />
        </mesh>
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
          onClick={prevImage}
          className="hover:bg-primary hover:text-primary-foreground"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => setAutoRotate(!autoRotate)}
          className={`${autoRotate ? 'bg-primary text-primary-foreground' : ''}`}
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
        
        <Button
          variant="outline"
          size="sm"
          onClick={resetView}
          className="hover:bg-primary hover:text-primary-foreground"
        >
          إعادة تعيين
        </Button>
        
        <Button
          variant="outline"
          size="sm"
          onClick={nextImage}
          className="hover:bg-primary hover:text-primary-foreground"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
      </motion.div>

      {/* مؤشر الصور */}
      <motion.div 
        className="absolute top-6 right-6 bg-background/90 backdrop-blur-sm p-3 rounded-xl border border-border"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="text-sm text-foreground font-medium">
          {currentIndex + 1} من {images.length}
        </div>
        <div className="flex gap-1 mt-2">
          {images.map((_, index) => (
            <motion.div
              key={index}
              className={`w-2 h-2 rounded-full cursor-pointer ${
                index === currentIndex ? 'bg-primary' : 'bg-muted-foreground/50'
              }`}
              whileHover={{ scale: 1.5 }}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </motion.div>

      {/* معلومات الصورة الحالية */}
      <motion.div 
        className="absolute top-6 left-6 bg-background/90 backdrop-blur-sm p-4 rounded-xl border border-border max-w-xs"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h4 className="text-lg font-bold text-foreground mb-2">الصورة الحالية</h4>
        <p className="text-sm text-muted-foreground">
          {images[currentIndex]?.split('/').pop()?.split('.')[0] || `صورة ${currentIndex + 1}`}
        </p>
        <div className="mt-3 flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setZoom(Math.min(zoom + 0.2, 2))}
          >
            <ZoomIn className="h-3 w-3" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setZoom(Math.max(zoom - 0.2, 0.5))}
          >
            <ZoomOut className="h-3 w-3" />
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default Image3DCarousel;
