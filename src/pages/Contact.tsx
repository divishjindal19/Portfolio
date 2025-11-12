import { Layout } from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Linkedin,
  Github,
  Trophy, // Imported for LeetCode
  ExternalLink, // Imported for generic external link or mail
  MessageCircle
} from 'lucide-react';

const Contact = () => {
  const contactInfo = {
    email: 'divishjindal1005@gmail.com',
    phone: '+91-9205417995',
    location: 'Faridabad, India',
    availability: 'Available for opportunities'
  };

  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'https://linkedin.com/in/divishjindal', // Your LinkedIn URL
      color: 'text-blue-500 hover:text-blue-400'
    },
    {
      name: 'GitHub',
      icon: Github,
      url: 'https://github.com/divishjindal19', // Your GitHub URL
      color: 'text-gray-400 hover:text-gray-300'
    },
    {
      name: 'LeetCode',
      icon: Trophy, // Using Trophy for LeetCode
      url: 'https://leetcode.com/jindal_divish007', // Your LeetCode URL
      color: 'text-yellow-500 hover:text-yellow-400'
    },
    {
      name: 'Mail',
      icon: ExternalLink, // Using ExternalLink for Mail
      url: 'mailto:divishjindal1005@gmail.com', // Your email address for the mail button
      color: 'text-primary hover:text-primary/80'
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen py-20 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl lg:text-6xl font-bold hero-gradient mb-6">
              Contact Me
            </h1>
            <p className="text-xl text-muted-foreground">
              Let's collaborate and build something amazing together!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <Card className="glow-card">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-foreground flex items-center space-x-3">
                    <MessageCircle className="w-8 h-8 text-primary" />
                    <span>Get In Touch</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">
                    I'm always excited to discuss new opportunities, collaborate on interesting projects,
                    or simply chat about the latest developments in AI and data science.
                    Don't hesitate to reach out!
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <Mail className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Email</p>
                        <p className="text-foreground font-medium">{contactInfo.email}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <Phone className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Phone</p>
                        <p className="text-foreground font-medium">{contactInfo.phone}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Location</p>
                        <p className="text-foreground font-medium">{contactInfo.location}</p>
                      </div>
                    </div>
                  </div>

                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                    {contactInfo.availability}
                  </Badge>
                </CardContent>
              </Card>

              {/* Social Links - MODIFIED */}
              <Card className="glow-card">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-foreground">
                    Connect With Me
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {socialLinks.map((link, index) => (
                      <a key={index} href={link.url} target="_blank" rel="noopener noreferrer"> {/* Added <a> tag */}
                        <Button
                          variant="ghost"
                          className="glow-border hover:glow-border h-16 flex flex-col items-center space-y-2 w-full" /* Added w-full */
                        >
                          <link.icon className={`w-6 h-6 ${link.color} transition-colors`} />
                          <span className="text-sm text-muted-foreground">{link.name}</span>
                        </Button>
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <Card className="glow-card">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-foreground">
                  Send a Message
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Name</label>
                    <Input
                      placeholder="Your name"
                      className="glow-border focus:glow-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Email</label>
                    <Input
                      type="email"
                      placeholder="your.email@example.com"
                      className="glow-border focus:glow-border"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Subject</label>
                  <Input
                    placeholder="What's this about?"
                    className="glow-border focus:glow-border"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Message</label>
                  <Textarea
                    placeholder="Tell me about your project or just say hello!"
                    rows={6}
                    className="glow-border focus:glow-border resize-none"
                  />
                </div>

                <Button
                  size="lg"
                  className="w-full glow-border hover:glow-border bg-gradient-to-r from-primary to-accent group"
                >
                  <Send className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" />
                  Send Message
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <Card className="glow-card max-w-4xl mx-auto">
              <CardContent className="p-8">
                <h3 className="text-3xl font-bold hero-gradient mb-4">
                  Ready to Innovate Together?
                </h3>
                <p className="text-xl text-muted-foreground mb-8">
                  Whether you have a groundbreaking idea, need technical expertise, or just want to
                  discuss the future of AI, I'm here to listen and contribute. Let's create something
                  extraordinary that makes a difference!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    className="glow-border hover:glow-border bg-gradient-to-r from-primary to-accent"
                    onClick={() => window.open(`mailto:${contactInfo.email}`)} // Link to email
                  >
                    <Mail className="w-5 h-5 mr-2" />
                    Email Me
                  </Button>
                  <Button
                    variant="ghost"
                    size="lg"
                    className="glow-border hover:glow-border"
                    onClick={() => window.open(`tel:${contactInfo.phone}`)} // Link to phone
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Schedule a Call
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;