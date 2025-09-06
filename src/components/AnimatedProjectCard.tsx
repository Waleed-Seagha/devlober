import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, ArrowUpRight, Layers, Building2, Play, Image as ImageIcon } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Project3DViewer from './Project3DViewer';
import { Link } from 'react-router-dom';

interface AnimatedProjectCardProps {
  title: string;
  description: string;
  images: string[];
  category: string;
  date: string;
  location: string;
  index: number;
}

const AnimatedProjectCard = ({ title, description, images, category, date, location, index }: AnimatedProjectCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [is3DViewerOpen, setIs3DViewerOpen] = useState(false);

  const open3DViewer = () => {
    setIs3DViewerOpen(true);
  };

  const close3DViewer = () => {
    setIs3DViewerOpen(false);
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 100,
      scale: 0.8
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        delay: index * 0.2
      }
    }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 1.1 },
    visible: { opacity: 1, scale: 1 }
  };

  // Generate gradient background based on category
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

  return (
    <>
      <motion.div
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        whileHover={{ y: -8, scale: 1.01 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        className="group"
      >
        <Card className="overflow-hidden bg-card/95 backdrop-blur-sm border border-border/50 shadow-xl hover:shadow-2xl transition-all duration-500 h-full relative">
          {/* Image Section */}
          <div className="relative h-72 overflow-hidden group">
            <motion.div
              className="relative w-full h-full"
              variants={imageVariants}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              {/* Main Image */}
              <div className="relative w-full h-full overflow-hidden rounded-t-lg">
                <motion.img
                  src={images[0]}
                  alt={title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onLoad={() => setImageLoaded(true)}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    setImageLoaded(false);
                  }}
                />
                
                {/* Fallback gradient background */}
                {!imageLoaded && (
                  <div className={`absolute inset-0 bg-gradient-to-br ${getGradientByCategory(category)} flex items-center justify-center`}>
                    <div className="text-center text-white">
                      <Building2 className="h-12 w-12 mx-auto mb-2 opacity-80" />
                      <p className="text-sm font-medium opacity-90">{category}</p>
                    </div>
                  </div>
                )}

                {/* Image Count Badge */}
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2">
                  <ImageIcon className="h-4 w-4" />
                  {images.length} صورة
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <Badge className={`bg-gradient-to-r ${getGradientByCategory(category)} text-white border-0 px-3 py-1 text-sm font-medium`}>
                    {category}
                  </Badge>
                </div>

                {/* Hover Overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  <div className="absolute bottom-4 left-4 right-4">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <Button
                        onClick={open3DViewer}
                        size="sm"
                        className="bg-white/20 hover:bg-white/30 text-white border border-white/30 backdrop-blur-sm"
                      >
                        <Play className="h-4 w-4 ml-2" />
                        عرض ثلاثي الأبعاد
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>

                {/* Bottom Info */}
                <motion.div
                  className="absolute bottom-4 left-4 right-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  <h3 className="text-white font-bold text-lg mb-1 line-clamp-1">{title}</h3>
                  <div className="flex items-center text-white/80 text-sm">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="line-clamp-1">{location}</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Content Section */}
          <CardHeader className="pb-4">
            <motion.div 
              className="flex items-center justify-between mb-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground font-medium">{date}</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-xs text-muted-foreground">متاح للعرض</span>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <CardTitle className="text-xl font-bold text-foreground mb-2 leading-tight line-clamp-2">
                {title}
              </CardTitle>
            </motion.div>
          </CardHeader>

          <CardContent className="pt-0 pb-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mb-4"
            >
              <CardDescription className="text-muted-foreground text-sm leading-relaxed line-clamp-2 mb-3">
                {description}
              </CardDescription>
              
              <div className="flex items-center text-sm text-muted-foreground mb-4">
                <MapPin className="h-4 w-4 mr-2 text-primary" />
                <span className="font-medium">{location}</span>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <div className="grid grid-cols-2 gap-2">
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.2 }}>
                  <Button 
                    onClick={open3DViewer}
                    className="w-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground hover:from-primary/90 hover:to-primary/70 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group"
                    size="lg"
                  >
                    <span className="flex items-center justify-center gap-2">
                      عرض 3D
                      <Play className="h-4 w-4 group-hover:scale-110 transition-transform duration-200" />
                    </span>
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.2 }}>
                  <Button asChild variant="outline" className="w-full" size="lg">
                    <Link to={`/projects/${encodeURIComponent(title)}`}>تفاصيل</Link>
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>

      {/* 3D Viewer Modal */}
      <Project3DViewer
        isOpen={is3DViewerOpen}
        onClose={close3DViewer}
        title={title}
        images={images}
        category={category}
        date={date}
        location={location}
      />
    </>
  );
};

export default AnimatedProjectCard;