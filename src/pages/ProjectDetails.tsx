import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

type Project = {
  id: string;
  title: string;
  description?: string;
  images?: string[];
  category: string;
  date: string;
  location?: string;
};

const ProjectDetails = () => {
  const { id } = useParams();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      if (isSupabaseConfigured) {
        const { data } = await supabase.from('projects').select('id,title,description,images,category,date,location').eq('id', id).single();
        if (data) setProject(data as Project);
      }
      setLoading(false);
    })();
  }, [id]);

  if (loading) {
    return <div className="container mx-auto px-4 py-20" dir="rtl">جارِ التحميل...</div>;
  }
  if (!project) {
    return (
      <div className="container mx-auto px-4 py-20" dir="rtl">
        <Card>
          <CardHeader>
            <CardTitle>المشروع غير موجود</CardTitle>
          </CardHeader>
          <CardContent>
            <Button asChild><Link to="/">عودة للرئيسية</Link></Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-20" dir="rtl">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {(project.images ?? []).length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {(project.images ?? []).map((src, i) => (
                <img key={i} src={src} alt={project.title} className="w-full h-40 object-cover rounded-md" />
              ))}
            </div>
          )}
          <Card>
            <CardHeader>
              <CardTitle>{project.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              {project.description && <p>{project.description}</p>}
              <div>الفئة: {project.category}</div>
              <div>السنة: {project.date}</div>
              {project.location && <div>الموقع: {project.location}</div>}
            </CardContent>
          </Card>
        </div>
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>إجراءات</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button asChild className="w-full"><Link to="/">عودة</Link></Button>
              <Button asChild variant="outline" className="w-full"><Link to="/admin">تحرير بالمشرف</Link></Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;


