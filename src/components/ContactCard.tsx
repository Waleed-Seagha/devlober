import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Instagram, 
  MessageCircle, 
  Mail, 
  Phone, 
  Linkedin,
  ExternalLink
} from 'lucide-react';

const ContactCard = () => {
  const socialLinks = [
    { icon: Instagram, label: 'Instagram', href: '#', color: 'hover:text-pink-600' },
    { icon: MessageCircle, label: 'WhatsApp', href: '#', color: 'hover:text-green-600' },
    { icon: Mail, label: 'البريد الإلكتروني', href: 'mailto:architect@example.com', color: 'hover:text-red-600' },
    { icon: Phone, label: 'الهاتف', href: 'tel:+1234567890', color: 'hover:text-blue-600' },
    { icon: Linkedin, label: 'LinkedIn', href: '#', color: 'hover:text-blue-700' },
    { icon: ExternalLink, label: 'Behance', href: '#', color: 'hover:text-blue-500' },
    { icon: ExternalLink, label: 'Pinterest', href: '#', color: 'hover:text-red-500' },
  ];

  return (
    <Card className="max-w-2xl mx-auto bg-gradient-to-br from-muted to-background shadow-xl border-0">
      <CardContent className="p-8">
        <div className="text-center">
          <div className="relative inline-block mb-6">
            <div className="w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto flex items-center justify-center text-primary-foreground text-4xl font-bold shadow-lg">
              م.م
            </div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white"></div>
          </div>
          
          <h2 className="text-3xl font-bold text-gray-900 mb-2">المهندس المعماري</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            مهندس معماري متخصص في التصميم المعماري الحديث والمستدام مع خبرة تزيد عن 10 سنوات في تطوير المشاريع السكنية والتجارية
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {socialLinks.map((social, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                className={`flex items-center justify-center space-x-2 space-x-reverse ${social.color} transition-all duration-300 hover:scale-105`}
                asChild
              >
                <a href={social.href} target="_blank" rel="noopener noreferrer">
                  <social.icon className="h-4 w-4" />
                  <span className="text-xs">{social.label}</span>
                </a>
              </Button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ContactCard;