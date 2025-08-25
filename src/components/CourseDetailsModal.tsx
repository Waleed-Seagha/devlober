import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, Users, Star, BookOpen, X, GraduationCap, Award, Target } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Course3DViewer from './Course3DViewer';
import { Course } from './AnimatedCoursesSection';

interface CourseDetailsModalProps {
  course: Course;
  children: React.ReactNode;
}

const CourseDetailsModal = ({ course, children }: CourseDetailsModalProps) => {
  const [showViewer, setShowViewer] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const getBadgeVariant = (level: string) => {
    switch (level) {
      case 'مبتدئ':
        return 'default';
      case 'متوسط':
        return 'secondary';
      case 'متقدم':
        return 'destructive';
      default:
        return 'default';
    }
  };

  const getGradientByLevel = (level: string) => {
    const gradients = {
      'مبتدئ': 'from-green-600 via-green-700 to-green-800',
      'متوسط': 'from-blue-600 via-blue-700 to-blue-800',
      'متقدم': 'from-red-600 via-red-700 to-red-800'
    };
    return gradients[level as keyof typeof gradients] || 'from-gray-600 via-gray-700 to-gray-800';
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 50 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.8, 
      y: 50,
      transition: {
        duration: 0.3
      }
    }
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  // TODO: يمكن تخصيص محتوى الكورس حسب نوع الكورس المحدد
  // يمكن إنشاء قاعدة بيانات للوحدات والمميزات حسب كل كورس
  const courseModules = [
    "مقدمة شاملة في " + course.title,
    "الأساسيات النظرية والعملية",
    "استخدام الأدوات والبرامج المتخصصة",
    "مشاريع تطبيقية متدرجة الصعوبة",
    "ورش عمل تفاعلية مع المدربين",
    "دراسات حالة من مشاريع حقيقية",
    "تقييمات دورية ومراجعات شاملة",
    "مشروع التخرج النهائي"
  ];

  const courseFeatures = [
    "محاضرات فيديو بدقة 4K مع ترجمة عربية",
    "مواد تعليمية تفاعلية قابلة للتحميل",
    "مشاريع عملية من الواقع المهني",
    "جلسات مباشرة أسبوعية مع المدرب",
    "مجتمع طلابي تفاعلي ومنتدى نقاش",
    "دعم فني متاح 24/7",
    "شهادة معتمدة دولياً",
    "ضمان استرداد المال خلال 30 يوم",
    "تحديثات مجانية مدى الحياة",
    "فرص توظيف مع شركاء الأكاديمية"
  ];

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-background border-border">
        <AnimatePresence>
          {isOpen && !showViewer && (
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-6"
            >
              {/* Header with gradient background */}
              <motion.div 
                className={`relative p-6 rounded-lg bg-gradient-to-r ${getGradientByLevel(course.level)} text-white overflow-hidden`}
                variants={itemVariants}
              >
                {/* Animated background particles */}
                <div className="absolute inset-0 overflow-hidden">
                  {[...Array(15)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-white/30 rounded-full"
                      animate={{
                        x: [0, 150, 0],
                        y: [0, -75, 0],
                        opacity: [0, 1, 0]
                      }}
                      transition={{
                        duration: 4 + i * 0.3,
                        repeat: Infinity,
                        delay: i * 0.3
                      }}
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`
                      }}
                    />
                  ))}
                </div>
                
                <div className="relative z-10">
                  <DialogHeader>
                    <DialogTitle className="text-3xl font-bold text-white mb-4 flex items-center gap-3">
                      <GraduationCap className="h-8 w-8" />
                      {course.title}
                    </DialogTitle>
                  </DialogHeader>
                  
                  <div className="flex flex-wrap gap-4 items-center">
                    <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                      {course.level}
                    </Badge>
                    <div className="flex items-center text-white/90">
                      <Clock className="h-4 w-4 mr-2" />
                      {course.duration}
                    </div>
                    <div className="flex items-center text-white/90">
                      <Users className="h-4 w-4 mr-2" />
                      {course.students} طالب
                    </div>
                    <div className="flex items-center text-yellow-300">
                      <Star className="h-4 w-4 mr-1 fill-current" />
                      {course.rating}
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={contentVariants} className="space-y-6">
                {/* Course Description */}
                <motion.div variants={itemVariants} className="space-y-4">
                  <h3 className="text-2xl font-bold text-foreground">وصف الكورس</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {course.description}
                  </p>
                </motion.div>

                {/* Course Stats Grid */}
                <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-muted/50 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-primary">{course.duration}</div>
                    <div className="text-sm text-muted-foreground">مدة الكورس</div>
                  </div>
                  <div className="bg-muted/50 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-primary">{course.students}</div>
                    <div className="text-sm text-muted-foreground">عدد الطلاب</div>
                  </div>
                  <div className="bg-muted/50 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-primary">{course.rating}</div>
                    <div className="text-sm text-muted-foreground">التقييم</div>
                  </div>
                  <div className="bg-muted/50 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-primary">{course.price}</div>
                    <div className="text-sm text-muted-foreground">السعر</div>
                  </div>
                </motion.div>

                {/* Course Content */}
                <div className="grid md:grid-cols-2 gap-6">
                  <motion.div variants={itemVariants} className="space-y-4">
                    <h4 className="text-xl font-bold text-foreground flex items-center gap-2">
                      <BookOpen className="h-5 w-5" />
                      محتوى الكورس
                    </h4>
                    <div className="space-y-2">
                      {courseModules.map((module, index) => (
                        <motion.div
                          key={index}
                          className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg"
                          whileHover={{ scale: 1.02, backgroundColor: "rgba(var(--muted), 0.5)" }}
                        >
                          <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </div>
                          <span className="text-foreground">{module}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div variants={itemVariants} className="space-y-4">
                    <h4 className="text-xl font-bold text-foreground flex items-center gap-2">
                      <Award className="h-5 w-5" />
                      مميزات الكورس
                    </h4>
                    <div className="space-y-2">
                      {courseFeatures.map((feature, index) => (
                        <motion.div
                          key={index}
                          className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg"
                          whileHover={{ scale: 1.02, backgroundColor: "rgba(var(--muted), 0.5)" }}
                        >
                          <Target className="h-4 w-4 text-primary" />
                          <span className="text-foreground">{feature}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Action Buttons */}
                <motion.div variants={itemVariants} className="flex gap-4 pt-4">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1"
                  >
                    <Button 
                      onClick={() => setShowViewer(true)}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-lg py-6"
                      size="lg"
                    >
                      <BookOpen className="ml-3 h-6 w-6" />
                      عرض الكورس ثلاثي الأبعاد
                    </Button>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button 
                      variant="outline" 
                      className="px-8 py-6 font-bold"
                      size="lg"
                    >
                      التسجيل الآن
                    </Button>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button 
                      variant="outline" 
                      onClick={() => setIsOpen(false)}
                      className="px-8 py-6"
                      size="lg"
                    >
                      <X className="ml-2 h-5 w-5" />
                      إغلاق
                    </Button>
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
          
          {/* 3D Course Viewer */}
          {isOpen && showViewer && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="h-[80vh]"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-foreground">عرض الكورس ثلاثي الأبعاد - {course.title}</h3>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    onClick={() => setShowViewer(false)}
                    size="sm"
                  >
                    العودة للتفاصيل
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setIsOpen(false)}
                    size="sm"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <Course3DViewer course={course} />
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
};

export default CourseDetailsModal;
