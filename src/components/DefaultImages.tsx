import { motion } from 'framer-motion';
import { Building, Building2, Home, Landmark, PenTool, Ruler, Compass, Lightbulb, Award, Users, Clock, Shield } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const DefaultImages = () => {
  const { t, language } = useLanguage();
  const services = [
    { icon: Building, title: t('architectural_design'), description: t('architectural_design_desc') },
    { icon: Home, title: t('interior_design'), description: t('interior_design_desc') },
    { icon: Landmark, title: t('urban_planning'), description: t('urban_planning_desc') },
    { icon: PenTool, title: t('landscape_design'), description: t('landscape_design_desc') },
    { icon: Ruler, title: t('project_management'), description: t('project_management_desc') },
    { icon: Compass, title: t('engineering_consultancy'), description: t('engineering_consultancy_desc') },
  ];

  const stats = [
    { icon: Building2, value: '+200', label: t('completed_projects') },
    { icon: Award, value: '+15', label: t('architectural_awards') },
    { icon: Users, value: '+50', label: t('happy_clients') },
    { icon: Clock, value: '+10', label: t('years_experience') },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">{t('services_title')}</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto" style={{direction: language === 'ar' ? 'rtl' : 'ltr'}}>{t('services_subtitle')}</p>

        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          style={{direction: language === 'ar' ? 'rtl' : 'ltr'}}
        >
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              className="bg-white border border-gray-200 rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              variants={itemVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <div className="bg-black text-white p-4 rounded-lg inline-block mb-6">
                <service.icon size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-black">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="mt-24 bg-black text-white rounded-2xl p-12 shadow-2xl"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-12" style={{direction: language === 'ar' ? 'rtl' : 'ltr'}}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('stats_title')}</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">{t('stats_subtitle')}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8" style={{direction: language === 'ar' ? 'rtl' : 'ltr'}}>
            {stats.map((stat, index) => (
              <motion.div 
                key={index} 
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
              >
                <div className="bg-white text-black p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <stat.icon size={28} />
                </div>
                <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-gray-300">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DefaultImages;