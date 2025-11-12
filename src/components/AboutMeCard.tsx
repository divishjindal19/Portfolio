
import { Card, CardContent } from '@/components/ui/card';
import { 
  User, 
  Phone, 
  Clock, 
  MapPin, 
  Mail, 
  Globe, 
  Languages 
} from 'lucide-react';

export const AboutMeCard = () => {
  const personalInfo = [
    {
      icon: User,
      label: 'Name',
      value: 'Divish Jindal'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 9205417995'
    },
    {
      icon: Clock,
      label: 'Experience',
      value: '2 yrs'
    },
    {
      icon: MapPin,
      label: 'Nationality',
      value: 'Indian'
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'divishjindal1005@gmail.com'
    },
    {
      icon: Globe,
      label: 'Freelance',
      value: 'Available'
    },
    {
      icon: Languages,
      label: 'Languages',
      value: 'English, Hindi'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Quote Section */}
      <Card className="glow-card">
        <CardContent className="pt-8 pb-8 text-center">
          <div className="mb-6">
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center mb-4">
              <div className="w-8 h-8 bg-primary rounded-sm"></div>
            </div>
          </div>
          <blockquote className="text-lg italic text-muted-foreground leading-relaxed">
            "Fun fact, I spend 90% of my time coding and the other 10% wondering why it's not working."
          </blockquote>
        </CardContent>
      </Card>

      {/* Personal Information Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {personalInfo.map((item, index) => (
          <Card key={index} className="glow-card">
            <CardContent className="pt-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                  <p className="font-medium text-foreground">{item.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
