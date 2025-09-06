import AnimatedHeader from '@/components/AnimatedHeader';
import AnimatedCoursesSection from '@/components/AnimatedCoursesSection';
import { motion } from 'framer-motion';
import { useTheme } from '@/contexts/ThemeContext';

const AnimatedCourses = () => {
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
            className="text-6xl font-bold mb-6 font-baskerville"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            الكورسات والتدريب
          </motion.h1>
          <motion.p
            className="text-xl text-gray-400 max-w-3xl mx-auto font-myriad"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            ارتقِ بمهاراتك المعمارية من خلال كورساتنا المتخصصة وتعلم من خبراء المجال
          </motion.p>
        </div>
      </motion.section>

      <main className="container mx-auto px-4 py-16">
        <AnimatedCoursesSection />
      </main>
    </div>
  );
};

export default AnimatedCourses;
