import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { 
  Instagram, 
  MessageCircle, 
  Mail, 
  Phone, 
  Linkedin,
  ExternalLink,
  User
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const ContactSection = () => {
  const { t, language } = useLanguage();
  const socialLinks = [
    { icon: Instagram, label: 'Instagram', href: '#', color: 'hover:text-primary-foreground', bgColor: 'hover:bg-accent/20' },
    { icon: MessageCircle, label: 'WhatsApp', href: '#', color: 'hover:text-primary-foreground', bgColor: 'hover:bg-accent/20' },
    { icon: Mail, label: t('email'), href: 'mailto:architect@example.com', color: 'hover:text-primary-foreground', bgColor: 'hover:bg-accent/20' },
    { icon: Phone, label: t('phone'), href: 'tel:+1234567890', color: 'hover:text-primary-foreground', bgColor: 'hover:bg-accent/20' },
    { icon: Linkedin, label: 'LinkedIn', href: '#', color: 'hover:text-primary-foreground', bgColor: 'hover:bg-accent/20' },
  ];

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="py-16 bg-card text-card-foreground">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="container mx-auto px-4"
      >
        <motion.h2 
          className="text-3xl md:text-4xl font-bold text-center mb-12"
          variants={itemVariants}
        >
          {t('contact_us')}
        </motion.h2>
        
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <motion.div variants={itemVariants} className="order-2 md:order-1">
            <Card className="bg-card border border-border shadow-xl overflow-hidden h-full">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 space-x-reverse mb-6">
                  <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center border-2 border-border">
                    <User className="h-8 w-8 text-foreground" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{t('contact_title')}</h3>
                    <p className="text-muted-foreground">{t('contact_description')}</p>
                  </div>
                </div>
                
                <div className="space-y-4 mb-6">
                  {socialLinks.map((social, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      className={`w-full justify-start border-border text-foreground ${social.color} transition-all duration-300 hover:border-foreground hover:bg-accent/20`}
                      asChild
                    >
                      <a href={social.href} target="_blank" rel="noopener noreferrer">
                        <social.icon className="h-4 w-4 mr-2" />
                        <span>{social.label}</span>
                      </a>
                    </Button>
                  ))}
                </div>
                
                <Button 
                  size="lg" 
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
                >
                  {t('get_in_touch')}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
          
          <motion.div variants={itemVariants} className="space-y-6 order-1 md:order-2">
            <h3 className="text-2xl font-bold">{t('contact_message')}</h3>
            <p className="text-muted-foreground leading-relaxed" style={{direction: language === 'ar' ? 'rtl' : 'ltr'}}>
              {language === 'ar' ? 
                'فريقنا من المهندسين المعماريين المحترفين جاهز لتحويل أفكارك إلى تصاميم استثنائية. سواء كنت تبحث عن تصميم منزل أحلامك أو مشروع تجاري مبتكر، نحن هنا لنقدم لك حلولاً إبداعية تلبي احتياجاتك.' :
                'Our team of professional architects is ready to transform your ideas into exceptional designs. Whether you are looking for your dream home design or an innovative commercial project, we are here to provide you with creative solutions that meet your needs.'
              }            
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-accent/10 p-4 rounded-lg border border-border">
                <h4 className="font-bold mb-2">{language === 'ar' ? 'ساعات العمل' : 'Working Hours'}</h4>
                <p className="text-sm text-muted-foreground">{language === 'ar' ? 'الأحد - الخميس: 9 صباحاً - 5 مساءً' : 'Sunday - Thursday: 9 AM - 5 PM'}</p>
              </div>
              <div className="bg-accent/10 p-4 rounded-lg border border-border">
                <h4 className="font-bold mb-2">{language === 'ar' ? 'الموقع' : 'Location'}</h4>
                <p className="text-sm text-muted-foreground">{language === 'ar' ? 'الرياض، المملكة العربية السعودية' : 'Riyadh, Saudi Arabia'}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactSection;