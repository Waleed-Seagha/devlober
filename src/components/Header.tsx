import { Building2 } from 'lucide-react';
import LanguageToggle from './ui/language-toggle';
import { useLanguage } from '../contexts/LanguageContext';

const Header = () => {
  const { t } = useLanguage();
  return (
    <header className="bg-card shadow-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <LanguageToggle />
          <nav className="hidden md:flex space-x-8 space-x-reverse">
            <a href="/" className="text-muted-foreground hover:text-foreground transition-colors">{t('home')}</a>
            <a href="/courses" className="text-muted-foreground hover:text-foreground transition-colors">{t('courses')}</a>
            <a href="/admin" className="text-muted-foreground hover:text-foreground transition-colors">لوحة التحكم</a>
          </nav>
          <div className="flex items-center space-x-4 space-x-reverse order-first">
            <div className="bg-primary p-3 rounded-lg">
              <Building2 className="h-8 w-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">xbuild</h1>
              <p className="text-muted-foreground">{t('tagline')}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;