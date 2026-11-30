export const personalInfo = {
  name: 'Krish Kataria',
  title: 'Computer Engineering Student',
  tagline:
    'Computer Engineering student at Thapar Institute of Engineering and Technology',
  email: 'kkrishkataria@gmail.com',
  phone: '+91 8847355881',
  github: 'https://github.com/kkrishkataria',
  linkedin: 'https://linkedin.com/in/kkrishkataria',
  leetcode: 'https://leetcode.com/u/kkrishkataria/',
  resumeLink: '/Resume.pdf',
}

export const education = [
  {
    school: 'Thapar Institute of Engineering and Technology',
    degree: 'B.E. Computer Engineering',
    score: 'CGPA: 9.46/10',
    duration: 'Aug 2024 – Present',
    location: 'Patiala, Punjab',
  },
  {
    school: 'Holy Heart Day Boarding Public School',
    degree: 'Class XII',
    score: '92.8%',
    duration: '2024',
    location: 'Fazilka, Punjab',
  },
  {
    school: 'Holy Heart Day Boarding Public School',
    degree: 'Class X',
    score: '92.8%',
    duration: '2022',
    location: 'Fazilka, Punjab',
  },
]

export const skills = {
  languages: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'SQL', 'R'],
  frontend: ['React.js', 'HTML', 'CSS', 'Tailwind CSS'],
  backendDatabase: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose'],
  machineLearningNlp: [
    'Scikit-learn',
    'Pandas',
    'NumPy',
    'TensorFlow',
    'Matplotlib',
    'Seaborn',
    'NLTK',
  ],
  coreCS: [
    'Data Structures & Algorithms',
    'OOP',
    'DBMS',
    'Operating Systems',
    'Computer Networks',
  ],
  developerTools: [
    'Git',
    'GitHub',
    'VS Code',
    'AWS',
    'Postman',
    'Docker',
    'Jupyter Notebook',
    'Google Colab',
  ],
  concepts: ['REST APIs', 'CRUD', 'Data Preprocessing', 'EDA', 'State Management'],
}

export const projects = [
  {
    title: 'Verity Health – Healthcare Fraud Detection & Explainable AI',
    date: 'Oct. 2026',
    tech: [
      'Python',
      'XGBoost',
      'Scikit-learn',
      'TreeSHAP',
      'FastAPI',
      'React.js',
    ],
    description:
      'Developed an end-to-end AI-powered healthcare fraud detection system using an optimized XGBoost classifier, analyzing Medicare billing patterns across 5,410 healthcare providers. Performed feature engineering on 32 model features (17 direct inputs, 12 derived features, 3 missing-value indicators) incorporating financial ratios and utilization metrics. Integrated TreeSHAP Explainable AI (XAI) to quantify individual feature contributions with interactive SHAP waterfall charts. Built a FastAPI backend with 8 REST API endpoints and a React.js dashboard with a precision-recall optimized 22.8% review threshold.',
    github: 'https://github.com/kkrishkataria/Healthcare-Fraud-Detection',
    demo: 'https://healthcare-fraud-detection-beryl.vercel.app',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=400&fit=crop',
  },
  {
    title: 'CarRental – Full-Stack Vehicle Booking Platform',
    date: 'Nov. 2026',
    tech: [
      'MongoDB',
      'Express.js',
      'React.js',
      'Node.js',
      'JWT',
      'Tailwind CSS',
      'ImageKit',
    ],
    description:
      'Engineered a full-stack MERN car rental platform supporting 2 user roles (customers and owners) with vehicle discovery, rental booking, and fleet management workflows. Implemented 9-criteria vehicle search and filtering across brand, model, location, availability dates, and specifications with multi-criteria sorting. Developed 15 RESTful API endpoints across 3 backend modules with JWT authentication, bcrypt password hashing, and 3 Mongoose schemas. Implemented 3-state booking lifecycle, date-range availability validation, dynamic pricing, and owner dashboards with ImageKit CDN WebP compression.',
    github: 'https://github.com/kkrishkataria',
    demo: 'https://healthcare-fraud-detection-beryl.vercel.app',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&h=400&fit=crop',
  },
  {
    title: 'Malaria Cell Classification',
    date: 'June 2026',
    tech: ['Python', 'TensorFlow', 'Scikit-learn', 'NumPy', 'Pandas'],
    description:
      'Five-member team project using a CNN to classify infected blood cells. Prepared 27,558 microscopic images with resizing and augmentation, and evaluated the model at 96% accuracy, 95.98% recall, 94.61% precision, and 0.99 ROC-AUC.',
    github: 'https://github.com/kkrishkataria/Malaria-Cell-prediction',
    image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=800&h=400&fit=crop',
  },
  {
    title: 'FinanceScan',
    date: '2026',
    tech: ['Next.js', 'Clerk', 'Supabase', 'Gemini API'],
    description:
      'Financial application built with Next.js, Clerk, and Supabase, with a Gemini API fallback integrated into the project.',
    github: 'https://github.com/kkrishkataria/financeScan',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&h=400&fit=crop',
  },
]

export const achievements = [
  'Selected as a Bharti Airtel Scholar 2024, recognized among the Top 250 students nationwide from 1,00,000+ applicants, receiving a 100% merit scholarship and a laptop.',
  'Awarded the College Merit Scholarship for maintaining a CGPA of 9.46/10, ranking among the top-performing students in the 1st and 2nd year of B.E. Computer Engineering.',
  'Solved 500+ Data Structures & Algorithms problems on LeetCode, covering 20+ algorithmic topics including Graphs, Dynamic Programming, Trees, Binary Search, Greedy, and Sliding Window.',
]

export const positions = [
  {
    role: 'Volunteer Educator',
    org: 'Pratigya Abhiyan, TIET (NGO, estd. 2005)',
    duration: 'September 2024 – Present',
    location: 'Patiala, Punjab',
    description:
      'Conducted interactive learning sessions for underprivileged children, focusing on Science and Math. Mentored 30+ students in Science and Math, helping them improve test performance.',
  },
]
