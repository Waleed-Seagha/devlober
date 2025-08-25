import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { BookOpen, Award } from 'lucide-react';
import { courses } from './AnimatedCoursesSection';
import { studentProjects } from './AnimatedStudentProjects';

const AnimatedStudentProjectsByCourse = () => {
  const projectsByCourse: Record<string, typeof studentProjects> = courses.reduce((acc, course) => {
    acc[course.title] = studentProjects.filter((p) => p.course === course.title);
    return acc;
  }, {} as Record<string, typeof studentProjects>);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
    <div className="space-y-12">
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-bold text-primary-foreground mb-2 flex items-center justify-center gap-3">
          <BookOpen className="h-10 w-10" />
          مشاريع الطلاب حسب الكورس
        </h2>
        <p className="text-muted-foreground">عرض عناوين الكورسات وأعمال الطلاب المرتبطة بكل كورس</p>
      </motion.div>

      <div className="space-y-10">
        {courses.map((course, idx) => {
          const list = projectsByCourse[course.title] || [];
          return (
            <motion.div key={course.id} variants={containerVariants} initial="hidden" animate="visible">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-semibold text-primary-foreground flex items-center gap-2">
                  <Badge className="bg-accent/20 text-primary-foreground border-border">{idx + 1}</Badge>
                  {course.title}
                </h3>
                <span className="text-sm text-muted-foreground">{list.length} مشروع</span>
              </div>

              {list.length === 0 ? (
                <div className="text-muted-foreground text-sm">لا توجد مشاريع مضافة لهذا الكورس حالياً.</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {list.map((p) => (
                    <motion.div key={p.id} variants={itemVariants} whileHover={{ y: -6 }}>
                      <Card className="bg-card border-border hover:border-foreground/20 transition-all duration-300 h-full">
                        <div className="h-36 bg-gradient-to-br from-primary to-secondary text-primary-foreground flex items-center justify-center">
                          <Award className="h-10 w-10" />
                        </div>
                        <CardHeader className="text-primary-foreground">
                          <CardTitle className="text-lg">{p.projectTitle}</CardTitle>
                          <div className="text-sm text-muted-foreground">{p.studentName}</div>
                        </CardHeader>
                        <CardContent className="text-muted-foreground text-sm">{p.description}</CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default AnimatedStudentProjectsByCourse;


