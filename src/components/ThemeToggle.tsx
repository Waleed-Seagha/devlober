import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext';
import { SunMedium, Moon } from 'lucide-react';

const ThemeToggle = () => {
  const { isChoco, toggleTheme } = useTheme();
  return (
    <Button 
      variant="outline" 
      onClick={toggleTheme} 
      className="h-9"
      data-theme-toggle
    >
      {isChoco ? <SunMedium /> : <Moon />}
      {isChoco ? 'الوضع النهاري' : 'الوضع الليلي'}
    </Button>
  );
};

export default ThemeToggle;


