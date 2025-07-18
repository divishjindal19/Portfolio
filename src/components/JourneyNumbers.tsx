// src/components/JourneyNumbers.tsx
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, FolderOpen, Code, Users, LucideIcon } from 'lucide-react'; // Import LucideIcon type
import useCountingAnimation from '@/hooks/useCountingAnimation'; // Import the new hook

// Define an interface for your stat objects for better type safety
interface Stat {
  icon: LucideIcon; // icon is a LucideIcon component
  value: string;
  label: string;
  description: string;
}

export const JourneyNumbers = () => {
  const stats: Stat[] = [ // Explicitly type the stats array
    {
      icon: Calendar,
      value: '2+',
      label: 'Years of Experience',
      description: 'Building AI solutions',
    },
    {
      icon: FolderOpen,
      value: '6',
      label: 'Projects Completed',
      description: 'End-to-end development',
    },
    {
      icon: Code,
      value: '9',
      label: 'Technologies Mastered',
      description: 'Python, TensorFlow, Azure & more',
    },
    {
      icon: Users,
      value: '500+',
      label: 'Total Contributions',
      description: 'Community impact',
    },
    // You can add more with K or M if needed for future use
    // {
    //   icon: Users,
    //   value: '1.5K',
    //   label: 'Kaggle Medals',
    //   description: 'Competitive programming success',
    // },
    // {
    //   icon: Code,
    //   value: '2.3M',
    //   label: 'Lines of Code',
    //   description: 'Across various repositories',
    // },
  ];

  return (
    <section className="py-20 px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold hero-gradient mb-4">
            My Journey in Numbers
          </h2>
          <p className="text-xl text-muted-foreground">
            Transforming data into intelligent solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            // Use the counting animation hook for each stat value
            const [animatedValue, countRef] = useCountingAnimation(stat.value, 1500); // 1500ms duration

            return (
              <Card
                key={index}
                className="glow-card hover:glow-border transition-all duration-300 group cursor-pointer"
              >
                <CardContent className="p-8 text-center">
                  <div className="mb-6">
                    <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <stat.icon className="w-8 h-8 text-primary" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div
                      className="text-4xl lg:text-5xl font-bold hero-gradient"
                      ref={countRef} // Attach the ref here
                    >
                      {animatedValue} {/* Display the animated value */}
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {stat.label}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {stat.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};