import { useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/components/ui/use-toast';
import { BarChart2, Layers, BookOpen, Image, Settings, Plus, Edit, Trash2, Download, Lock } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

type Project = {
  id: string;
  title: string;
  description?: string;
  images?: string[];
  category: string;
  date: string;
  location?: string;
};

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

type MediaItem = {
  id: string;
  name: string;
  url: string;
};

type SiteSettings = {
  siteName: string;
  adminPassword: string;
};

const initialProjects: Project[] = [
  { id: 'p1', title: 'فيلا سكنية فاخرة', category: 'سكني', date: '2024' },
  { id: 'p2', title: 'مجمع تجاري حديث', category: 'تجاري', date: '2023' },
];

const initialCourses: Course[] = [
  { id: 'c1', title: 'أساسيات العمارة', level: 'مبتدئ', description: '', duration: '', students: 0, rating: 0, price: '' },
  { id: 'c2', title: 'تصميم معماري متقدم', level: 'متقدم', description: '', duration: '', students: 0, rating: 0, price: '' },
];

export default function AdminDashboard() {
  const { language } = useLanguage();
  const { isChoco } = useTheme();
  const { toast } = useToast();

  const [activeTab, setActiveTab] = useState<string>('overview');
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [isProjectDialogOpen, setIsProjectDialogOpen] = useState(false);
  const [isCourseDialogOpen, setIsCourseDialogOpen] = useState(false);

  const [newProject, setNewProject] = useState<Project>({ id: '', title: '', category: '', date: '', description: '', images: [], location: '' });
  const [newCourse, setNewCourse] = useState<Course>({ id: '', title: '', level: '', description: '', duration: '', students: 0, rating: 0, price: '' });

  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [settings, setSettings] = useState<SiteSettings>({ siteName: 'xbuild', adminPassword: 'admin' });
  const [isAuthed, setIsAuthed] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [projectQuery, setProjectQuery] = useState<string>('');
  const [courseQuery, setCourseQuery] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const dir = language === 'ar' ? 'rtl' : 'ltr';

  const stats = useMemo(() => [
    { key: 'projects', label: 'المشاريع', value: projects.length, icon: Layers },
    { key: 'courses', label: 'الدورات', value: courses.length, icon: BookOpen },
    { key: 'media', label: 'الوسائط', value: mediaItems.length, icon: Image },
  ], [projects.length, courses.length]);

  // persistence load
  useEffect(() => {
    try {
      const saved = localStorage.getItem('admin_data_v1');
      if (saved && !isSupabaseConfigured) {
        const parsed = JSON.parse(saved) as { projects: Project[]; courses: Course[]; mediaItems: MediaItem[]; settings: SiteSettings };
        if (parsed.projects) setProjects(parsed.projects);
        if (parsed.courses) setCourses(parsed.courses);
        if (parsed.mediaItems) setMediaItems(parsed.mediaItems);
        if (parsed.settings) setSettings(parsed.settings);
      }
      // If supabase configured, fetch from DB
      (async () => {
        if (isSupabaseConfigured) {
          const { data: projData } = await supabase.from('projects').select('id,title,description,images,category,date,location').order('date', { ascending: false });
          if (projData) setProjects(projData as Project[]);
          const { data: courseData } = await supabase.from('courses').select('id,title,description,duration,students,rating,level,price');
          if (courseData) setCourses(courseData as Course[]);
          const { data: mediaData } = await supabase.from('media').select('id,name,url');
          if (mediaData) setMediaItems(mediaData as MediaItem[]);
        }
      })();
      setIsAuthed(localStorage.getItem('admin_authed') === '1');
    } catch {}
  }, []);

  // persistence save
  useEffect(() => {
    if (!isSupabaseConfigured) {
      const payload = JSON.stringify({ projects, courses, mediaItems, settings });
      localStorage.setItem('admin_data_v1', payload);
    }
  }, [projects, courses, mediaItems, settings]);

  const handleAddProject = async () => {
    if (!newProject.title) {
      toast({ description: 'يرجى إدخال عنوان المشروع' });
      return;
    }
    if (editingProjectId) {
      if (isSupabaseConfigured) {
        await supabase.from('projects').update({ title: newProject.title, description: newProject.description, images: newProject.images, category: newProject.category, date: newProject.date, location: newProject.location }).eq('id', editingProjectId);
      }
      setProjects(prev => prev.map(p => p.id === editingProjectId ? { ...p, ...newProject, id: editingProjectId } : p));
      setEditingProjectId(null);
      toast({ description: 'تم تعديل المشروع بنجاح' });
    } else {
      let inserted: Project = { ...newProject, id: `p-${Date.now()}` };
      if (isSupabaseConfigured) {
        const { data } = await supabase.from('projects').insert({ title: newProject.title, description: newProject.description, images: newProject.images, category: newProject.category, date: newProject.date, location: newProject.location }).select('id,title,description,images,category,date,location').single();
        if (data) inserted = data as Project;
      }
      setProjects(prev => [inserted, ...prev]);
      toast({ description: 'تم إضافة المشروع بنجاح' });
    }
    setNewProject({ id: '', title: '', category: '', date: '' });
    setIsProjectDialogOpen(false);
  };

  const handleRemoveProject = async (id: string) => {
    if (isSupabaseConfigured) {
      await supabase.from('projects').delete().eq('id', id);
    }
    setProjects(prev => prev.filter(p => p.id !== id));
    toast({ description: 'تم حذف المشروع' });
  };

  const handleAddCourse = async () => {
    if (!newCourse.title) {
      toast({ description: 'يرجى إدخال اسم الدورة' });
      return;
    }
    if (editingCourseId) {
      if (isSupabaseConfigured) {
        await supabase.from('courses').update({ title: newCourse.title, description: newCourse.description, duration: newCourse.duration, students: newCourse.students, rating: newCourse.rating, level: newCourse.level, price: newCourse.price }).eq('id', editingCourseId);
      }
      setCourses(prev => prev.map(c => c.id === editingCourseId ? { ...c, ...newCourse, id: editingCourseId } : c));
      setEditingCourseId(null);
      toast({ description: 'تم تعديل الدورة بنجاح' });
    } else {
      let inserted: Course = { ...newCourse, id: `c-${Date.now()}` };
      if (isSupabaseConfigured) {
        const { data } = await supabase.from('courses').insert({ title: newCourse.title, description: newCourse.description, duration: newCourse.duration, students: newCourse.students, rating: newCourse.rating, level: newCourse.level, price: newCourse.price }).select('id,title,description,duration,students,rating,level,price').single();
        if (data) inserted = data as Course;
      }
      setCourses(prev => [inserted, ...prev]);
      toast({ description: 'تم إضافة الدورة بنجاح' });
    }
    setNewCourse({ id: '', title: '', level: '', description: '', duration: '', students: 0, rating: 0, price: '' });
    setIsCourseDialogOpen(false);
  };

  const handleRemoveCourse = async (id: string) => {
    if (isSupabaseConfigured) {
      await supabase.from('courses').delete().eq('id', id);
    }
    setCourses(prev => prev.filter(c => c.id !== id));
    toast({ description: 'تم حذف الدورة' });
  };

  const filteredProjects = useMemo(() => {
    if (!projectQuery) return projects;
    const q = projectQuery.toLowerCase();
    return projects.filter(p => `${p.title} ${p.category} ${p.date}`.toLowerCase().includes(q));
  }, [projects, projectQuery]);

  const filteredCourses = useMemo(() => {
    if (!courseQuery) return courses;
    const q = courseQuery.toLowerCase();
    return courses.filter(c => `${c.title} ${c.level}`.toLowerCase().includes(q));
  }, [courses, courseQuery]);

  const onUploadMedia = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    if (isSupabaseConfigured) {
      const uploaded: MediaItem[] = [];
      for (const f of Array.from(files)) {
        const path = `${Date.now()}-${Math.random().toString(36).slice(2,8)}-${f.name}`;
        const { data: upRes, error } = await supabase.storage.from('media').upload(path, f, { upsert: false });
        if (!error && upRes) {
          const { data: pub } = supabase.storage.from('media').getPublicUrl(upRes.path);
          const url = pub?.publicUrl ?? '';
          let row: MediaItem = { id: '', name: f.name, url };
          const { data: saved } = await supabase.from('media').insert({ name: f.name, url }).select('id,name,url').single();
          if (saved) row = saved as MediaItem;
          uploaded.push(row);
        }
      }
      setMediaItems(prev => [...uploaded, ...prev]);
    } else {
      const items: MediaItem[] = [];
      Array.from(files).forEach(f => {
        const url = URL.createObjectURL(f);
        items.push({ id: `m-${Date.now()}-${Math.random().toString(36).slice(2,8)}`, name: f.name, url });
      });
      setMediaItems(prev => [...items, ...prev]);
    }
    toast({ description: 'تم رفع الملفات' });
  };

  const removeMedia = (id: string) => {
    setMediaItems(prev => prev.filter(m => m.id !== id));
  };

  const exportBackup = () => {
    const dataStr = localStorage.getItem('admin_data_v1') ?? JSON.stringify({ projects, courses, mediaItems, settings });
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'backup.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const importBackup = (file: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed.projects) setProjects(parsed.projects);
        if (parsed.courses) setCourses(parsed.courses);
        if (parsed.mediaItems) setMediaItems(parsed.mediaItems);
        if (parsed.settings) setSettings(parsed.settings);
        toast({ description: 'تم استيراد النسخة الاحتياطية' });
      } catch {
        toast({ description: 'ملف غير صالح' });
      }
    };
    reader.readAsText(file);
  };

  const handleLogin = () => {
    if (passwordInput === settings.adminPassword) {
      setIsAuthed(true);
      localStorage.setItem('admin_authed', '1');
      toast({ description: 'تم تسجيل الدخول' });
    } else {
      toast({ description: 'كلمة المرور غير صحيحة' });
    }
  };

  return (
    <div className={`min-h-screen ${isChoco ? 'bg-background text-foreground' : 'bg-black text-white'}`} dir={dir}>
      {!isAuthed ? (
        <div className="min-h-screen flex items-center justify-center p-6">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Lock className="h-5 w-5" />تسجيل الدخول للوحة التحكم</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="admin-pass">كلمة المرور</Label>
                <Input id="admin-pass" type="password" value={passwordInput} onChange={e => setPasswordInput(e.target.value)} />
              </div>
              <Button className="w-full" onClick={handleLogin}>تسجيل الدخول</Button>
            </CardContent>
          </Card>
        </div>
      ) : (
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className={`w-64 shrink-0 ${isChoco ? 'bg-card border-r border-border' : 'bg-black/60 border-r border-white/10'} hidden md:flex md:flex-col`}>
          <div className="px-6 py-6 text-2xl font-bold">لوحة التحكم</div>
          <nav className="px-3 space-y-2">
            <Button variant={activeTab === 'overview' ? 'default' : 'outline'} className="w-full justify-start" onClick={() => setActiveTab('overview')}>
              <BarChart2 className="h-4 w-4 ml-2" /> نظرة عامة
            </Button>
            <Button variant={activeTab === 'projects' ? 'default' : 'outline'} className="w-full justify-start" onClick={() => setActiveTab('projects')}>
              <Layers className="h-4 w-4 ml-2" /> المشاريع
            </Button>
            <Button variant={activeTab === 'courses' ? 'default' : 'outline'} className="w-full justify-start" onClick={() => setActiveTab('courses')}>
              <BookOpen className="h-4 w-4 ml-2" /> الدورات
            </Button>
            <Button variant={activeTab === 'media' ? 'default' : 'outline'} className="w-full justify-start" onClick={() => setActiveTab('media')}>
              <Image className="h-4 w-4 ml-2" /> الوسائط
            </Button>
            <Button variant={activeTab === 'settings' ? 'default' : 'outline'} className="w-full justify-start" onClick={() => setActiveTab('settings')}>
              <Settings className="h-4 w-4 ml-2" /> الإعدادات
            </Button>
          </nav>
          <div className="mt-auto p-4 space-y-2">
            <Button variant="secondary" className="w-full" onClick={exportBackup}>
              <Download className="h-4 w-4 ml-2" /> نسخ احتياطي للبيانات
            </Button>
            <label className="w-full">
              <div className="w-full">
                <Button variant="outline" className="w-full" onClick={() => fileInputRef.current?.click()}>استيراد نسخة احتياطية</Button>
                <input ref={fileInputRef} type="file" accept="application/json" className="hidden" onChange={e => importBackup(e.target.files?.[0] ?? null)} />
              </div>
            </label>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1">
          {/* Top bar */}
          <div className={`sticky top-0 z-10 ${isChoco ? 'bg-background/80' : 'bg-black/60'} backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b ${isChoco ? 'border-border' : 'border-white/10'} px-4 md:px-6 py-4 flex items-center justify-between`}>
            <div className="text-xl md:text-2xl font-bold">{settings.siteName} - إدارة الموقع</div>
            <div className="flex items-center gap-2">
              <Dialog open={isProjectDialogOpen} onOpenChange={setIsProjectDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 ml-2" /> {editingProjectId ? 'تعديل مشروع' : 'مشروع جديد'}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{editingProjectId ? 'تعديل مشروع' : 'إضافة مشروع'}</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="p-title">عنوان المشروع</Label>
                      <Input id="p-title" value={newProject.title} onChange={e => setNewProject(v => ({ ...v, title: e.target.value }))} />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="p-desc">وصف المشروع</Label>
                      <Input id="p-desc" value={newProject.description ?? ''} onChange={e => setNewProject(v => ({ ...v, description: e.target.value }))} />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="p-cat">فئة المشروع</Label>
                      <Input id="p-cat" value={newProject.category} onChange={e => setNewProject(v => ({ ...v, category: e.target.value }))} />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="p-date">سنة التنفيذ</Label>
                      <Input id="p-date" value={newProject.date} onChange={e => setNewProject(v => ({ ...v, date: e.target.value }))} />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="p-location">الموقع</Label>
                      <Input id="p-location" value={newProject.location ?? ''} onChange={e => setNewProject(v => ({ ...v, location: e.target.value }))} />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="p-images">روابط الصور (افصل بفواصل)</Label>
                      <Input id="p-images" value={(newProject.images ?? []).join(', ')} onChange={e => setNewProject(v => ({ ...v, images: e.target.value.split(',').map(s => s.trim()).filter(Boolean) }))} />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={handleAddProject}>حفظ</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Dialog open={isCourseDialogOpen} onOpenChange={setIsCourseDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <Plus className="h-4 w-4 ml-2" /> {editingCourseId ? 'تعديل دورة' : 'دورة جديدة'}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{editingCourseId ? 'تعديل دورة' : 'إضافة دورة'}</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="c-name">اسم الدورة</Label>
                      <Input id="c-name" value={newCourse.title} onChange={e => setNewCourse(v => ({ ...v, title: e.target.value }))} />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="c-desc">وصف الدورة</Label>
                      <Input id="c-desc" value={newCourse.description ?? ''} onChange={e => setNewCourse(v => ({ ...v, description: e.target.value }))} />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="c-level">المستوى</Label>
                      <Input id="c-level" value={newCourse.level} onChange={e => setNewCourse(v => ({ ...v, level: e.target.value }))} />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="c-duration">المدة</Label>
                      <Input id="c-duration" value={newCourse.duration ?? ''} onChange={e => setNewCourse(v => ({ ...v, duration: e.target.value }))} />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="c-students">عدد الطلاب</Label>
                      <Input id="c-students" type="number" value={newCourse.students ?? 0} onChange={e => setNewCourse(v => ({ ...v, students: Number(e.target.value) }))} />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="c-rating">التقييم</Label>
                      <Input id="c-rating" type="number" step="0.1" value={newCourse.rating ?? 0} onChange={e => setNewCourse(v => ({ ...v, rating: Number(e.target.value) }))} />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="c-price">السعر</Label>
                      <Input id="c-price" value={newCourse.price ?? ''} onChange={e => setNewCourse(v => ({ ...v, price: e.target.value }))} />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={handleAddCourse}>حفظ</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Content */}
          <div className="p-4 md:p-6 space-y-6">
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {stats.map(s => (
                  <Card key={s.key}>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-medium">{s.label}</CardTitle>
                      <s.icon className="h-5 w-5 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold">{s.value}</div>
                      <p className="text-xs text-muted-foreground mt-1">آخر تحديث قبل لحظات</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {activeTab === 'projects' && (
              <Card>
                <CardHeader>
                  <CardTitle>إدارة المشاريع</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-col md:flex-row gap-3">
                    <Input placeholder="ابحث في المشاريع" value={projectQuery} onChange={e => setProjectQuery(e.target.value)} />
                  </div>
                  {filteredProjects.map(p => (
                    <div key={p.id} className="flex items-center justify-between p-3 rounded-md border border-border">
                      <div className="space-y-1">
                        <div className="font-medium">{p.title}</div>
                        <div className="text-sm text-muted-foreground">{p.category} • {p.date}</div>
                        {p.location && <div className="text-xs text-muted-foreground">{p.location}</div>}
                        {p.description && <div className="text-xs text-muted-foreground line-clamp-1">{p.description}</div>}
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline" onClick={() => { setEditingProjectId(p.id); setNewProject(p); setIsProjectDialogOpen(true); }}><Edit className="h-4 w-4 ml-1" />تعديل</Button>
                        <Button size="sm" variant="destructive" onClick={() => handleRemoveProject(p.id)}><Trash2 className="h-4 w-4 ml-1" />حذف</Button>
                      </div>
                    </div>
                  ))}
                  {filteredProjects.length === 0 && (
                    <div className="text-center text-muted-foreground">لا توجد مشاريع بعد</div>
                  )}
                </CardContent>
              </Card>
            )}

            {activeTab === 'courses' && (
              <Card>
                <CardHeader>
                  <CardTitle>إدارة الدورات</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-col md:flex-row gap-3">
                    <Input placeholder="ابحث في الدورات" value={courseQuery} onChange={e => setCourseQuery(e.target.value)} />
                  </div>
                  {filteredCourses.map(c => (
                    <div key={c.id} className="flex items-center justify-between p-3 rounded-md border border-border">
                      <div className="space-y-1">
                        <div className="font-medium">{c.title}</div>
                        <div className="text-sm text-muted-foreground">المستوى: {c.level}</div>
                        {c.duration && <div className="text-xs text-muted-foreground">المدة: {c.duration}</div>}
                        {c.price && <div className="text-xs text-muted-foreground">السعر: {c.price}</div>}
                        {c.description && <div className="text-xs text-muted-foreground line-clamp-1">{c.description}</div>}
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline" onClick={() => { setEditingCourseId(c.id); setNewCourse(c); setIsCourseDialogOpen(true); }}><Edit className="h-4 w-4 ml-1" />تعديل</Button>
                        <Button size="sm" variant="destructive" onClick={() => handleRemoveCourse(c.id)}><Trash2 className="h-4 w-4 ml-1" />حذف</Button>
                      </div>
                    </div>
                  ))}
                  {filteredCourses.length === 0 && (
                    <div className="text-center text-muted-foreground">لا توجد دورات بعد</div>
                  )}
                </CardContent>
              </Card>
            )}

            {activeTab === 'media' && (
              <Card>
                <CardHeader>
                  <CardTitle>مكتبة الوسائط</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-muted-foreground">ارفع الصور والملفات لإعادة استخدامها عبر الموقع.</div>
                  <div className="mt-4">
                    <input type="file" accept="image/*" multiple onChange={e => onUploadMedia(e.target.files)} />
                  </div>
                  <div className="mt-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {mediaItems.map(m => (
                      <div key={m.id} className="border border-border rounded-md overflow-hidden">
                        <img src={m.url} alt={m.name} className="w-full h-24 object-cover" />
                        <div className="p-2 text-xs flex items-center justify-between gap-2">
                          <span className="truncate" title={m.name}>{m.name}</span>
                          <Button size="sm" variant="destructive" onClick={() => removeMedia(m.id)}>حذف</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === 'settings' && (
              <Card>
                <CardHeader>
                  <CardTitle>الإعدادات العامة</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="site-name">اسم الموقع</Label>
                    <Input id="site-name" value={settings.siteName} onChange={e => setSettings(v => ({ ...v, siteName: e.target.value }))} className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="admin-password">كلمة مرور المدير</Label>
                    <Input id="admin-password" type="password" value={settings.adminPassword} onChange={e => setSettings(v => ({ ...v, adminPassword: e.target.value }))} className="mt-2" />
                  </div>
                  <Separator />
                  <div className="flex flex-wrap gap-2">
                    <Button onClick={() => { toast({ description: 'تم حفظ الإعدادات' }); }}>حفظ الإعدادات</Button>
                    <Button variant="outline" onClick={() => { setSettings({ siteName: 'xbuild', adminPassword: 'admin' }); toast({ description: 'تمت استعادة الإعدادات الافتراضية' }); }}>استرجاع الإعدادات</Button>
                    <Button variant="destructive" onClick={() => { localStorage.removeItem('admin_authed'); setIsAuthed(false); }}>تسجيل الخروج</Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </main>
      </div>
      )}
    </div>
  );
}


