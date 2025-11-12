import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Github, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const FeaturedProjects = () => {
  const projects = [
    {
      title: 'Student Performance Prediction',
      description:
        'This end-to-end Machine Learning project predicts student performance using over 1,000 records containing demographic and academic features. It covers the complete ML pipeline: data ingestion, preprocessing, feature engineering, model training, and evaluation. Models like Random Forest and XGBoost were tested, with the best achieving 87% accuracy. The project is modular and optimized for deployment on AWS EC2 or SageMaker, using Flask and Docker for real-time predictions and scalability.',
      techStack: ['Python', 'Machine Learning', 'AWS', 'Streamlit', 'XG-Boost, Catboost'],
      
      featured: true,
      github: 'https://github.com/divishjindal19/Performance_Prediction_Machine_Learning_Model_AWS'
    },
    {
      title: 'Signature Verification System',
      description:
        'Developed a deep learning-based Signature Verification System to detect and authenticate handwritten signatures. Implemented CNN architecture using TensorFlow/Keras to distinguish between genuine signatures and forgeries. Achieved a prediction accuracy of 87% through effective preprocessing, model tuning, and experimentation.',
      techStack: ['Python', 'CNN', 'TensorFlow/Keras', 'Deep Learning'],
      featured: true,
      github: 'https://github.com/divishjindal19/Signature_Verification_Model',
    },
    {
      title: 'STOCKIFY',
      description:
        "Built an AI-powered financial analyst that delivers real-time stock insights and supports data-driven investment decisions. Leveraged CrewAI for autonomous agent orchestration, Python for backend logic, and YFinance API to fetch live market data. Integrated SambaNova’s Llama-4 Maverick large language model to analyze trends and generate dynamic investment strategies, forecasts, and risk assessments—empowering smarter, faster financial planning.",
      techStack: ['Python', 'YFinance API', 'Llama-4', 'CrewAI'],
      featured: true,
      github: 'https://github.com/divishjindal19/Stock_Price_Prediction',
    },
  ];

  return (
    <section className="py-20 px-6 lg:px-8 bg-gradient-to-b from-transparent to-secondary/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold hero-gradient mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground">
            Showcasing innovative AI and data science solutions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="glow-card hover:glow-border transition-all duration-300 group h-full"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  {project.featured && (
                    <Badge variant="secondary" className="bg-primary/20 text-primary">
                      Featured
                    </Badge>
                  )}
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, techIndex) => (
                    <Badge
                      key={techIndex}
                      variant="outline"
                      className="border-primary/30 text-primary"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="pt-4">
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="glow-border hover:glow-border group/btn"
                    >
                      <Github className="w-4 h-4 mr-2 group-hover/btn:text-primary transition-colors" />
                      Code
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            asChild
            size="lg"
            className="glow-border hover:glow-border bg-gradient-to-r from-primary to-accent group"
          >
            <Link to="/work">
              View All Projects
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
