import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Calendar, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export interface StudentProject {
  id: number;
  studentName: string;
  projectTitle: string;
  description: string;
  course: string;
  completionDate: string;
}

export const studentProjects: StudentProject[] = [
  {
    id: 1,
    studentName: "أحمد محمد",
    projectTitle: "تصميم فيلا سكنية حديثة",
    description: "مشروع تخرج لتصميم فيلا سكنية بطراز معماري حديث مع التركيز على الاستدامة",
    course: "أساسيات التصميم المعماري",
    completionDate: "2024-01-15"
  },
  {
    id: 2,
    studentName: "فاطمة أحمد",
    projectTitle: "مجمع تجاري متعدد الاستخدامات",
    description: "تصميم مجمع تجاري يضم محلات ومكاتب ومساحات ترفيهية",
    course: "Revit Architecture",
    completionDate: "2024-02-20"
  },
  {
    id: 3,
    studentName: "محمد علي",
    projectTitle: "مدرسة ابتدائية صديقة للبيئة",
    description: "تصميم مدرسة ابتدائية تطبق مبادئ العمارة الخضراء والاستدامة",
    course: "التصميم المستدام والأخضر",
    completionDate: "2024-03-10"
  },
  {
    id: 4,
    studentName: "سارة خالد",
    projectTitle: "فندق بوتيك على الواجهة البحرية",
    description: "تصميم فندق صغير بطراز معاصر يستفيد من المنظر البحري",
    course: "3D Max و Vray للتصميم المعماري",
    completionDate: "2024-02-28"
  },
  {
    id: 5,
    studentName: "عبدالله حسن",
    projectTitle: "مسجد المجتمع المحلي",
    description: "تصميم مسجد يخدم المجتمع المحلي بطراز معماري إسلامي معاصر",
    course: "أساسيات التصميم المعماري",
    completionDate: "2024-01-30"
  },
  {
    id: 6,
    studentName: "نور الدين",
    projectTitle: "مركز ثقافي وفني",
    description: "تصميم مركز ثقافي يضم مسرح وقاعات عرض ومكتبة عامة",
    course: "تخطيط المدن الذكية",
    completionDate: "2024-03-05"
  }
];

const AnimatedStudentProjects = () => {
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
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const getGradientByIndex = (index: number) => {
    const gradients = [
      'from-blue-500 to-purple-600',
      'from-green-500 to-teal-600',
      'from-orange-500 to-red-600',
      'from-purple-500 to-pink-600',
      'from-yellow-500 to-orange-600',
      'from-indigo-500 to-blue-600'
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
          <Award className="h-12 w-12" />
          مشاريع الطلاب
        </h2>
        <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
          أعمال متميزة من طلابنا الذين أكملوا الكورسات التدريبية بنجاح
        </p>
      </motion.div>
      
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {studentProjects.map((project, index) => (
          <motion.div
            key={project.id}
            variants={itemVariants}
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <Card className="bg-card border-border hover:border-foreground/20 transition-all duration-300 h-full shadow-2xl overflow-hidden">
              {/* Project Image Placeholder */}
              <div className={`h-48 bg-gradient-to-br ${getGradientByIndex(index)} flex items-center justify-center text-primary-foreground relative overflow-hidden`}>
                <motion.div
                  className="text-center z-10"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <Award className="h-16 w-16 mx-auto mb-2" />
                  <p className="text-lg font-semibold">مشروع الطالب</p>
                </motion.div>
                
                {/* Animated particles */}
                <div className="absolute inset-0">
                  {[...Array(10)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-primary-foreground/30 rounded-full"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.3, 0.8, 0.3],
                      }}
                      transition={{
                        duration: 2 + Math.random(),
                        repeat: Infinity,
                        delay: Math.random() * 2,
                      }}
                    />
                  ))}
                </div>
              </div>

              <CardHeader className="text-primary-foreground">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="border-foreground/20 text-primary-foreground bg-accent/10">
                    {project.course}
                  </Badge>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-1" />
                    {new Date(project.completionDate).toLocaleDateString('ar-SA')}
                  </div>
                </div>
                <CardTitle className="text-xl text-primary-foreground mb-2">{project.projectTitle}</CardTitle>
                <div className="flex items-center text-sm text-muted-foreground">
                  <User className="h-4 w-4 mr-1" />
                  {project.studentName}
                </div>
              </CardHeader>
              
              <CardContent className="text-card-foreground">
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {project.description}
                </CardDescription>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default AnimatedStudentProjects;