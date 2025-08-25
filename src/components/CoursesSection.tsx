import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Users, Star } from 'lucide-react';

interface Course {
  id: number;
  title: string;
  description: string;
  duration: string;
  students: number;
  rating: number;
  level: string;
  price: string;
}

const courses: Course[] = [
  {
    id: 1,
    title: "أساسيات التصميم المعماري",
    description: "تعلم أساسيات التصميم المعماري من البداية مع التطبيق العملي",
    duration: "8 أسابيع",
    students: 150,
    rating: 4.8,
    level: "مبتدئ",
    price: "299$"
  },
  {
    id: 2,
    title: "AutoCAD للمعماريين",
    description: "إتقان برنامج AutoCAD في الرسم المعماري والتقني",
    duration: "6 أسابيع",
    students: 120,
    rating: 4.9,
    level: "متوسط",
    price: "399$"
  },
  {
    id: 3,
    title: "3D Max و Vray للتصميم المعماري",
    description: "إنشاء مجسمات ثلاثية الأبعاد واقعية للمشاريع المعمارية",
    duration: "10 أسابيع",
    students: 95,
    rating: 4.7,
    level: "متقدم",
    price: "599$"
  },
  {
    id: 4,
    title: "Revit Architecture",
    description: "نمذجة معلومات البناء (BIM) باستخدام Revit",
    duration: "12 أسابيع",
    students: 80,
    rating: 4.6,
    level: "متقدم",
    price: "699$"
  },
  {
    id: 5,
    title: "SketchUp للتصميم السريع",
    description: "تعلم التصميم السريع والنمذجة الأولية باستخدام SketchUp",
    duration: "4 أسابيع",
    students: 200,
    rating: 4.5,
    level: "مبتدئ",
    price: "199$"
  },
  {
    id: 6,
    title: "Photoshop للمعماريين",
    description: "تطوير المخططات والعروض التقديمية باستخدام Photoshop",
    duration: "5 أسابيع",
    students: 130,
    rating: 4.4,
    level: "متوسط",
    price: "249$"
  },
  {
    id: 7,
    title: "التصميم المستدام والأخضر",
    description: "مبادئ العمارة المستدامة والتصميم الصديق للبيئة",
    duration: "6 أسابيع",
    students: 75,
    rating: 4.8,
    level: "متوسط",
    price: "449$"
  },
  {
    id: 8,
    title: "تخطيط المدن الذكية",
    description: "أحدث تقنيات التخطيط الحضري والمدن الذكية",
    duration: "8 أسابيع",
    students: 60,
    rating: 4.7,
    level: "متقدم",
    price: "799$"
  },
  {
    id: 9,
    title: "التصميم الداخلي المعماري",
    description: "دمج التصميم المعماري مع التصميم الداخلي",
    duration: "7 أسابيع",
    students: 110,
    rating: 4.6,
    level: "متوسط",
    price: "399$"
  },
  {
    id: 10,
    title: "إدارة المشاريع المعمارية",
    description: "إدارة المشاريع المعمارية من البداية حتى التسليم",
    duration: "6 أسابيع",
    students: 85,
    rating: 4.5,
    level: "متقدم",
    price: "549$"
  },
  {
    id: 11,
    title: "الرسم المعماري اليدوي",
    description: "فن الرسم المعماري اليدوي والإسكتشات السريعة",
    duration: "4 أسابيع",
    students: 90,
    rating: 4.3,
    level: "مبتدئ",
    price: "179$"
  },
  {
    id: 12,
    title: "تقنيات البناء الحديثة",
    description: "أحدث تقنيات ومواد البناء في العمارة المعاصرة",
    duration: "9 أسابيع",
    students: 70,
    rating: 4.8,
    level: "متقدم",
    price: "649$"
  }
];

const CoursesSection = () => {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-foreground mb-4">الكورسات التدريبية</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          كورسات شاملة ومتخصصة في مجال الهندسة المعمارية والتصميم، مع أحدث البرامج والتقنيات
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge variant={course.level === 'مبتدئ' ? 'default' : course.level === 'متوسط' ? 'secondary' : 'destructive'}>
                  {course.level}
                </Badge>
                <div className="flex items-center text-yellow-500">
                  <Star className="h-4 w-4 fill-current" />
                  <span className="text-sm ml-1">{course.rating}</span>
                </div>
              </div>
              <CardTitle className="text-lg">{course.title}</CardTitle>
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
            <CardContent>
              <CardDescription className="mb-4">
                {course.description}
              </CardDescription>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-primary">{course.price}</span>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  التسجيل الآن
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CoursesSection;