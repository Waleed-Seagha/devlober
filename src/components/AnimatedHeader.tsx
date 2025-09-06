import { Building2, Menu, X, Home, GraduationCap, Languages, Sun, Moon, Settings } from 'lucide-react';
import { useState, useEffect } from 'react';
import LanguageToggle from './ui/language-toggle';
import ThemeToggle from './ThemeToggle';
import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'framer-motion';
import { useTheme } from '@/contexts/ThemeContext';

const AnimatedHeader = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t, language, setLanguage } = useLanguage();
  const { isChoco, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isChoco
          ? (isScrolled ? 'bg-primary shadow-2xl' : 'bg-primary/95')
          : (isScrolled ? 'bg-black shadow-2xl' : 'bg-black/90')
      }`}
    >
      <div className="container mx-auto px-3 py-3 md:px-4 md:py-4">
        {/* Desktop Layout */}
        <div className="hidden md:flex items-center justify-between">
          {/* Left controls (Desktop) */}
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <LanguageToggle />
          </div>
          
          {/* Logo (Desktop) */}
          <motion.div 
            className="flex items-center space-x-4 space-x-reverse"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.div 
              className="bg-card p-3 rounded-xl shadow-lg border border-border"
              whileHover={{ rotate: 5, scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              <Building2 className="h-8 w-8 text-foreground" />
            </motion.div>
            <div>
              <motion.h1 
                className="text-2xl font-bold text-primary-foreground font-baskerville"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                xbuild
              </motion.h1>
              <motion.p 
                className="text-primary-foreground/80 text-sm font-myriad"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                {t('tagline')}
              </motion.p>
            </div>
          </motion.div>

          {/* Navigation (Desktop) */}
          <nav className="flex items-center gap-2">
            {[t('home'), t('courses'), 'لوحة التحكم'].map((item, index) => (
              <motion.a
                key={item}
                href={item === t('courses') ? '/courses' : item === 'لوحة التحكم' ? '/admin' : '/'}
                className={`relative px-6 py-3 rounded-full font-medium transition-all duration-300 group overflow-hidden ${
                  isChoco 
                    ? 'text-primary-foreground/90 hover:text-primary-foreground bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/30' 
                    : 'text-white/90 hover:text-white bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/25'
                } backdrop-blur-sm shadow-lg hover:shadow-xl`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10">{item}</span>
                <motion.div
                  className={`absolute inset-0 ${isChoco ? 'bg-white/20' : 'bg-white/10'} opacity-0 group-hover:opacity-100`}
                  initial={false}
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  className={`absolute bottom-0 left-0 h-0.5 w-0 ${isChoco ? 'bg-primary-foreground' : 'bg-white'}`}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                />
              </motion.a>
            ))}
          </nav>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden">
          {/* Top Row: Logo */}
          <div className="flex items-center justify-center mb-3">
            <motion.div 
              className="flex items-center space-x-3 space-x-reverse"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.div 
                className="bg-card p-2 rounded-lg shadow-lg border border-border"
                whileHover={{ rotate: 5, scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <Building2 className="h-6 w-6 text-foreground" />
              </motion.div>
              <div>
                <motion.h1 
                  className="text-lg font-bold text-primary-foreground"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                >
                  xbuild
                </motion.h1>
                <motion.p 
                  className="text-primary-foreground/80 text-xs"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                >
                  {t('tagline')}
                </motion.p>
              </div>
            </motion.div>
          </div>

          {/* Bottom Row: Navigation + Controls */}
          <div className="flex items-center justify-center gap-3">
            {/* Navigation Buttons - Icons Only on Mobile */}
            <motion.a
              href="/"
              className={`relative p-3 rounded-full transition-all duration-300 group overflow-hidden ${
                isChoco 
                  ? 'text-primary-foreground/90 hover:text-primary-foreground bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/30' 
                  : 'text-white/90 hover:text-white bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/25'
              } backdrop-blur-sm shadow-lg hover:shadow-xl`}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Home className="h-5 w-5" />
              <motion.div
                className={`absolute inset-0 ${isChoco ? 'bg-white/20' : 'bg-white/10'} opacity-0 group-hover:opacity-100 rounded-full`}
                initial={false}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
            
            <motion.a
              href="/courses"
              className={`relative p-3 rounded-full transition-all duration-300 group overflow-hidden ${
                isChoco 
                  ? 'text-primary-foreground/90 hover:text-primary-foreground bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/30' 
                  : 'text-white/90 hover:text-white bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/25'
              } backdrop-blur-sm shadow-lg hover:shadow-xl`}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <GraduationCap className="h-5 w-5" />
              <motion.div
                className={`absolute inset-0 ${isChoco ? 'bg-white/20' : 'bg-white/10'} opacity-0 group-hover:opacity-100 rounded-full`}
                initial={false}
                transition={{ duration: 0.3 }}
              />
            </motion.a>

            <motion.a
              href="/admin"
              className={`relative p-3 rounded-full transition-all duration-300 group overflow-hidden ${
                isChoco 
                  ? 'text-primary-foreground/90 hover:text-primary-foreground bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/30' 
                  : 'text-white/90 hover:text-white bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/25'
              } backdrop-blur-sm shadow-lg hover:shadow-xl`}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.5 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Settings className="h-5 w-5" />
              <motion.div
                className={`absolute inset-0 ${isChoco ? 'bg-white/20' : 'bg-white/10'} opacity-0 group-hover:opacity-100 rounded-full`}
                initial={false}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
            
            {/* Language Toggle - Icon Only */}
            <motion.button
              onClick={() => {
                // استدعاء دالة تغيير اللغة مباشرة
                setLanguage(language === 'ar' ? 'en' : 'ar');
              }}
              className={`relative p-3 rounded-full transition-all duration-300 group overflow-hidden ${
                isChoco 
                  ? 'text-primary-foreground/90 hover:text-primary-foreground bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/30' 
                  : 'text-white/90 hover:text-white bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/25'
              } backdrop-blur-sm shadow-lg hover:shadow-xl`}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Languages className="h-5 w-5" />
              <motion.div
                className={`absolute inset-0 ${isChoco ? 'bg-white/20' : 'bg-white/10'} opacity-0 group-hover:opacity-100 rounded-full`}
                initial={false}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
            
            {/* Theme Toggle - Icon Only */}
            <motion.button
              onClick={toggleTheme}
              className={`relative p-3 rounded-full transition-all duration-300 group overflow-hidden ${
                isChoco 
                  ? 'text-primary-foreground/90 hover:text-primary-foreground bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/30' 
                  : 'text-white/90 hover:text-white bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/25'
              } backdrop-blur-sm shadow-lg hover:shadow-xl`}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.5 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                key={isChoco ? 'moon' : 'sun'}
                initial={{ rotate: -180, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 180, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {isChoco ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              </motion.div>
              <motion.div
                className={`absolute inset-0 ${isChoco ? 'bg-white/20' : 'bg-white/10'} opacity-0 group-hover:opacity-100 rounded-full`}
                initial={false}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
            
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default AnimatedHeader;