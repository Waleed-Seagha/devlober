import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'ar' | 'en';

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
};

const translations = {
  ar: {
    'home': 'الرئيسية',
    'courses': 'الكورسات',
    'tagline': 'تصميم معماري متميز وحلول هندسية إبداعية',
    'language': 'English',
    'email': 'البريد الإلكتروني',
    'phone': 'الهاتف',
    'contact_us': 'تواصل معنا',
    'contact_title': 'تواصل مع xbuild',
    'contact_description': 'شركة هندسة معمارية متخصصة',
    'contact_message': 'نحن هنا لمساعدتك في تحقيق رؤيتك المعمارية',
    'get_in_touch': 'تواصل معنا',
    'send_message': 'أرسل رسالة',
    'view_portfolio': 'عرض المشاريع',
    'contact_info': 'معلومات التواصل',
    'follow_us': 'تابعنا',
    'services_title': 'خدمات xbuild المعمارية',
    'services_subtitle': 'نقدم مجموعة متكاملة من الخدمات المعمارية والهندسية لتلبية احتياجاتك',
    'architectural_design': 'تصميم معماري',
    'architectural_design_desc': 'تصاميم معمارية مبتكرة تجمع بين الجمال والوظيفة',
    'interior_design': 'تصميم داخلي',
    'interior_design_desc': 'مساحات داخلية مريحة وعملية تعكس شخصيتك',
    'urban_planning': 'تخطيط حضري',
    'urban_planning_desc': 'تخطيط المدن والمناطق الحضرية بطريقة مستدامة',
    'landscape_design': 'تصميم المناظر الطبيعية',
    'landscape_design_desc': 'تصميم المساحات الخارجية والحدائق بأسلوب متناغم مع البيئة',
    'project_management': 'إدارة المشاريع',
    'project_management_desc': 'إدارة مشاريع البناء من البداية إلى النهاية بكفاءة عالية',
    'engineering_consultancy': 'استشارات هندسية',
    'engineering_consultancy_desc': 'خدمات استشارية متخصصة في مجال الهندسة المعمارية',
    'stats_title': 'إنجازات xbuild',
    'stats_subtitle': 'نفتخر بإنجازاتنا وبثقة عملائنا في خدماتنا المعمارية المتميزة',
    'completed_projects': 'مشروع مكتمل',
    'architectural_awards': 'جائزة معمارية',
    'happy_clients': 'عميل سعيد',
    'years_experience': 'سنوات خبرة',
  },
  en: {
    'home': 'Home',
    'courses': 'Courses',
    'tagline': 'Distinguished architectural design and creative engineering solutions',
    'language': 'العربية',
    'email': 'Email',
    'phone': 'Phone',
    'contact_us': 'Contact Us',
    'contact_title': 'Contact xbuild',
    'contact_description': 'Specialized Architectural Engineering Company',
    'contact_message': 'We are here to help you achieve your architectural vision',
    'get_in_touch': 'Get in Touch',
    'send_message': 'Send Message',
    'view_portfolio': 'View Portfolio',
    'contact_info': 'Contact Information',
    'follow_us': 'Follow Us',
    'services_title': 'xbuild Architectural Services',
    'services_subtitle': 'We provide a comprehensive range of architectural and engineering services to meet your needs',
    'architectural_design': 'Architectural Design',
    'architectural_design_desc': 'Innovative architectural designs that combine beauty and function',
    'interior_design': 'Interior Design',
    'interior_design_desc': 'Comfortable and practical interior spaces that reflect your personality',
    'urban_planning': 'Urban Planning',
    'urban_planning_desc': 'Planning cities and urban areas in a sustainable way',
    'landscape_design': 'Landscape Design',
    'landscape_design_desc': 'Designing outdoor spaces and gardens in harmony with the environment',
    'project_management': 'Project Management',
    'project_management_desc': 'Managing construction projects from start to finish with high efficiency',
    'engineering_consultancy': 'Engineering Consultancy',
    'engineering_consultancy_desc': 'Specialized consulting services in the field of architectural engineering',
    'stats_title': 'xbuild Achievements',
    'stats_subtitle': 'We are proud of our achievements and our clients\'s trust in our distinguished architectural services',
    'completed_projects': 'Completed Projects',
    'architectural_awards': 'Architectural Awards',
    'happy_clients': 'Happy Clients',
    'years_experience': 'Years of Experience',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};