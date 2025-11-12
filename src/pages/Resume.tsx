import { useState } from 'react';
import { Layout } from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { AboutMeCard } from '@/components/AboutMeCard';
import {
  Briefcase,
  GraduationCap,
  Code,
  User,
  Award,
  FileText,
  Calendar,
  MapPin,
  Building
} from 'lucide-react';

const Resume = () => {
  const [activeSection, setActiveSection] = useState('education');
  const [enlargedImage, setEnlargedImage] = useState(null);

  const education = [
    {
      degree: 'B.Tech Computer Science (Hons. Data Science)',
      university: 'Manav Rachna International Institute Of Research and Sciences',
      location: 'Faridabad, Haryana',
      dates: '2023 - Present',
      description: 'Pursuing specialized education in Computer Science with honors in Data Science, focusing on cutting-edge technologies and practical applications in AI and machine learning.'
    },
    {
      degree: 'High School ',
      university: 'Delhi Public School',
      location: 'Faridabad, Haryana',
      dates: '2009 - 2022',
      description: 'Completed secondary education with a focus on Physics, Chemistry, and Mathematics.'
    }
  ];

  const experiences = [
    {
<<<<<<< HEAD
  company: 'Manav Rachna International Institute of Research and Studies — CDP Department',
  role: 'Data Analyst Intern',
  location: 'Faridabad, India',
  dates: 'Sep. 2025 – Present',
  subDetail: 'On-site | In-house internship programme by the college',
  responsibilities: [
    'Maintained a centralized, audit-ready database of Ph.D. scholars, standardizing records and identifiers across cohorts.',
    'Ran rigorous data-quality checks on scholar profiles and continuously tracked thesis progress with versioned change logs.',
    'Built progress-tracking dashboards and monthly KPI reports (proposal → pre-submission → viva) with proactive reminders for overdue actions.',
    'Coordinated with supervisors and the CDP office to compile evidence and streamline approvals.'
  ]
},

    {
=======
>>>>>>> 896e1242418d930c276a6a1a930a9853b5bb51fc
      company: 'Future Intern',
      role: 'Data Analyst Intern',
      location: 'Banglore, KR',
      dates: 'Jun. 2025 - July 2025',
      subDetail: 'December 2024 - January 2025 Remote',
      responsibilities: [
        'Designed and implemented interactive PowerBI dashboards for comprehensive Meta Ads campaign performance analysis, providing real-time insights for over 1,000 ad campaigns',
        'Developed functionalities for in-depth audience segmentation based on demographics (e.g., age, gender) and interest categories, enhancing targeting precision and campaign optimization.',
      ]
    },
    {
      company: "Shadow Fox",
      role: "Data Science Intern",
      location: "Faridabad, HR",
      dates: "April. 2025 - May 2025",
      subDetail: "December 2024 - January 2025 Remote",
      responsibilities: [
        "Engineered robust machine learning pipelines designed to accurately predict oil well output, employing cutting-edge regressors including Ridge, Lasso, Random Forest, and Gradient Boosting.",
        "Achieved an exceptional R² score of 98.9%, which directly informed and optimized drilling strategies, culminating in a remarkable 15% boost in overall operational efficiency.",
        "Actively participated in intensive training sessions focused on Python programming and advanced database management, significantly expanding foundational technical expertise."
      ]
    },
    {
      company: "TechSaksham",
      role: "AI Engineer Intern",
      location: "Remote",
      dates: "Feb 2025 – Apr 2025",
      responsibilities: [
        "Pioneered the development of an innovative AI-powered resume screening and parsing platform, revolutionizing HR workflows and recapturing an impressive 40% of valuable HR time.",
        "Leveraged advanced Natural Language Processing (NLP) techniques to dramatically elevate resume matching precision, achieving a remarkable 30% increase in alignment with intricate job descriptions.",
        "Strategically configured the cutting-edge Gemini-1.5-pro model, optimizing its capabilities for sophisticated resume parsing and screening, thereby significantly boosting the overall efficiency of the candidate selection process."
      ]
    },
    {
      company: "IBM",
      role: "Data Analyst Intern",
      location: "Gurugram, Haryana",
      dates: "Jun 2024 - Sep 2024",
      responsibilities: [
        "Actively contributed to and managed diverse data analysis projects, employing robust coding methodologies to ensure high-quality and scalable solutions.",
        "Leveraged advanced machine learning algorithms to critically analyze complex water quality datasets, leading to a significant 20% enhancement in predictive accuracy and more reliable environmental insights."
      ]
    },
  ];

const skillCategories = [
  {
    title: 'Languages',
    skills: [
      { name: 'Python', logo: '/icons/python.svg' },
      { name: 'C', logo: '/icons/c.svg' },
      { name: 'C++', logo: '/icons/cplusplus.svg' },
      { name: 'Numpy', logo: '/icons/numpy.svg' },
      { name: 'Pandas', logo: '/icons/pandas.svg' },
      { name: 'SQL', logo: '/icons/mysql.svg' },
      { name: 'React JS', logo: '/icons/reactjs.svg' },
      { name: 'Scikit-Learn', logo: '/icons/scikitlearn.svg' },
      { name: 'Streamlit', logo: '/icons/streamlit.svg' },
      { name: 'Plotly', logo: '/icons/plotly.svg' },
    ]
  },
  {
    title: 'Frameworks',
    skills: [
      { name: 'TensorFlow', logo: '/icons/tensorflow.svg' },
      { name: 'PyTorch', logo: '/icons/pytorch.svg' },
      { name: 'Flask', logo: '/icons/flask.svg' },
      { name: 'FastAPI', logo: '/icons/fastapi.svg' },
      { name: 'OpenCV', logo: '/icons/opencv.svg' },
      { name: 'Hugging Face', logo: '/icons/huggingface.svg' },
      { name: 'Gemini', logo: '/icons/gemini.svg' },
      { name: 'Figma', logo: '/icons/figma.svg' },
      { name: 'MongoDB', logo: '/icons/mongodb.svg' },
      { name: 'Blender', logo: '/icons/blender.svg' },
      { name: 'SupaBase', logo: '/icons/supabase.svg' },
    ]
  },
  {
    title: 'Developer Tools',
    skills: [
      { name: 'GitHub', logo: '/icons/github.svg' },
      { name: 'Git', logo: '/icons/git.svg' },
      { name: 'Docker', logo: '/icons/docker.svg' },
      { name: 'Azure', logo: '/icons/azure.svg' },
      { name: 'MongoDB', logo: '/icons/mongodb.svg' },
      { name: 'Excel', logo: '/icons/excel.svg' },
      { name: 'LaTeX', logo: '/icons/latex.svg' },
      { name: 'VS Code', logo: '/icons/vscode.svg' },
      { name: 'Anaconda', logo: '/icons/anaconda.svg' },
      { name: 'PyCharm', logo: '/icons/pycharm.svg' }
    ]
  }
];


  const certifications = [
    {
      title: 'Oracle AI Vector Search Certified Professional',
      issuer: 'Oracle',
      date: '2025',
      certificateImage: '/1.jpg' // Corrected path: removed /public
    },
    {
      title: 'Microsoft Certified: Azure AI Fundamentals',
      issuer: 'Microsoft',
      date: '2025',
      certificateImage: '/Screenshot 2025-07-18 192132.png' // Corrected path: removed /public
    },
    {
      title: 'Fine-Tuning Large Language Models',
      issuer: 'DeepLearning.ai',
      date: '2024',
      certificateImage: '/Screenshot 2025-07-18 192207.png' // Corrected path: removed /public
    },
    {
      title: 'Data Analysis with Python',
      issuer: 'IBM',
      date: '2024',
      certificateImage: '/Screenshot 2025-07-18 192057.png' // Corrected path: removed /public
    },
    {
      title: 'Natural Language Processing with Python',
      issuer: 'Infosys SpringBoard',
      date: '2024',
      certificateImage: '/2.jpg' // Corrected path: removed /public
    },
    {
      title: 'Cisco Networking Academy Data Essentials',
      issuer: 'Cisco',
      date: '2024',
      certificateImage: '/3.png' // Corrected path: removed /public
    }
  ];

  const achievements = [
    {
      title: 'First Place - Startup Ideathon',
      description: 'Awarded for an innovative startup concept.',
      date: '2024',
      certificateImage: '/1743767598961.jpeg' // Corrected path: removed /public
    },
    {
      title: 'Third Place - CODE-E-WAR',
      description: 'Achieved third place in a competitive coding challenge.',
      date: '2024',
      certificateImage: '/MRSDC.jpg' // Corrected path: removed /public
    },
    {
      title: 'First Place Tableau Dashboard Competition',
      description: 'Secured first place in a Tableau dashboard design competition.',
      date: '2024',
      certificateImage: '/1234.jpg' // Corrected path: removed /public
    }
  ];

  const openImageModal = (imageUrl) => {
    setEnlargedImage(imageUrl);
  };

  const closeImageModal = () => {
    setEnlargedImage(null);
  };

  return (
    <Layout>
      <div className="min-h-screen py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl lg:text-6xl font-bold hero-gradient mb-4">
              My Resume
            </h1>
            <p className="text-xl text-muted-foreground">
              A comprehensive overview of my professional journey, skills, and educational background
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Left Navigation */}
            <div className="lg:col-span-1">
              <Card className="glow-card sticky top-24">
                <CardContent className="p-4">
                  <nav className="space-y-2">
                    {[
                      { id: 'education', label: 'Education', icon: GraduationCap },
                      { id: 'experience', label: 'Experience', icon: Briefcase },
                      { id: 'skills', label: 'Skills', icon: Code },
                      { id: 'about', label: 'About Me', icon: User },
                      { id: 'certifications', label: 'Certifications', icon: FileText },
                      { id: 'achievements', label: 'Achievements', icon: Award }
                    ].map((item) => (
                      <Button
                        key={item.id}
                        variant={activeSection === item.id ? 'default' : 'ghost'}
                        className="w-full justify-start"
                        onClick={() => setActiveSection(item.id)}
                      >
                        <item.icon className="w-4 h-4 mr-2" />
                        {item.label}
                      </Button>
                    ))}
                  </nav>
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Education Section */}
              {activeSection === 'education' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-3xl font-bold text-foreground mb-8">My Education</h2>
                  </div>

                  {education.map((edu, index) => (
                    <Card key={index} className="glow-card">
                      <CardHeader>
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                            <GraduationCap className="w-8 h-8 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-2xl">{edu.degree}</CardTitle>
                            <p className="text-lg text-primary">{edu.university}</p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center space-x-2 mb-4">
                          <MapPin className="w-4 h-4 text-primary" />
                          <span>{edu.location}</span>
                          {edu.dates && (
                              <div className="flex items-center space-x-2 ml-4">
                                  <Calendar className="w-4 h-4 text-primary" />
                                  <span>{edu.dates}</span>
                              </div>
                          )}
                        </div>
                        <p className="text-muted-foreground">
                          {edu.description}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {/* Experience Section */}
              {activeSection === 'experience' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-3xl font-bold text-foreground mb-2">My Professional Experience</h2>
                    <p className="text-muted-foreground mb-8">
                      My professional life in a nutshell: Staring at a screen, fixing things I didn't break, and pretending to understand vague emails.
                    </p>
                  </div>

                  {experiences.map((exp, index) => (
                    <Card key={index} className="glow-card">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                              <Building className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <CardTitle className="text-xl">{exp.role}</CardTitle>
                              <p className="text-primary font-semibold">{exp.company}</p>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4 text-primary" />
                            <span className="text-sm">{exp.dates}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <MapPin className="w-4 h-4 text-primary" />
                            <span className="text-sm">{exp.location}</span>
                          </div>
                        </div>
                        {exp.subDetail && (
                          <p className="text-sm text-muted-foreground mb-4">{exp.subDetail}</p>
                        )}
                        <ul className="space-y-2">
                          {exp.responsibilities?.map((item, itemIndex) => (
                            <li key={itemIndex} className="flex items-start space-x-3">
                              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                              <span className="text-muted-foreground text-sm">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {/* Skills Section */}
              {activeSection === 'skills' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-3xl font-bold text-foreground mb-8">My Technical Skills</h2>
                  </div>

                  <div className="grid gap-6">
                    {skillCategories.map((category, index) => (
                      <Card key={index} className="glow-card">
                        <CardHeader>
                          <CardTitle className="text-xl flex items-center">
                            <Code className="w-5 h-5 mr-2 text-primary" />
                            {category.title}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="flex flex-wrap gap-3">
                            {category.skills.map((skill, skillIndex) => (
                              <Badge
                                key={skillIndex}
                                variant="outline"
                                className="border-primary/30 text-primary flex items-center p-2 pr-3"
                              >
                                {skill && skill.logo && (
                                  <img
                                    src={skill.logo}
                                    alt={skill.name}
                                    className="w-5 h-5 mr-2"
                                  />
                                )}
                                {skill && skill.name}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* About Me Section */}
              {activeSection === 'about' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-3xl font-bold text-foreground mb-8">About Me</h2>
                  </div>

                  <AboutMeCard />

                  <Card className="glow-card mt-8">
                    <CardContent className="pt-6">
                      <p className="text-muted-foreground leading-relaxed text-lg">
                        I'm Divish Jindal, a passionate individual dedicated to giving life to machines and
                        specializing in Data Science and AI Solutions. I thrive on creating impactful solutions
                        and continuously growing within the tech ecosystem. My journey combines technical expertise
                        with creative problem-solving, always pushing the boundaries of what's possible with
                        artificial intelligence and machine learning.
                      </p>
                      <Separator className="my-6" />
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                          <User className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">Philosophy</h3>
                          <p className="text-muted-foreground">"I give life to machines, because low-key humans are overrated!"</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Certifications Section */}
              {activeSection === 'certifications' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-3xl font-bold text-foreground mb-8">Certifications</h2>
                  </div>

                  <div className="grid gap-4">
                    {certifications.map((cert, index) => (
                      <Card key={index} className="glow-card">
                        <CardContent className="pt-6">
                          <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                              <FileText className="w-5 h-5 text-primary" />
                            </div>
                            <div className="flex-1 flex items-center">
                              {/* If you want to add a link, you can wrap the h3 with an <a> tag here */}
                              <h3 className="font-semibold text-foreground mr-3">{cert.title}</h3>
                              {cert.certificateImage && (
                                <img
                                  src={cert.certificateImage}
                                  alt={`Certificate for ${cert.title}`}
                                  className="w-8 h-8 cursor-pointer rounded-sm hover:scale-105 transition-transform duration-200"
                                  onClick={() => openImageModal(cert.certificateImage)}
                                />
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">{cert.issuer} • {cert.date}</p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* Achievements Section */}
              {activeSection === 'achievements' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-3xl font-bold text-foreground mb-8">Achievements</h2>
                  </div>

                  <div className="grid gap-4">
                    {achievements.map((achievement, index) => (
                      <Card key={index} className="glow-card">
                        <CardContent className="pt-6">
                          <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                              <Award className="w-5 h-5 text-primary" />
                            </div>
                            <div className="flex-1 flex items-center">
                              <h3 className="font-semibold text-foreground mr-3">{achievement.title}</h3>
                              {achievement.certificateImage && (
                                <img
                                  src={achievement.certificateImage}
                                  alt={`Certificate for ${achievement.title}`}
                                  className="w-8 h-8 cursor-pointer rounded-sm hover:scale-105 transition-transform duration-200"
                                  onClick={() => openImageModal(achievement.certificateImage)}
                                />
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">{achievement.description} • {achievement.date}</p>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Enlarged Image Modal */}
      {enlargedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50"
          onClick={closeImageModal}
        >
          <div className="relative max-w-4xl max-h-[90vh] overflow-auto rounded-lg shadow-2xl" onClick={e => e.stopPropagation()}>
            <img
              src={enlargedImage}
              alt="Enlarged Certificate"
              className="w-full h-auto object-contain rounded-lg"
            />
            {/* Close button inside the modal */}
            <Button
              variant="secondary"
              size="icon"
              className="absolute top-2 right-2 rounded-full"
              onClick={closeImageModal}
            >
              &times;
            </Button>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Resume;
