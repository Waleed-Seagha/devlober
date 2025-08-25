import AnimatedHeader from '@/components/AnimatedHeader';
import AnimatedCoursesSection from '@/components/AnimatedCoursesSection';
import AnimatedStudentProjects from '@/components/AnimatedStudentProjects';
import AnimatedStudentProjectsByCourse from '@/components/AnimatedStudentProjectsByCourse';
import AnimatedProjectAssistance from '@/components/AnimatedProjectAssistance';
import { Button } from '@/components/ui/button';
import { LayoutGrid, FolderGit2, LifeBuoy } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '@/contexts/ThemeContext';

const AnimatedCourses = () => {
  const [selected, setSelected] = useState<'courses' | 'projects' | 'assist'>('courses');
  const { isChoco } = useTheme();
  return (
    <div className={`min-h-screen ${isChoco ? 'bg-background text-foreground' : 'bg-black text-white'}`} dir="rtl">
      <AnimatedHeader />
      
      {/* Hero Section */}
      <motion.section
        className={`pt-32 pb-16 bg-gradient-to-b ${isChoco ? 'from-primary via-secondary to-primary' : 'from-black via-gray-900 to-black'}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            className="text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            الكورسات والتدريب
          </motion.h1>
          <motion.p
            className="text-xl text-gray-400 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            ارتقِ بمهاراتك المعمارية من خلال كورساتنا المتخصصة وتعلم من خبراء المجال
          </motion.p>
        </div>
      </motion.section>

      <main className="container mx-auto px-4 py-16">
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          <Button
            variant={selected === 'courses' ? 'default' : 'secondary'}
            onClick={() => setSelected('courses')}
            className="min-w-[12rem]"
          >
            <LayoutGrid />
            الكورسات التدريبية
          </Button>
          <Button
            variant={selected === 'projects' ? 'default' : 'secondary'}
            onClick={() => setSelected('projects')}
            className="min-w-[12rem]"
          >
            <FolderGit2 />
            عرض مشاريع الطلاب
          </Button>
          <Button
            variant={selected === 'assist' ? 'default' : 'secondary'}
            onClick={() => setSelected('assist')}
            className="min-w-[12rem]"
          >
            <LifeBuoy />
            مساعدة الطلاب في المشاريع
          </Button>
        </div>

        {selected === 'courses' && (
          <AnimatedCoursesSection />
        )}
        {selected === 'projects' && (
          <div className="space-y-24">
            <AnimatedStudentProjectsByCourse />
            <AnimatedStudentProjects />
          </div>
        )}
        {selected === 'assist' && (
          <AnimatedProjectAssistance />
        )}
      </main>
    </div>
  );
};

export default AnimatedCourses;