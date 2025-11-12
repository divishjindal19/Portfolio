import { Layout } from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github, Calendar, TrendingUp } from 'lucide-react';

const Work = () => {
  const projects = [
    {
      title: 'Student Performance Prediction',
      description:
        'This end-to-end Machine Learning project predicts student performance using over 1,000 records containing demographic and academic features. It covers the complete ML pipeline: data ingestion, preprocessing, feature engineering, model training, and evaluation. Models like Random Forest and XGBoost were tested, with the best achieving 87% accuracy. The project is modular and optimized for deployment on AWS EC2 or SageMaker, using Flask and Docker for real-time predictions and scalability.',
      techStack: ['Python', 'Machine Learning', 'AWS', 'Streamlit', 'XG-Boost, Catboost'],
      category: 'AI/ML',
      status: 'Completed',
      year: '2025',
      featured: true,
      github: 'https://github.com/divishjindal19/Performance_Prediction_Machine_Learning_Model_AWS'
    },
    {
      title: 'Signature Verification System',
      description:
        'Developed a robust Deep Learning-based Signature Verification System to accurately detect and authenticate handwritten signatures, addressing the growing need for secure document verification in banking and legal sectors. The system leverages a Convolutional Neural Network (CNN) architecture built with TensorFlow/Keras, trained to classify between genuine and forged signatures using grayscale signature image data. Extensive image preprocessing techniques such as resizing, normalization, and noise reduction were applied to enhance feature extraction.',
      techStack: ['Python', 'CNN', 'TensorFlow/Keras', 'Deep Learning', 'Computer Vision'],
      category: 'Deep Learning',
      status: 'Completed',
      year: '2024',
      featured: true,
      github: 'https://github.com/divishjindal19/Signature_Verification_Model'
    },
    {
      title: 'STOCKIFY',
      description:
        "Built an AI-powered financial analyst that delivers real-time stock insights and supports data-driven investment decisions. Leveraged CrewAI for autonomous agent orchestration, Python for backend logic, and YFinance API to fetch live market data. Integrated SambaNova’s Llama-4 Maverick large language model to analyze trends and generate dynamic investment strategies, forecasts, and risk assessments—empowering smarter, faster financial planning.",
      techStack: ['Python', 'YFinance API', 'Llama-4', 'CrewAI', 'Financial Analysis'],
      category: 'FinTech',
      status: 'Completed',
      year: '2024',
      featured: true,
      github: 'https://github.com/divishjindal19/FINANCE_AI_AGENT'
    },
    {
      title: 'Pizza Sales Analysis DashBoard',
      description:
        "This project presents a comprehensive, data-driven analysis of 12 months of pizza sales data from 2015, covering over 48,000 transactions across various pizza types, sizes, and customer segments. Using SQL for data cleaning, aggregation, and trend analysis, the study identified the top 10 best-selling pizzas, peak sales periods by month, day, and hour, and customer purchasing patterns such as average order size and revenue per transaction. Insights were visualized through an interactive Power BI/Tableau dashboard,",
      techStack: ['MS-SQL','PowerBI','DAX'],
      category: 'Data Analysis',
      status: 'Completed',
      year: '2024',
      featured: true,
      github: 'https://github.com/divishjindal19/Pizza-Sales-Analysis'
    },
    {
      title: 'Stock Movement Prediction Model',
      description:
        "Developed a Stock Price Prediction web application powered by a Deep Learning model using LSTM (Long Short-Term Memory) networks. The system leverages historical stock data from 2000 to 2024 via Yahoo Finance API, performs feature scaling using MinMaxScaler, and predicts future stock prices with high temporal accuracy. The model was trained on the closing price trends and integrated into a Flask web interface with real-time prediction and visualization capabilities using Matplotlib. It includes dynamic charts such as EMA (20, 50, 100, 200) overlays and original vs predicted trends, with support for CSV downloads and model explainability—providing investors with actionable, data-driven insights.",
      techStack: ['Python', 'Yfinance','Streamlit'],
      category: 'FinTech',
      status: 'Completed',
      year: '2024',
      featured: true,
      github: 'https://github.com/divishjindal19/Stock_Price_Prediction'
    },
    {
      title: 'Airbnb NYC Analysis',
      description:
        'A data-driven analysis was conducted on over 48,000 Airbnb listings in New York City, covering all five boroughs to uncover trends in pricing, location demand, and booking behaviors. The project involved thorough data cleaning, feature engineering, and outlier handling, followed by detailed visual exploration using Seaborn, Plotly, and Matplotlib. Key insights revealed how factors like neighborhood, room type, availability, and number of reviews influence listing prices and occupancy rates. The findings provide valuable recommendations for hosts to optimize pricing strategies and for platforms to enhance market segmentation and user experience.',
      techStack: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'Data Visualization'],
      category: 'Data Analysis',
      status: 'Completed',
      year: '2023',
      featured: false,
      github: 'https://github.com/divishjindal19/Airbnb_Analysis'
    },
  ];

  const getCategoryColor = (category: string) => {
    const colors = {
      'AI/ML': 'bg-green-500/20 text-green-400 border-green-500/30',
      'Deep Learning': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      'FinTech': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      'Data Analysis': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    };
    return colors[category as keyof typeof colors] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  };

  return (
    <Layout>
      <div className="min-h-screen py-20 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl lg:text-6xl font-bold hero-gradient mb-6">My Work</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A collection of projects showcasing my expertise in AI, machine learning, 
              and data science. Each project represents a unique challenge and innovative solution.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="glow-card hover:glow-border transition-all duration-300 group h-full">
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <Badge className={`${getCategoryColor(project.category)} border`}>
                        {project.category}
                      </Badge>
                      {project.featured && (
                        <Badge variant="secondary" className="bg-primary/20 text-primary">
                          Featured
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>{project.year}</span>
                    </div>
                  </div>

                  <CardTitle className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="outline"
                        className="border-primary/30 text-primary text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-4 h-4 text-green-400" />
                      <span className="text-sm text-green-400 font-medium">{project.status}</span>
                    </div>

                    <div className="flex gap-3 min-w-[120px] justify-end">
                      {project.github ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="glow-border hover:glow-border group/btn"
                          asChild
                        >
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github className="w-4 h-4 mr-2 group-hover/btn:text-primary transition-colors" />
                            Code
                          </a>
                        </Button>
                      ) : (
                        <div className="w-[80px]" />
                      )}

                      {/* Placeholder or optional demo button */}
                      {/* {project.demo ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="glow-border hover:glow-border group/btn"
                          asChild
                        >
                          <a href={project.demo} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="w-4 h-4 mr-2 group-hover/btn:text-primary transition-colors" />
                            Demo
                          </a>
                        </Button>
                      ) : (
                        <div className="w-[80px]" />
                      )} */}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <Card className="glow-card max-w-2xl mx-auto">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold hero-gradient mb-4">
                  Interested in Collaboration?
                </h3>
                <p className="text-muted-foreground mb-6">
                  I'm always open to discussing new projects and opportunities. 
                  Let's build something amazing together!
                </p>
                <Button
                  size="lg"
                  className="glow-border hover:glow-border bg-gradient-to-r from-primary to-accent"
                >
                  Get In Touch
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Work;

