import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AnimatedIndex from './pages/AnimatedIndex';
import AnimatedCourses from './pages/AnimatedCourses';
import NotFound from './pages/NotFound';
import AdminDashboard from './pages/AdminDashboard';
import ProjectDetails from './pages/ProjectDetails';
import CourseDetails from './pages/CourseDetails';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AnimatedIndex />} />
          <Route path="/courses" element={<AnimatedCourses />} />
          <Route path="/projects/:id" element={<ProjectDetails />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;