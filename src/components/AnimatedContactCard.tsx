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

const AnimatedContactCard = () => {
  const socialLinks = [
    { icon: Instagram, label: 'Instagram', href: '#', color: 'hover:text-primary-foreground', bgColor: 'hover:bg-foreground/10' },
    { icon: MessageCircle, label: 'WhatsApp', href: '#', color: 'hover:text-primary-foreground', bgColor: 'hover:bg-foreground/10' },
    { icon: Mail, label: 'البريد الإلكتروني', href: 'mailto:architect@example.com', color: 'hover:text-primary-foreground', bgColor: 'hover:bg-foreground/10' },
    { icon: Phone, label: 'الهاتف', href: 'tel:+1234567890', color: 'hover:text-primary-foreground', bgColor: 'hover:bg-foreground/10' },
    { icon: Linkedin, label: 'LinkedIn', href: '#', color: 'hover:text-primary-foreground', bgColor: 'hover:bg-foreground/10' },
    { icon: ExternalLink, label: 'Behance', href: '#', color: 'hover:text-primary-foreground', bgColor: 'hover:bg-foreground/10' },
    { icon: ExternalLink, label: 'Pinterest', href: '#', color: 'hover:text-primary-foreground', bgColor: 'hover:bg-foreground/10' },
  ];

  const containerVariants = {
    hidden: { opacity: 0, y: 100 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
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
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="max-w-5xl mx-auto"
    >
      <Card className="bg-card text-card-foreground border-border shadow-2xl overflow-hidden">
        <CardContent className="p-0">
          <div className="flex flex-col md:flex-row items-stretch">
            {/* Left Profile Column */}
            <motion.aside
              variants={itemVariants}
              className="md:w-2/5 w-full relative bg-gradient-to-b from-accent/20 to-transparent p-10 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-border"
            >
              <motion.div 
                className="relative"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <motion.div 
                  className="w-44 h-44 bg-background rounded-full flex items-center justify-center shadow-2xl border-4 border-border"
                whileHover={{ 
                    boxShadow: "0 0 60px rgba(255,255,255,0.35)",
                    borderColor: "rgba(255,255,255,0.6)"
                }}
                transition={{ duration: 0.3 }}
              >
                  <User className="h-24 w-24 text-foreground" />
              </motion.div>
              <motion.div 
                  className="absolute -bottom-3 -right-3 w-12 h-12 bg-primary rounded-full border-4 border-background flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8, type: "spring", stiffness: 300 }}
              >
                <motion.div
                  className="w-3 h-3 bg-primary-foreground rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
              </motion.div>
            </motion.div>
            
              <div className="mt-8 text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">المهندس المعماري</h2>
                <p className="text-muted-foreground mt-2 max-w-sm">خبرة أكثر من 10 سنوات في العمارة الحديثة والمستدامة</p>
              </div>
            </motion.aside>

            {/* Right Content Column */}
            <div className="md:w-3/5 w-full p-8 md:p-12 relative">
              {/* geometric subtle background */}
              <div
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(45deg, currentColor 0, currentColor 1px, transparent 1px, transparent 12px)',
                  color: 'rgba(0,0,0,0.08)'
                }}
              />
              <motion.p 
                className="relative text-muted-foreground mb-10 leading-relaxed text-lg"
                variants={itemVariants}
              >
                مهندس معماري متخصص في التصميم المعماري الحديث والمستدام مع خبرة تزيد عن 10 سنوات في تطوير المشاريع السكنية والتجارية.
              </motion.p>

              {/* Social Links - Icon only, geometric style */}
              <motion.ul 
                className="relative grid grid-cols-4 sm:grid-cols-6 gap-4 mb-10"
                variants={itemVariants}
              >
                {socialLinks.map((social, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                  >
                    <Button
                      variant="outline"
                      size="icon"
                      className={`group h-14 w-14 rounded-xl border-border text-foreground ${social.color} ${social.bgColor} hover:border-foreground/60 hover:bg-accent/20 backdrop-blur-sm transition-all duration-300 relative overflow-hidden`}
                      asChild
                    >
                      <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
                        <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-accent/20 to-transparent" />
                        <social.icon className="relative h-6 w-6 text-foreground/80 group-hover:text-foreground transition-colors" />
                      </a>
                    </Button>
                  </motion.li>
                ))}
              </motion.ul>

            {/* Call to Action */}
            <motion.div
              variants={itemVariants}
                className="flex flex-col sm:flex-row items-center gap-4"
              >
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Button 
                  size="lg" 
                  className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-xl font-semibold shadow-xl"
                >
                  تواصل معنا الآن
                </Button>
              </motion.div>
              <motion.p 
                className="text-muted-foreground text-sm"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ repeat: Infinity, duration: 3 }}
              >
                متاحون على مدار الساعة للاستشارات المعمارية
              </motion.p>
            </motion.div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default AnimatedContactCard;