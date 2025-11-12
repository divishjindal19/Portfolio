import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
// Import only the Lucide icons you'll still use (Download, Github, Linkedin)
// We'll use <img> tags for icons from the public folder.
import { Download, Github, Linkedin } from 'lucide-react';
import { ThreeBackground } from './ThreeBackground';

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 lg:px-8">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <ThreeBackground />
      </div>

      <div className="relative z-10 max-w-7xl w-full mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* LEFT: Content */}
        <div className="text-left w-full max-w-3xl">
          <div className="mb-8">
            <Badge className="bg-transparent border border-primary/30 text-primary px-6 py-2 text-sm font-mono glow-border">
              <span className="mr-2">{'<>'}</span>
              Software Developer
            </Badge>
          </div>

          <div className="space-y-4 mb-12">
            <h1 className="text-5xl lg:text-7xl font-bold">
              <span className="text-foreground">Hello, I'm</span>
              <br />
              <span className="hero-gradient">Divish Jindal</span>
            </h1>

            <div className="text-xl lg:text-2xl text-muted-foreground max-w-2xl">
              <p>I give life to machines, because low-key</p>
              <p><span className="text-primary glow-text">humans are overrated!</span></p>
              <p className="mt-4">Specialized in AI solutions and modern web development.</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <a
<<<<<<< HEAD
              href="https://drive.google.com/file/d/1K6M1AM1HbkQYFpmobZTMbhdqYwv7pxl1/view?usp=sharing"
=======
              href="https://drive.google.com/file/d/1mUTRT59P_Uq-Un3BjreG1Zh4J74fpiIX/view?usp=sharing"
>>>>>>> 896e1242418d930c276a6a1a930a9853b5bb51fc
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                className="glow-border hover:glow-border bg-transparent border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8 py-3 group transition-all duration-300"
              >
                <Download className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                Download CV
              </Button>
            </a>

            <div className="flex space-x-4">

              {/* GitHub (still using Lucide) */}
              <a href="https://github.com/divishjindal19" target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" size="icon" className="w-12 h-12 rounded-full border border-primary/20 glow-border hover:border-primary/40 group">
                  <Github className="w-5 h-5 group-hover:text-primary transition-colors" />
                </Button>
              </a>
              {/* LinkedIn (still using Lucide) */}
              <a href="https://linkedin.com/in/divishjindal" target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" size="icon" className="w-12 h-12 rounded-full border border-primary/20 glow-border hover:border-primary/40 group">
                  <Linkedin className="w-5 h-5 group-hover:text-primary transition-colors" />
                </Button>
              </a>
              {/* LeetCode (using img from public folder) */}
              <a href="https://leetcode.com/u/jindal_divish007/" target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" size="icon" className="w-12 h-12 rounded-full border border-primary/20 glow-border hover:border-primary/40 group">
                  <img src="/icons/leetcode.svg" alt="LeetCode" className="w-5 h-5 group-hover:text-primary transition-colors" />
                  {/* Note: The 'text-primary' class won't directly affect SVG fill, you might need a custom class or inline style if the SVG doesn't inherit currentColor */}
                </Button>
              </a>
              {/* Kaggle (using img from public folder) */}
              <a href="https://www.kaggle.com/divishjindal09" target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" size="icon" className="w-12 h-12 rounded-full border border-primary/20 glow-border hover:border-primary/40 group">
                  <img src="/icons/kaggle.svg" alt="Kaggle" className="w-5 h-5 group-hover:text-primary transition-colors" />
                </Button>
              </a>
              {/* Mail (using img from public folder, or you can switch back to Lucide Mail if preferred) */}
              <a href="mailto:divishjindal1005@gmail.com" target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" size="icon" className="w-12 h-12 rounded-full border border-primary/20 glow-border hover:border-primary/40 group">
                  <img src="/icons/mail.svg" alt="Mail" className="w-5 h-5 group-hover:text-primary transition-colors" />
                  {/* Or use <Mail className="w-5 h-5 group-hover:text-primary transition-colors" /> if you import Mail from lucide-react */}
                </Button>
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT: Profile Image */}
        <div className="w-full flex justify-center items-center">
          <img
            src="/profile.jpg"
            alt="Divish Jindal"
            className="rounded-full object-cover w-[268px] h-[268px] xl:w-[428px] xl:h-[428px] border-2 border-primary/30 glow-border shadow-lg"
          />
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};
