import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Users, Star, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import CourseDetailsModal from './CourseDetailsModal';
import { useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

export interface Course {
  id: number;
  title: string;
  description: string;
  duration: string;
  students: number;
  rating: number;
  level: string;
  price: string;
}

// TODO: استبدل هذه البيانات الافتراضية ببيانات الكورسات الحقيقية
// يمكن ربطها بقاعدة بيانات أو CMS لإدارة محتوى الكورسات
const staticCourses: Course[] = [
  {
    id: 1,
    title: "أساسيات التصميم المعماري",
    description: "كورس شامل يغطي أساسيات التصميم المعماري من البداية مع التطبيق العملي. يتضمن دراسة النسب المعمارية، التكوين الفراغي، والعلاقة بين الشكل والوظيفة. مناسب للمبتدئين الراغبين في دخول عالم العمارة بأسس قوية ومتينة.",
    duration: "8 أسابيع",
    students: 150,
    rating: 4.8,
    level: "مبتدئ",
    price: "299$"
  },
  {
    id: 2,
    title: "AutoCAD للمعماريين",
    description: "إتقان برنامج AutoCAD في الرسم المعماري والتقني مع التركيز على المخططات المعمارية، التفاصيل الإنشائية، والرسوم التنفيذية. يشمل الكورس تقنيات الرسم المتقدمة، إدارة الطبقات، والإخراج الاحترافي للمخططات.",
    duration: "6 أسابيع",
    students: 120,
    rating: 4.9,
    level: "متوسط",
    price: "399$"
  },
  {
    id: 3,
    title: "3D Max و Vray للتصميم المعماري",
    description: "إنشاء مجسمات ثلاثية الأبعاد واقعية للمشاريع المعمارية باستخدام 3D Max و Vray. يغطي الكورس النمذجة المعمارية، الإضاءة الطبيعية والاصطناعية، المواد والخامات، والإخراج النهائي للصور الفوتوريالستيكية.",
    duration: "10 أسابيع",
    students: 95,
    rating: 4.7,
    level: "متقدم",
    price: "599$"
  },
  {
    id: 4,
    title: "Revit Architecture",  
    description: "نمذجة معلومات البناء (BIM) باستخدام Revit مع التركيز على النمذجة الذكية، إدارة المشاريع، والتنسيق متعدد التخصصات. يشمل إنشاء العائلات المخصصة، جداول الكميات، والتوثيق التلقائي للمشاريع.",
    duration: "12 أسابيع",
    students: 80,
    rating: 4.6,
    level: "متقدم",
    price: "699$"
  },
  {
    id: 5,
    title: "SketchUp للتصميم السريع",
    description: "تعلم التصميم السريع والنمذجة الأولية باستخدام SketchUp للمفاهيم المعمارية الأولية. يركز على السرعة في التصميم، إنشاء المجسمات التصورية، والتواصل البصري مع العملاء من خلال النماذج ثلاثية الأبعاد.",
    duration: "4 أسابيع",
    students: 200,
    rating: 4.5,
    level: "مبتدئ",
    price: "199$"
  },
  {
    id: 6,
    title: "Photoshop للمعماريين",
    description: "تطوير المخططات والعروض التقديمية باستخدام Photoshop مع التركيز على معالجة الصور المعمارية، إنشاء البوردات التقديمية، وتحسين الرندرات. يشمل تقنيات الكولاج المعماري والإخراج الاحترافي.",
    duration: "5 أسابيع",
    students: 130,
    rating: 4.4,
    level: "متوسط",
    price: "249$"
  },
  {
    id: 7,
    title: "التصميم المستدام والأخضر",
    description: "مبادئ العمارة المستدامة والتصميم الصديق للبيئة مع دراسة أنظمة الطاقة المتجددة، كفاءة استخدام المياه، والمواد المستدامة. يشمل معايير LEED وBREEAM والتصميم المناخي المتجاوب.",
    duration: "6 أسابيع",
    students: 75,
    rating: 4.8,
    level: "متوسط",
    price: "449$"
  },
  {
    id: 8,
    title: "تخطيط المدن الذكية",
    description: "أحدث تقنيات التخطيط الحضري والمدن الذكية مع دراسة أنظمة النقل الذكي، إدارة الطاقة، والتقنيات الرقمية في التخطيط. يركز على مستقبل المدن والحلول المبتكرة للتحديات الحضرية.",
    duration: "8 أسابيع",
    students: 60,
    rating: 4.7,
    level: "متقدم",
    price: "799$"
  },
  {
    id: 9,
    title: "التصميم الداخلي المعماري",
    description: "دمج التصميم المعماري مع التصميم الداخلي لإنشاء مساحات متكاملة ووظيفية. يغطي اختيار المواد، الألوان، الإضاءة الداخلية، والأثاث بما يتناسب مع الطابع المعماري العام للمبنى.",
    duration: "7 أسابيع",
    students: 110,
    rating: 4.6,
    level: "متوسط",
    price: "399$"
  },
  {
    id: 10,
    title: "إدارة المشاريع المعمارية",
    description: "إدارة المشاريع المعمارية من البداية حتى التسليم مع التركيز على التخطيط الزمني، إدارة الفرق، والتحكم في التكاليف. يشمل استخدام برامج إدارة المشاريع وتقنيات التواصل مع أصحاب المصلحة.",
    duration: "6 أسابيع",
    students: 85,
    rating: 4.5,
    level: "متقدم",
    price: "549$"
  },
  {
    id: 11,
    title: "الرسم المعماري اليدوي",
    description: "فن الرسم المعماري اليدوي والإسكتشات السريعة لتطوير المهارات الأساسية في التعبير المعماري. يشمل تقنيات الظل والنور، الرسم المنظوري، والتعبير عن الأفكار المعمارية بالقلم والورق.",
    duration: "4 أسابيع",
    students: 90,
    rating: 4.3,
    level: "مبتدئ",
    price: "179$"
  },
  {
    id: 12,
    title: "تقنيات البناء الحديثة",
    description: "أحدث تقنيات ومواد البناء في العمارة المعاصرة مع دراسة الأنظمة الإنشائية المتطورة، المواد الذكية، وتقنيات البناء المستدام. يركز على الابتكارات التقنية وتطبيقاتها في المشاريع المعمارية.",
    duration: "9 أسابيع",
    students: 70,
    rating: 4.8,
    level: "متقدم",
    price: "649$"
  }
];

const AnimatedCoursesSection = () => {
  const [dbCourses, setDbCourses] = useState<Course[]>(staticCourses);

  useEffect(() => {
    (async () => {
      if (!isSupabaseConfigured) return;
      const { data, error } = await supabase.from('courses').select('id,title,description,duration,students,rating,level,price');
      if (!error && data) {
        if (data.length === 0) {
          // seed from static
          const rows = staticCourses.map(c => ({ title: c.title, description: c.description, duration: c.duration, students: c.students, rating: c.rating, level: c.level, price: c.price }));
          await supabase.from('courses').insert(rows);
          const { data: after } = await supabase.from('courses').select('id,title,description,duration,students,rating,level,price');
          if (after) setDbCourses(after as Course[]);
        } else {
          setDbCourses(data as Course[]);
        }
      }
    })();
  }, []);
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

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

  const getIconGradient = (index: number) => {
    const gradients = [
      'from-blue-500 to-blue-700',
      'from-green-500 to-green-700',
      'from-purple-500 to-purple-700',
      'from-red-500 to-red-700',
      'from-yellow-500 to-yellow-700',
      'from-pink-500 to-pink-700'
    ];
    return gradients[index % gradients.length];
  };

  return (
    <div className="space-y-12">
      <motion.div 
        className="text-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold text-primary-foreground mb-6 flex items-center justify-center gap-3">
          <BookOpen className="h-12 w-12" />
          الكورسات التدريبية
        </h2>
        <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
          كورسات شاملة ومتخصصة في مجال الهندسة المعمارية والتصميم، مع أحدث البرامج والتقنيات
        </p>
      </motion.div>
      
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {dbCourses.map((course, index) => (
          <motion.div
            key={course.id}
            variants={itemVariants}
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <Card className="bg-card border-border hover:border-foreground/20 transition-all duration-300 h-full shadow-2xl">
              {/* Course Icon */}
              <div className="p-6 pb-0">
                <motion.div
                  className={`w-16 h-16 bg-gradient-to-r ${getIconGradient(index)} rounded-xl flex items-center justify-center mb-4`}
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                >
                  <BookOpen className="h-8 w-8 text-primary-foreground" />
                </motion.div>
              </div>

              <CardHeader className="text-primary-foreground pt-0">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant={getBadgeVariant(course.level)} className="text-xs">
                    {course.level}
                  </Badge>
                  <motion.div 
                    className="flex items-center text-yellow-400"
                    whileHover={{ scale: 1.1 }}
                  >
                    <Star className="h-4 w-4 fill-current" />
                    <span className="text-sm ml-1">{course.rating}</span>
                  </motion.div>
                </div>
                <CardTitle className="text-xl text-primary-foreground mb-3">{course.title}</CardTitle>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {course.duration}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    {course.students} طالب
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="text-card-foreground">
                <CardDescription className="mb-6 text-muted-foreground leading-relaxed">
                  {course.description}
                </CardDescription>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-primary-foreground">{course.price}</span>
                  <div className="grid grid-cols-2 gap-2">
                    <CourseDetailsModal course={course}>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold w-full">
                          عرض سريع
                        </Button>
                      </motion.div>
                    </CourseDetailsModal>
                    <Button asChild variant="outline" className="w-full">
                      <Link to={`/courses/${encodeURIComponent(String(course.id))}`}>تفاصيل</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default AnimatedCoursesSection;