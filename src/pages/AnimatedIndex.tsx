import AnimatedHeader from '@/components/AnimatedHeader';
import AnimatedContactCard from '@/components/AnimatedContactCard';
import AnimatedProjectCard from '@/components/AnimatedProjectCard';
import AnimatedBackground from '@/components/AnimatedBackground';
import SlidingBackground from '@/components/SlidingBackground';
import TypewriterText from '@/components/TypewriterText';
import { Button } from '@/components/ui/button';
import { GraduationCap, ArrowDown, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';
import { useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';


// بيانات افتراضية للتغذية الأولية عند أول تشغيل
const staticProjects = [
  {
    title: "فيلا سكنية فاخرة",
    description: "تصميم فيلا سكنية بطراز معماري حديث تتميز بالخطوط الهندسية النظيفة والمساحات الواسعة. يشمل التصميم حديقة خلفية واسعة ومسبح وأماكن للاسترخاء. تم استخدام مواد بناء عالية الجودة مع التركيز على الاستدامة البيئية. المشروع يضم 5 غرف نوم رئيسية، صالة استقبال فسيحة، مطبخ عصري مجهز بأحدث الأجهزة، وتراس علوي مع إطلالة بانورامية.",
    images: [
      "/images/luxuriousvilla.jpg", 
      "/images/modernvilla.jpg", 
      "/images/GreenArchitecture.jpg",
      "/images/modernarchitecture.jpg"
    ],
    category: "سكني",
    date: "2024",
    location: "الرياض، السعودية"
  },
  {
    title: "مجمع تجاري حديث",
    description: "مشروع مجمع تجاري متعدد الطوابق يضم محلات تجارية ومكاتب ومطاعم. التصميم يدمج بين الوظائف المختلفة بطريقة متناغمة مع توفير مساحات خضراء ومناطق للجلوس. يتميز بواجهة زجاجية حديثة تسمح بدخول الإضاءة الطبيعية. المجمع يحتوي على 150 محل تجاري، 50 مكتب إداري، 12 مطعم ومقهى، بالإضافة إلى مواقف سيارات تتسع لـ 800 سيارة.",
    images: [
      "/images/CommercialComplex.jpg", 
      "/images/moderncommercialcomplex.jpg", 
      "/images/ModernOffice.jpg",
      "/images/SmartOffices.jpg"
    ],
    category: "تجاري",
    date: "2023",
    location: "جدة، السعودية"
  },
  {
    title: "مسجد المجتمع",
    description: "تصميم مسجد بطراز معماري إسلامي معاصر يجمع بين الأصالة والحداثة. يتسع لـ 500 مصلي مع مرافق تعليمية ومكتبة. التصميم يركز على الهدوء والروحانية مع استخدام العناصر الطبيعية كالضوء والمياه في التصميم الداخلي. يضم المسجد قاعة متعددة الأغراض، مكتبة إسلامية، فصول لتحفيظ القرآن، ومساحات خضراء للتأمل والاسترخاء.",
    images: [
      "/images/mosque.jpg", 
      "/images/modernmosque.jpg", 
      "/images/contemporarymosque.jpg"
    ],
    category: "ديني",
    date: "2023",
    location: "الدمام، السعودية"
  },
  {
    title: "مدرسة ابتدائية مستدامة",
    description: "مشروع مدرسة ابتدائية تطبق مبادئ العمارة الخضراء والاستدامة. تضم 20 فصل دراسي ومكتبة ومختبرات وملاعب رياضية. التصميم يركز على توفير بيئة تعليمية محفزة للأطفال مع الاهتمام بالإضاءة الطبيعية والتهوية الجيدة. المدرسة مجهزة بألواح شمسية، نظام تجميع مياه الأمطار، حديقة عضوية للتعلم، ومساحات لعب آمنة ومبتكرة.",
    images: [
      "/images/EducationalEnvironment.jpg", 
      "/images/GreenSchool.jpg"
    ],
    category: "تعليمي",
    date: "2024",
    location: "مكة المكرمة، السعودية"
  },
  {
    title: "فندق بوتيك فاخر",
    description: "تصميم فندق بوتيك صغير يتكون من 30 غرفة بطراز معماري فاخر. يشمل مطعم ومقهى ومنتجع صحي صغير. التصميم يدمج بين الرفاهية والدفء المنزلي مع إطلالات خلابة على البحر الأحمر. الفندق يضم جناح ملكي، مسبح لا متناهي، سبا فاخر، مطعم للمأكولات العالمية، وصالة استقبال أنيقة مع تصميم داخلي معاصر.",
    images: [
      "/images/luxuryboutiquehotel.jpg"
    ],
    category: "فندقي",
    date: "2023",
    location: "ينبع، السعودية"
  },
  {
    title: "مكاتب إدارية ذكية",
    description: "مبنى مكاتب إدارية حديث مجهز بأحدث التقنيات الذكية. يضم 10 طوابق بمساحات مكتبية مرنة قابلة للتكيف. التصميم يركز على كفاءة الطاقة والاستدامة مع توفير بيئة عمل محفزة ومريحة للموظفين. المبنى مزود بنظام إدارة ذكي، مصاعد عالية السرعة، قاعات اجتماعات تقنية متطورة، كافيتيريا عصرية، ومواقف سيارات ذكية.",
    images: [
      "/images/ModernOffice.jpg", 
      "/images/SmartOffices.jpg"
    ],
    category: "إداري",
    date: "2024",
    location: "الخبر، السعودية"
  }
];

const heroVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 1,
      staggerChildren: 0.3
    }
  }
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 }
  }
};

export default function AnimatedIndex() {
  const { language } = useLanguage();
  const { isChoco } = useTheme();
  const [projects, setProjects] = useState(staticProjects);
  
  // جلب من Supabase مع تغذية عند أول تشغيل
  useEffect(() => {
    (async () => {
      if (!isSupabaseConfigured) return;
      const { data, error } = await supabase.from('projects').select('id,title,description,images,category,date,location');
      if (!error && data) {
        if (data.length === 0) {
          const rows = staticProjects.map(p => ({ title: p.title, description: p.description, images: p.images, category: p.category, date: p.date, location: p.location }));
          await supabase.from('projects').insert(rows);
          const { data: after } = await supabase.from('projects').select('id,title,description,images,category,date,location');
          if (after) setProjects(after as any);
        } else {
          setProjects(data as any);
        }
      }
    })();
  }, []);

  // تجميع جميع صور المشاريع في مصفوفة واحدة
  const allProjectImages = projects.flatMap((project: any) => project.images);
  return (
    <div className={`min-h-screen ${isChoco ? 'bg-background text-foreground' : 'bg-black text-white'}`} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <AnimatedHeader />
      
      {/* Hero Section */}
      <motion.section
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
        variants={heroVariants}
        initial="hidden"
        animate="visible"
      >
        {/* خلفية الصور المتغيرة */}
        <SlidingBackground 
          images={allProjectImages} 
          interval={2000}
          className="z-0"
        />
        
        {/* طبقة الجسيمات المتحركة */}
        <div className="absolute inset-0 z-10">
          <AnimatedBackground count={15} />
        </div>

        <div className="container mx-auto px-4 py-20 text-center relative z-20">
          <motion.div variants={heroItemVariants}>
            <motion.h1 
              className="text-6xl md:text-8xl font-bold mb-6 font-baskerville"
              animate={{ 
                textShadow: [
                  "0 0 10px rgba(255,255,255,0.5)",
                  "0 0 20px rgba(255,255,255,0.8)",
                  "0 0 10px rgba(255,255,255,0.5)"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <TypewriterText 
                text="العمارة الإبداعية"
                className={`text-transparent bg-clip-text bg-gradient-to-r ${isChoco ? 'from-primary to-secondary' : 'from-white to-gray-400'}`}
                speed={150}
                delay={500}
                loop={true}
                pauseDuration={3000}
              />
            </motion.h1>
          </motion.div>
          
          <motion.div variants={heroItemVariants}>
            <div className={`text-xl md:text-2xl ${isChoco ? 'text-foreground/70' : 'text-gray-300'} mb-12 max-w-3xl mx-auto leading-relaxed font-myriad`}>
              <TypewriterText 
                text="نحول أحلامك المعمارية إلى واقع ملموس بتصاميم مبتكرة وحلول هندسية متطورة"
                speed={80}
                delay={2000}
                loop={true}
                pauseDuration={4000}
              />
            </div>
          </motion.div>

          <motion.div
            className="flex items-center justify-center mb-12"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative w-96 h-96 rounded-2xl overflow-hidden border border-border shadow-2xl bg-gradient-to-br from-background/20 to-background/40 backdrop-blur-sm">
              <AnimatedBackground count={25} />
            </div>
          </motion.div>

          <motion.div variants={heroItemVariants}>
            <motion.div
              className="inline-block"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ArrowDown className={`h-8 w-8 ${isChoco ? 'text-secondary/70' : 'text-white/60'} mx-auto`} />
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
      
      <main className="container mx-auto px-4 py-20">
        {/* Contact Card Section */}
        <section className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
              <Sparkles className="h-10 w-10" />
              تواصل معنا
            </h2>
            <p className={`${isChoco ? 'text-foreground/70' : 'text-gray-400'} text-lg`}>
              ابدأ رحلتك المعمارية معنا اليوم
            </p>
          </motion.div>
          <AnimatedContactCard />
        </section>

        {/* Courses Button Section */}
        <section className="text-center mb-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
          >
            <Link to="/courses">
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block"
              >
                <Button size="lg" className={`${isChoco ? 'bg-primary hover:bg-primary/90 text-primary-foreground' : 'bg-white text-black hover:bg-gray-200'} text-xl px-12 py-8 rounded-2xl font-bold shadow-2xl`}>
                  <GraduationCap className="ml-3 h-8 w-8" />
                  الكورسات التدريبية
                </Button>
              </motion.div>
            </Link>
            <motion.p 
              className={`${isChoco ? 'text-foreground/70' : 'text-gray-400'} mt-6 text-lg`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              اكتشف كورساتنا التدريبية المتخصصة في الهندسة المعمارية والتصميم
            </motion.p>
          </motion.div>
        </section>

        {/* Projects Section */}
        <section>
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6 flex items-center justify-center gap-4">
              <Sparkles className="h-12 w-12" />
              مشاريعنا المعمارية
            </h2>
            <p className={`${isChoco ? 'text-foreground/70' : 'text-gray-400'} max-w-4xl mx-auto text-xl leading-relaxed`}>
              مجموعة متنوعة من المشاريع المعمارية التي تجمع بين الإبداع والوظائف العملية، 
              من المباني السكنية إلى المشاريع التجارية والتعليمية والدينية
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <AnimatedProjectCard
                key={index}
                title={project.title}
                description={project.description}
                images={project.images}
                category={project.category}
                date={project.date}
                location={project.location}
                index={index}
              />
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <motion.footer 
        className={`${isChoco ? 'bg-primary text-primary-foreground' : 'bg-gray-900 text-white'} py-20 mt-32`}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-4 text-center">
          <motion.h3 
            className="text-3xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            شركة الهندسة المعمارية
          </motion.h3>
          <motion.p 
            className={`${isChoco ? 'text-primary-foreground/90' : 'text-gray-300'} mb-8 text-lg max-w-2xl mx-auto`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            نحن نؤمن بأن العمارة الجيدة تغير حياة الناس وتبني مجتمعات أفضل
          </motion.p>
          <motion.div 
            className={`${isChoco ? 'border-t border-primary-foreground/30' : 'border-t border-gray-700'} pt-8`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <p className={`${isChoco ? 'text-primary-foreground/80' : 'text-gray-400'}`}>
              © 2024 شركة الهندسة المعمارية. جميع الحقوق محفوظة.
            </p>
          </motion.div>
        </div>
      </motion.footer>
    </div>
  );
}