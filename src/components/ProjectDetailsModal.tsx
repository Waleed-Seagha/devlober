import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Eye, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Image3DCarousel from './Image3DCarousel';

interface ProjectDetailsModalProps {
  title: string;
  description: string;
  images: string[];
  category: string;
  date: string;
  location: string;
  children: React.ReactNode;
}

const ProjectDetailsModal = ({ 
  title, 
  description, 
  images, 
  category, 
  date, 
  location, 
  children 
}: ProjectDetailsModalProps) => {
  const [showImages, setShowImages] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const getGradientByCategory = (category: string) => {
    const gradients = {
      'سكني': 'from-blue-600 via-blue-700 to-blue-800',
      'تجاري': 'from-green-600 via-green-700 to-green-800',
      'ديني': 'from-purple-600 via-purple-700 to-purple-800',
      'تعليمي': 'from-orange-600 via-orange-700 to-orange-800',
      'فندقي': 'from-red-600 via-red-700 to-red-800',
      'إداري': 'from-gray-600 via-gray-700 to-gray-800'
    };
    return gradients[category as keyof typeof gradients] || 'from-gray-600 via-gray-700 to-gray-800';
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 50 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.8, 
      y: 50,
      transition: {
        duration: 0.3
      }
    }
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-background border-border">
        <AnimatePresence>
          {isOpen && !showImages && (
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-6"
            >
              {/* Header with gradient background */}
              <motion.div 
                className={`relative p-6 rounded-lg bg-gradient-to-r ${getGradientByCategory(category)} text-white overflow-hidden`}
                variants={itemVariants}
              >
                {/* Animated background particles */}
                <div className="absolute inset-0 overflow-hidden">
                  {[...Array(10)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 bg-white/20 rounded-full"
                      animate={{
                        x: [0, 100, 0],
                        y: [0, -50, 0],
                        opacity: [0, 1, 0]
                      }}
                      transition={{
                        duration: 3 + i * 0.5,
                        repeat: Infinity,
                        delay: i * 0.2
                      }}
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`
                      }}
                    />
                  ))}
                </div>
                
                <div className="relative z-10">
                  <DialogHeader>
                    <DialogTitle className="text-3xl font-bold text-white mb-4 flex items-center gap-3">
                      <Sparkles className="h-8 w-8" />
                      {title}
                    </DialogTitle>
                  </DialogHeader>
                  
                  <div className="flex flex-wrap gap-4 items-center">
                    <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                      {category}
                    </Badge>
                    <div className="flex items-center text-white/90">
                      <Calendar className="h-4 w-4 mr-2" />
                      {date}
                    </div>
                    <div className="flex items-center text-white/90">
                      <MapPin className="h-4 w-4 mr-2" />
                      {location}
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={contentVariants} className="space-y-6">
                {/* Project Description */}
                <motion.div variants={itemVariants} className="space-y-4">
                  <h3 className="text-2xl font-bold text-foreground">وصف المشروع</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {description}
                  </p>
                </motion.div>

                {/* Project Stats */}
                <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-muted/50 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-primary">{images.length}</div>
                    <div className="text-sm text-muted-foreground">صور المشروع</div>
                  </div>
                  <div className="bg-muted/50 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-primary">{category}</div>
                    <div className="text-sm text-muted-foreground">نوع المشروع</div>
                  </div>
                  <div className="bg-muted/50 p-4 rounded-lg text-center">
                    <div className="text-2xl font-bold text-primary">{date}</div>
                    <div className="text-sm text-muted-foreground">سنة الإنجاز</div>
                  </div>
                </motion.div>

                {/* Action Buttons */}
                <motion.div variants={itemVariants} className="flex gap-4 pt-4">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1"
                  >
                    <Button 
                      onClick={() => setShowImages(true)}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-lg py-6"
                      size="lg"
                    >
                      <Eye className="ml-3 h-6 w-6" />
                      عرض صور المشروع
                    </Button>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button 
                      variant="outline" 
                      onClick={() => setIsOpen(false)}
                      className="px-8 py-6"
                      size="lg"
                    >
                      <X className="ml-2 h-5 w-5" />
                      إغلاق
                    </Button>
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
          
          {/* 3D Image Carousel */}
          {isOpen && showImages && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="h-[80vh]"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-foreground">صور المشروع - {title}</h3>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    onClick={() => setShowImages(false)}
                    size="sm"
                  >
                    العودة للتفاصيل
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setIsOpen(false)}
                    size="sm"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <Image3DCarousel images={images} title={title} />
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectDetailsModal;
