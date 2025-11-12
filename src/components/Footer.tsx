import { Button } from '@/components/ui/button';
import {
  Github,
  Linkedin,
  Twitter,
  Mail,
  Code,
  ArrowUp,
  Heart,
  Lightbulb,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-16 px-6 lg:px-8 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          {/* Left Section - About */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold hero-gradient mb-4">Divish Jindal</h3>
              <p className="text-muted-foreground leading-relaxed">
                Passionate software developer specializing in AI solutions and modern web development.
                Let's build the future together!
              </p>
            </div>
          </div>

          {/* Middle Section - Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold text-foreground">Quick Links</h4>
            <nav className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'About', path: '/resume' },
                { name: 'Work', path: '/work' },
                { name: 'Contact', path: '/contact' },
              ].map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="block text-muted-foreground hover:text-primary transition-colors hover:glow-text"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right Section - Legal & Connect */}
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-3">Legal</h4>
              <div className="space-y-2">
                <Link to="/privacy" className="block text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
                <Link to="/terms" className="block text-muted-foreground hover:text-primary transition-colors">
                  Terms of Service
                </Link>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-foreground mb-3">Connect</h4>
              <div className="flex space-x-3 mb-4">
                <a href="https://github.com/divishjindal19" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="sm" className="glow-border hover:glow-border group">
                    <Github className="w-4 h-4 group-hover:text-primary transition-colors" />
                  </Button>
                </a>
                <a href="https://www.linkedin.com/in/divishjindal/" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="sm" className="glow-border hover:glow-border group">
                    <Linkedin className="w-4 h-4 group-hover:text-primary transition-colors" />
                  </Button>
                </a>
                <a href="mailto:divishjindal1005@gmail.com" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="sm" className="glow-border hover:glow-border group">
                    <Mail className="w-4 h-4 group-hover:text-primary transition-colors" />
                  </Button>
                </a>
                <a href="https://x.com/Divish_Jindal" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="sm" className="glow-border hover:glow-border group">
                    <Twitter className="w-4 h-4 group-hover:text-primary transition-colors" />
                  </Button>
                </a>
                <a href="https://leetcode.com/jindal_divish007" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="sm" className="glow-border hover:glow-border group">
                    <Code className="w-4 h-4 group-hover:text-primary transition-colors" />
                  </Button>
                </a>
              </div>
              <p className="text-sm text-muted-foreground">
                Always open to interesting conversations and collaboration opportunities.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-muted-foreground flex items-center justify-center md:justify-start space-x-1">
                <span>© 2025 Divish Jindal. Made with</span>
                <Heart className="w-4 h-4 text-red-500 fill-current animate-pulse" />
                <span>and lots of</span>
                <Lightbulb className="w-4 h-4 text-yellow-500" />
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                By using this site, you agree to our{' '}
                <Link to="/terms" className="text-primary hover:underline">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link to="/privacy" className="text-primary hover:underline">
                  Privacy Policy
                </Link>
              </p>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={scrollToTop}
              className="glow-border hover:glow-border group"
            >
              <ArrowUp className="w-4 h-4 group-hover:text-primary transition-colors" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

