import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Calendar } from 'lucide-react';

interface StudentProject {
  id: number;
  studentName: string;
  projectTitle: string;
  description: string;
  course: string;
  completionDate: string;
}

const studentProjects: StudentProject[] = [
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

const StudentProjects = () => {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">مشاريع الطلاب</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          أعمال متميزة من طلابنا الذين أكملوا الكورسات التدريبية بنجاح
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {studentProjects.map((project) => (
          <Card key={project.id} className="hover:shadow-lg transition-shadow duration-300">
            <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-blue-600 font-semibold">
              صورة المشروع
            </div>
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge variant="outline">{project.course}</Badge>
                <div className="flex items-center text-sm text-gray-500">
                  <Calendar className="h-4 w-4 mr-1" />
                  {new Date(project.completionDate).toLocaleDateString('ar-SA')}
                </div>
              </div>
              <CardTitle className="text-lg">{project.projectTitle}</CardTitle>
              <div className="flex items-center text-sm text-gray-600">
                <User className="h-4 w-4 mr-1" />
                {project.studentName}
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>
                {project.description}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default StudentProjects;