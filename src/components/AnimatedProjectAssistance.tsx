import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { LifeBuoy, MessageSquare, CalendarCheck, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const features = [
  { icon: LifeBuoy, title: 'دعم فني مباشر', desc: 'إجابة على أسئلتك التقنية أثناء تنفيذ المشاريع.' },
  { icon: MessageSquare, title: 'مراجعات أسبوعية', desc: 'جلسات مراجعة لمخرجاتك مع ملاحظات مفصلة.' },
  { icon: CalendarCheck, title: 'خطة عمل شخصية', desc: 'تخطيط زمني لمهام مشروعك بما يناسب وقتك.' },
  { icon: CheckCircle2, title: 'تحسين الجودة', desc: 'إرشادات لتحسين الإخراج النهائي وتجنب الأخطاء الشائعة.' },
];

const AnimatedProjectAssistance = () => {
  return (
    <div className="space-y-12">
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-bold text-primary-foreground mb-2 flex items-center justify-center gap-3">
          <LifeBuoy className="h-10 w-10" />
          مساعدة الطلاب في المشاريع
        </h2>
        <p className="text-muted-foreground">منظومة دعم متكاملة لمساعدتك على إنجاز مشروعك بأعلى جودة</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map(({ icon: Icon, title, desc }, idx) => (
          <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: idx * 0.05 }} viewport={{ once: true }}>
            <Card className="bg-card border-border hover:border-foreground/20 transition-all duration-300 h-full">
              <CardHeader className="text-primary-foreground flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <CardTitle className="text-lg">{title}</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground text-sm">{desc}</CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div className="text-center" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">ابدأ طلب المساعدة</Button>
      </motion.div>
    </div>
  );
};

export default AnimatedProjectAssistance;


