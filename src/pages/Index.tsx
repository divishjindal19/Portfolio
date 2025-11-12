import { Layout } from '@/components/Layout';
import { HeroSection } from '@/components/HeroSection';
import { JourneyNumbers } from '@/components/JourneyNumbers';
import { FeaturedProjects } from '@/components/FeaturedProjects';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <Layout>
      <div className="relative">
        <HeroSection />
        <JourneyNumbers />
        <FeaturedProjects />
        <Footer />
      </div>
    </Layout>
  );
};

export default Index;
