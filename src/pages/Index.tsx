import Header from '@/components/Header';
import ContactCard from '@/components/ContactCard';
import ProjectCard from '@/components/ProjectCard';
import { Button } from '@/components/ui/button';
import { GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
  {
    title: "فيلا سكنية فاخرة",
    description: "تصميم فيلا سكنية بطراز معماري حديث تتميز بالخطوط الهندسية النظيفة والمساحات الواسعة. يشمل التصميم حديقة خلفية واسعة ومسبح وأماكن للاسترخاء. تم استخدام مواد بناء عالية الجودة مع التركيز على الاستدامة البيئية.",
    images: ["/images/modernvilla.jpg", "/images/modernvilla.jpg", "/images/luxuriousvilla.jpg"],
    category: "سكني",
    date: "2024",
    location: "الرياض، السعودية"
  },
  {
    title: "مجمع تجاري حديث",
    description: "مشروع مجمع تجاري متعدد الطوابق يضم محلات تجارية ومكاتب ومطاعم. التصميم يدمج بين الوظائف المختلفة بطريقة متناغمة مع توفير مساحات خضراء ومناطق للجلوس. يتميز بواجهة زجاجية حديثة تسمح بدخول الإضاءة الطبيعية.",
    images: ["/images/moderncommercialcomplex.jpg", "/images/modernarchitecture.jpg"],
    category: "تجاري",
    date: "2023",
    location: "جدة، السعودية"
  },
  {
    title: "مسجد المجتمع",
    description: "تصميم مسجد بطراز معماري إسلامي معاصر يجمع بين الأصالة والحداثة. يتسع لـ 500 مصلي مع مرافق تعليمية ومكتبة. التصميم يركز على الهدوء والروحانية مع استخدام العناصر الطبيعية كالضوء والمياه في التصميم الداخلي.",
    images: ["/images/contemporarymosque.jpg", "/images/modernmosque.jpg", "/images/mosque.jpg", "/images/GreenSchool.jpg"],
    category: "ديني",
    date: "2023",
    location: "الدمام، السعودية"
  },
  {
    title: "مدرسة ابتدائية مستدامة",
    description: "مشروع مدرسة ابتدائية تطبق مبادئ العمارة الخضراء والاستدامة. تضم 20 فصل دراسي ومكتبة ومختبرات وملاعب رياضية. التصميم يركز على توفير بيئة تعليمية محفزة للأطفال مع الاهتمام بالإضاءة الطبيعية والتهوية الجيدة.",
    images: ["/images/GreenArchitecture.jpg", "/images/EducationalEnvironment.jpg"],
    category: "تعليمي",
    date: "2024",
    location: "مكة المكرمة، السعودية"
  },
  {
    title: "فندق بوتيك فاخر",
    description: "تصميم فندق بوتيك صغير يتكون من 30 غرفة بطراز معماري فاخر. يشمل مطعم ومقهى ومنتجع صحي صغير. التصميم يدمج بين الرفاهية والدفء المنزلي مع إطلالات خلابة على البحر الأحمر.",
    images: ["/images/luxuryboutiquehotel.jpg", "/images/SmartOffices.jpg", "/images/luxuryboutiquehotel.jpg"],
    category: "فندقي",
    date: "2023",
    location: "ينبع، السعودية"
  },
  {
    title: "مكاتب إدارية ذكية",
    description: "مبنى مكاتب إدارية حديث مجهز بأحدث التقنيات الذكية. يضم 10 طوابق بمساحات مكتبية مرنة قابلة للتكيف. التصميم يركز على كفاءة الطاقة والاستدامة مع توفير بيئة عمل محفزة ومريحة للموظفين.",
    images: ["/images/ModernOffice.jpg", "/images/ModernOffice.jpg"],
    category: "إداري",
    date: "2024",
    location: "الخبر، السعودية"
  }
];

export default function Index() {
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        {/* Contact Card Section */}
        <section className="mb-16">
          <ContactCard />
        </section>

        {/* Courses Button Section */}
        <section className="text-center mb-16">
          <Link to="/courses">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 rounded-xl">
              <GraduationCap className="ml-2 h-6 w-6" />
              الكورسات التدريبية
            </Button>
          </Link>
          <p className="text-gray-600 mt-4">
            اكتشف كورساتنا التدريبية المتخصصة في الهندسة المعمارية والتصميم
          </p>
        </section>

        {/* Projects Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">مشاريعنا المعمارية</h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              مجموعة متنوعة من المشاريع المعمارية التي تجمع بين الإبداع والوظائف العملية، 
              من المباني السكنية إلى المشاريع التجارية والتعليمية والدينية
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard
                key={index}
                title={project.title}
                description={project.description}
                images={project.images}
                category={project.category}
                date={project.date}
                location={project.location}
              />
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-20">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-4">شركة الهندسة المعمارية</h3>
          <p className="text-gray-300 mb-6">
            نحن نؤمن بأن العمارة الجيدة تغير حياة الناس وتبني مجتمعات أفضل
          </p>
          <div className="border-t border-gray-700 pt-6">
            <p className="text-gray-400">
              © 2024 شركة الهندسة المعمارية. جميع الحقوق محفوظة.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}