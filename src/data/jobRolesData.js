export const JOB_ROLES = [
  {
    id: 'role-ds',
    title: 'Data Scientist',
    company: 'Tech Mahindra / TCS / Deloitte',
    minExperience: 'Fresher / Entry-Level',
    avgSalary: '8.5 - 12.0 LPA',
    openVacancies: 18,
    requiredSkills: [
      { 
        name: 'Python', category: 'Core Language', priority: 'High', tfidfWeight: 0.95,
        youtube: { title: 'Python for Beginners (Full Course)', channel: 'FreeCodeCamp', duration: '4.5 Hours', url: 'https://www.youtube.com/watch?v=rfscVS0vtbw' },
        courseLink: 'https://nptel.ac.in/courses/106106182'
      },
      { 
        name: 'SQL', category: 'Database', priority: 'High', tfidfWeight: 0.90,
        youtube: { title: 'SQL Tutorial - Full Database Course', channel: 'FreeCodeCamp', duration: '4.0 Hours', url: 'https://www.youtube.com/watch?v=HXV3zeQKqGY' },
        courseLink: 'https://www.coursera.org/learn/sql-for-data-science'
      },
      { 
        name: 'Machine Learning', category: 'AI/ML Core', priority: 'High', tfidfWeight: 0.92,
        youtube: { title: 'Machine Learning Course for Beginners', channel: 'freeCodeCamp.org', duration: '10 Hours', url: 'https://www.youtube.com/watch?v=i_LwzRVP7bg' },
        courseLink: 'https://www.coursera.org/specializations/machine-learning-introduction'
      },
      { 
        name: 'Pandas', category: 'Data Science', priority: 'High', tfidfWeight: 0.85,
        youtube: { title: 'Pandas Complete Tutorial', channel: 'Keith Galli', duration: '1.5 Hours', url: 'https://www.youtube.com/watch?v=vmEHCJofslg' },
        courseLink: 'https://pandas.pydata.org/docs/'
      },
      { 
        name: 'Scikit-Learn', category: 'AI/ML Core', priority: 'High', tfidfWeight: 0.88,
        youtube: { title: 'Scikit-Learn Machine Learning in Python', channel: 'Data School', duration: '3.0 Hours', url: 'https://www.youtube.com/watch?v=pqNCD_5r0IU' },
        courseLink: 'https://scikit-learn.org/stable/'
      },
      { 
        name: 'Docker', category: 'DevOps / Deployment', priority: 'Medium', tfidfWeight: 0.75,
        youtube: { title: 'Docker Tutorial for Beginners', channel: 'Programming with Mosh', duration: '1.0 Hour', url: 'https://www.youtube.com/watch?v=pTFZFxd4hOI' },
        courseLink: 'https://docs.docker.com/'
      }
    ],
    certifications: ['IBM Data Science Professional Certificate', 'NPTEL Python for Data Science', 'AWS Certified Machine Learning - Specialty'],
    practiceQuestions: [
      { id: 1, q: 'Explain the difference between L1 (Lasso) and L2 (Ridge) Regularization.', topic: 'Machine Learning' },
      { id: 2, q: 'How do you handle imbalanced datasets in classification models?', topic: 'Data Science' },
      { id: 3, q: 'Write a SQL query to find the second highest salary from an Employee table.', topic: 'SQL' }
    ]
  },
  {
    id: 'role-ai-engineer',
    title: 'AI & Deep Learning Engineer',
    company: 'NVIDIA / Microsoft / AI Startups',
    minExperience: 'Fresher / Junior',
    avgSalary: '10.0 - 16.0 LPA',
    openVacancies: 12,
    requiredSkills: [
      { 
        name: 'Python', category: 'Core Language', priority: 'High', tfidfWeight: 0.95,
        youtube: { title: 'Python for Deep Learning', channel: 'FreeCodeCamp', duration: '5.0 Hours', url: 'https://www.youtube.com/watch?v=rfscVS0vtbw' }
      },
      { 
        name: 'PyTorch', category: 'Deep Learning', priority: 'High', tfidfWeight: 0.95,
        youtube: { title: 'PyTorch Deep Learning Course', channel: 'Daniel Bourke', duration: '25 Hours', url: 'https://www.youtube.com/watch?v=V_xro1bcAuA' },
        courseLink: 'https://pytorch.org/tutorials/'
      },
      { 
        name: 'NLP', category: 'AI Advanced', priority: 'High', tfidfWeight: 0.90,
        youtube: { title: 'NLP with Transformers Tutorial', channel: 'HuggingFace', duration: '6.0 Hours', url: 'https://www.youtube.com/watch?v=W01tIYPz9Y0' }
      },
      { 
        name: 'Computer Vision', category: 'AI Advanced', priority: 'Medium', tfidfWeight: 0.85,
        youtube: { title: 'OpenCV Computer Vision Course', channel: 'freeCodeCamp', duration: '3.0 Hours', url: 'https://www.youtube.com/watch?v=oXlwWbU8l2o' }
      },
      { 
        name: 'FastAPI', category: 'Deployment', priority: 'Medium', tfidfWeight: 0.80,
        youtube: { title: 'FastAPI Tutorial User Guide', channel: 'bitfumes', duration: '2.0 Hours', url: 'https://www.youtube.com/watch?v=7t2alSnE2-I' }
      }
    ],
    certifications: ['DeepLearning.AI TensorFlow Developer', 'NVIDIA Deep Learning Institute Certificate'],
    practiceQuestions: [
      { id: 1, q: 'What is the Vanishing Gradient problem in Deep Neural Networks and how to solve it?', topic: 'Deep Learning' },
      { id: 2, q: 'Explain Attention Mechanism and Transformer Architecture.', topic: 'NLP' }
    ]
  },
  {
    id: 'role-data-analyst',
    title: 'Data Analyst',
    company: 'Accenture / EY / Genpact',
    minExperience: 'Fresher / Junior',
    avgSalary: '6.0 - 9.0 LPA',
    openVacancies: 25,
    requiredSkills: [
      { 
        name: 'SQL', category: 'Database', priority: 'High', tfidfWeight: 0.95,
        youtube: { title: 'SQL for Data Analysis', channel: 'Luke Barousse', duration: '3.5 Hours', url: 'https://www.youtube.com/watch?v=HXV3zeQKqGY' }
      },
      { 
        name: 'Python', category: 'Scripting', priority: 'High', tfidfWeight: 0.85,
        youtube: { title: 'Python Data Analysis Tutorial', channel: 'Keith Galli', duration: '2.0 Hours', url: 'https://www.youtube.com/watch?v=vmEHCJofslg' }
      },
      { 
        name: 'Pandas', category: 'Data Analysis', priority: 'High', tfidfWeight: 0.90,
        youtube: { title: 'Pandas Data Analysis', channel: 'Corey Schafer', duration: '2.5 Hours', url: 'https://www.youtube.com/watch?v=vmEHCJofslg' }
      },
      { 
        name: 'NumPy', category: 'Core Math', priority: 'Medium', tfidfWeight: 0.75,
        youtube: { title: 'NumPy Tutorial', channel: 'freeCodeCamp', duration: '1.0 Hour', url: 'https://www.youtube.com/watch?v=QUT1VHiLg54' }
      }
    ],
    certifications: ['Google Data Analytics Professional Certificate', 'Microsoft Certified: Power BI Data Analyst'],
    practiceQuestions: [
      { id: 1, q: 'Difference between WHERE and HAVING clause in SQL.', topic: 'SQL' },
      { id: 2, q: 'How to calculate Cumulative Sum in Pandas dataframe?', topic: 'Pandas' }
    ]
  },
  {
    id: 'role-fullstack',
    title: 'Full Stack Engineer',
    company: 'Wipro / Infosys / SaaS Product Co',
    minExperience: 'Fresher / Junior',
    avgSalary: '7.5 - 11.0 LPA',
    openVacancies: 22,
    requiredSkills: [
      { 
        name: 'JavaScript', category: 'Core Language', priority: 'High', tfidfWeight: 0.95,
        youtube: { title: 'JavaScript Full Course 2026', channel: 'SuperSimpleDev', duration: '12 Hours', url: 'https://www.youtube.com/watch?v=EerdGm-ehJQ' }
      },
      { 
        name: 'React.js', category: 'Frontend', priority: 'High', tfidfWeight: 0.92,
        youtube: { title: 'React JS Course for Beginners', channel: 'Traversy Media', duration: '3.5 Hours', url: 'https://www.youtube.com/watch?v=w7ejDZ8SWv8' }
      },
      { 
        name: 'Node.js', category: 'Backend', priority: 'High', tfidfWeight: 0.88,
        youtube: { title: 'Node.js Express Tutorial', channel: 'freeCodeCamp', duration: '8 Hours', url: 'https://www.youtube.com/watch?v=Oe421EPjeBE' }
      },
      { 
        name: 'Git', category: 'Tools', priority: 'High', tfidfWeight: 0.85,
        youtube: { title: 'Git & GitHub Tutorial for Beginners', channel: 'Amigoscode', duration: '1.5 Hours', url: 'https://www.youtube.com/watch?v=RGOj5yH7evE' }
      }
    ],
    certifications: ['Meta Front-End Developer Certificate', 'Meta Back-End Developer Certificate'],
    practiceQuestions: [
      { id: 1, q: 'Explain Virtual DOM and reconciliation in React.', topic: 'React.js' },
      { id: 2, q: 'What is Event Loop in Node.js?', topic: 'Node.js' }
    ]
  },
  {
    id: 'role-cloud',
    title: 'Cloud & DevOps Engineer',
    company: 'Amazon AWS / Cognizant / Cloud Tech',
    minExperience: 'Fresher / Junior',
    avgSalary: '8.5 - 13.0 LPA',
    openVacancies: 15,
    requiredSkills: [
      { 
        name: 'Docker', category: 'Containers', priority: 'High', tfidfWeight: 0.95,
        youtube: { title: 'Docker Tutorial for Beginners', channel: 'TechWorld with Nana', duration: '3.0 Hours', url: 'https://www.youtube.com/watch?v=3c-iBn73dDE' }
      },
      { 
        name: 'AWS', category: 'Cloud Platform', priority: 'High', tfidfWeight: 0.90,
        youtube: { title: 'AWS Cloud Practitioner Full Course', channel: 'freeCodeCamp', duration: '14 Hours', url: 'https://www.youtube.com/watch?v=SOTamWewxuU' }
      },
      { 
        name: 'Kubernetes', category: 'Orchestration', priority: 'Medium', tfidfWeight: 0.75,
        youtube: { title: 'Kubernetes Tutorial for Beginners', channel: 'TechWorld with Nana', duration: '3.5 Hours', url: 'https://www.youtube.com/watch?v=X48VuDVv0do' }
      },
      { 
        name: 'Linux', category: 'OS', priority: 'High', tfidfWeight: 0.90,
        youtube: { title: 'Linux Command Line Tutorial', channel: 'networkchuck', duration: '2.0 Hours', url: 'https://www.youtube.com/watch?v=gd7BXuUQ91w' }
      }
    ],
    certifications: ['AWS Certified Cloud Practitioner', 'Docker Certified Associate (DCA)'],
    practiceQuestions: [
      { id: 1, q: 'Explain Docker Layer Caching and multi-stage builds.', topic: 'Docker' },
      { id: 2, q: 'What is the role of Kubernetes Pods and Deployment controllers?', topic: 'Kubernetes' }
    ]
  }
];
