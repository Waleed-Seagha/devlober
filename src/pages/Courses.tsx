import Header from '@/components/Header';
import CoursesSection from '@/components/CoursesSection';
import StudentProjects from '@/components/StudentProjects';

const Courses = () => {
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <CoursesSection />
        <div className="mt-16">
          <StudentProjects />
        </div>
      </main>
    </div>
  );
};

export default Courses;