import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

type Course = {
  id: string;
  title: string;
  description?: string;
  duration?: string;
  students?: number;
  rating?: number;
  level: string;
  price?: string;
};

const CourseDetails = () => {
  const { id } = useParams();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      if (isSupabaseConfigured) {
        const { data } = await supabase.from('courses').select('id,title,description,duration,students,rating,level,price').eq('id', id).single();
        if (data) setCourse(data as Course);
      }
      setLoading(false);
    })();
  }, [id]);

  if (loading) {
    return <div className="container mx-auto px-4 py-20" dir="rtl">جارِ التحميل...</div>;
  }
  if (!course) {
    return (
      <div className="container mx-auto px-4 py-20" dir="rtl">
        <Card>
          <CardHeader>
            <CardTitle>الدورة غير موجودة</CardTitle>
          </CardHeader>
          <CardContent>
            <Button asChild><Link to="/courses">عودة إلى الكورسات</Link></Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-20" dir="rtl">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{course.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              {course.description && <p>{course.description}</p>}
              {course.duration && <div>المدة: {course.duration}</div>}
              {course.level && <div>المستوى: {course.level}</div>}
              {course.students != null && <div>عدد الطلاب: {course.students}</div>}
              {course.rating != null && <div>التقييم: {course.rating}</div>}
              {course.price && <div>السعر: {course.price}</div>}
            </CardContent>
          </Card>
        </div>
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>إجراءات</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button asChild className="w-full"><Link to="/courses">عودة</Link></Button>
              <Button asChild variant="outline" className="w-full"><Link to="/admin">تحرير بالمشرف</Link></Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;


