import {
  Project,
  AcademicProject,
  SkillCategory,
  LeadershipItem,
  EducationItem,
  CertificationItem,
  AchievementItem
} from '../types';

// ============================================================================
// SATYA EESA PORTFOLIO DATA CONFIGURATION
// Updated to match the latest Satya Eesa Resume (Dec 2026).
// ============================================================================

export const personalInfo = {
  name: 'Satya Eesa',
  title: 'B.Tech ECE Undergraduate',
  institution: 'Indian Institute of Information Technology, Sri City (IIIT Sri City)',
  location: 'Sri City, Andhra Pradesh, India',
  cgpa: '9.05 / 10 (up to Sem II)',
  targetRole: 'VLSI & RTL Design | Embedded Robotics | Deep Learning',
  tagline: 'Digital VLSI Design, Embedded Robotics & Applied Deep Learning',
  bio: 'Electronics & Communication Engineering undergraduate at IIIT Sri City (CGPA: 9.05/10). Working on digital VLSI & RTL design in Verilog HDL, building closed-loop embedded robotics with ESP32-S3, Raspberry Pi, and PID control, and training neural network models for vision and tabular tasks.',

  // Contact & Social Links
  phone: '+91 91009 27050',
  phoneHref: 'tel:+919100927050',
  email: 'satyaeesa@gmail.com',
  github: 'https://github.com/satya-eesa',
  linkedin: 'https://www.linkedin.com/in/satya-eesa',
  leetcode: 'https://leetcode.com/u/satya_eesa/',

  // File Paths (Files are located in the /public folder)
  resumeUrl: '/resume/Satya_Eesa_Resume.pdf?v=2026-12-20',
  profileImage: '/images/Satya_sq_pic.png',

  availableForInternship: true,
  interests: [
    'Digital VLSI & RTL Design',
    'Verilog HDL & FPGA / SoC Fundamentals',
    'Embedded Systems & PID Control',
    'Autonomous Robotics & OpenCV',
    'Deep Learning (CNN & Transfer Learning)',
    'Data Structures & Algorithms'
  ]
};

// ============================================================================
// ACADEMIC PROJECT
// ============================================================================
export const academicProjectData: AcademicProject = {
  title: 'VLSI Design',
  domain: 'Digital Design, VLSI',
  status: 'Ongoing',
  mentor: 'Dr. V. Ramesh Kumar',
  institution: 'IIIT Sri City',
  highlights: [
    'Working on an undergraduate VLSI Design project under Dr. V. Ramesh Kumar at IIIT Sri City.',
    'Exploring digital hardware architecture, RTL design concepts, and VLSI implementation methodologies.'
  ]
};

// ============================================================================
// PROJECTS LIST (LATEST FROM RESUME)
// ============================================================================
export const projectsData: Project[] = [
  {
    id: 'alu-8bit',
    title: 'Advanced 8-bit ALU',
    subtitle: 'Modular RTL Arithmetic Logic Unit in Verilog HDL',
    description:
      'Designed a modular 8-bit Arithmetic Logic Unit (ALU) in Verilog HDL supporting 9 operations via a 4-bit opcode along with 4 hardware status flags. Verified RTL functionality end-to-end with a dedicated Verilog testbench across Icarus Verilog, GTKWave, and Xilinx Vivado.',
    category: 'VLSI / RTL',
    status: 'Verified RTL Design',
    highlights: [
      '9 operations via 4-bit opcode: ADD, SUB, AND, OR, XOR, shifts, multiply, and compare',
      '4 real-time hardware status flags: Carry, Zero, Overflow, and Negative',
      'Verified RTL functionality with a dedicated self-checking Verilog testbench',
      'Simulated and inspected waveforms in Icarus Verilog, GTKWave, and Xilinx Vivado'
    ],
    tags: ['Verilog HDL', 'Icarus Verilog', 'GTKWave', 'Xilinx Vivado', 'RTL Design'],
    githubUrl: 'https://github.com/satya-eesa/Advanced-8bit-ALU-Verilog',
    specifications: [
      { label: 'Data Width', value: '8-bit Datapath (A[7:0], B[7:0])' },
      { label: 'Opcode', value: '4-bit Selector (9 Operations)' },
      { label: 'Operations', value: 'ADD, SUB, AND, OR, XOR, Shifts, MUL, CMP' },
      { label: 'Status Flags', value: 'Carry, Zero, Overflow, Negative' },
      { label: 'Simulation', value: 'Icarus Verilog & GTKWave' },
      { label: 'EDA Tool', value: 'Xilinx Vivado' }
    ],
    images: [
      {
        src: '/projects/gtkwave_output.png',
        caption: 'GTKWave Signal Timing Waveforms validating ALU operations and flag transitions'
      },
      {
        src: '/projects/terminal_output.png',
        caption: 'Automated testbench simulation log showing opcode verification in Icarus Verilog'
      },
      {
        src: '/projects/vscode_project.png',
        caption: 'Structured RTL & Testbench repository workspace in VS Code'
      }
    ]
  },
  {
    id: 'self-balancing-robot',
    title: 'Two-Wheeled Self-Balancing Robot',
    subtitle: 'Closed-Loop IMU Fusion & 100 Hz PID Control on ESP32-S3',
    description:
      'Built a two-wheeled self-balancing robot powered by an ESP32-S3 microcontroller and MPU6050 IMU over I²C for real-time tilt and angular velocity sensing. Implemented complementary-filter sensor fusion feeding a deterministic 100 Hz PID control loop driving N20 encoder motors via an L298N H-bridge with PWM.',
    category: 'Robotics & Control',
    status: 'Hardware Built & Demonstrated',
    highlights: [
      'ESP32-S3 interfaced with MPU6050 IMU over I²C for real-time tilt and gyro readings',
      'Complementary-filter sensor fusion combining accelerometer and gyroscope data',
      '100 Hz closed-loop PID controller minimizing pitch drift and disturbance recovery time',
      'N20 encoder motors driven through an L298N motor driver using tuned PWM signals'
    ],
    tags: ['ESP32-S3', 'Embedded C/C++', 'MPU6050', 'I2C', 'PID Control', 'L298N', 'PWM'],
    liveUrl: 'https://drive.google.com/file/d/1VzHoBHariSYsH1boqO-1jXmqAUNWrhkQ/view?usp=drivesdk',
    liveLabel: 'Watch Demo Video',
    specifications: [
      { label: 'Controller', value: 'ESP32-S3 (Embedded C/C++)' },
      { label: 'IMU Sensor', value: 'MPU6050 over I²C Bus' },
      { label: 'Sensor Fusion', value: 'Complementary Filter (Tilt + Rate)' },
      { label: 'Control Loop', value: '100 Hz Closed-Loop PID' },
      { label: 'Actuation', value: 'N20 Encoder Motors + L298N Driver' },
      { label: 'Drive Signal', value: 'Hardware PWM Modulation' }
    ]
  },
  {
    id: 'agri-rover',
    title: 'Autonomous Agricultural Rover',
    subtitle: 'Rocker-Bogie Field Platform • ConnexIon 20-Day Challenge',
    description:
      'Developed a rocker-bogie agricultural rover as Hardware Lead for Team A during ConnexIon’s 20-day engineering challenge across 3 teams (28 builders). Integrated a Raspberry Pi, Arduino, L293D motor driver, ultrasonic and servo sensors, OpenCV camera pipeline, and web-based remote control.',
    category: 'Robotics & Control',
    status: 'Team A • Hardware Lead',
    role: 'Hardware Lead (Team A)',
    highlights: [
      'Rocker-bogie mechanical rover built in ConnexIon’s 20-day challenge (3 teams, 28 builders)',
      'Integrated Raspberry Pi and Arduino with L293D motor driver for reliable terrain traversal',
      'Mounted ultrasonic and servo sensor modules for obstacle detection and directional scanning',
      'Onboard OpenCV camera pipeline paired with a web-based remote control interface'
    ],
    tags: ['Raspberry Pi', 'ESP32', 'Arduino', 'L293D', 'OpenCV', 'Ultrasonic', 'Web Control'],
    githubUrl: 'https://github.com/satya-eesa',
    specifications: [
      { label: 'Chassis', value: 'Rocker-Bogie Mobility System' },
      { label: 'Role', value: 'Team A — Hardware Lead (28 Builders)' },
      { label: 'Compute', value: 'Raspberry Pi + ESP32 / Arduino' },
      { label: 'Motor Driver', value: 'L293D H-Bridge Driver' },
      { label: 'Perception', value: 'OpenCV Camera + Ultrasonic & Servo' },
      { label: 'Interface', value: 'Web Remote Control' }
    ]
  },
  {
    id: 'deep-learning-projects',
    title: 'Deep Learning Projects',
    subtitle: 'Transfer Learning, CNN vs. ANN Benchmarks & Tabular Modeling',
    description:
      'A curated suite of four end-to-end machine learning and deep learning experiments implemented with Python, TensorFlow/Keras, NumPy, Pandas, and Scikit-learn—spanning plant pathology image classification, MNIST architecture benchmarking, Fashion-MNIST classification, and customer churn prediction.',
    category: 'Deep Learning',
    status: '4 Evaluated Models',
    highlights: [
      'Plant Leaf Disease Detection: MobileNetV2 transfer learning (PlantVillage, 3 classes, 1,118 images) — 91.96% test accuracy',
      'Handwritten Digit Recognition: ANN vs. 2D CNN on MNIST (70,000 28×28 images) — 98.97% (CNN) vs. 92.51% (ANN)',
      'Fashion-MNIST Classification: Dense + Dropout neural network (70,000 images) — 87.51% test accuracy',
      'Bank Churn Prediction: Tabular ANN on 10,000 customer records — 85.80% test accuracy (ROC-AUC 0.860)'
    ],
    tags: ['Python', 'TensorFlow/Keras', 'NumPy', 'Pandas', 'Scikit-learn', 'MobileNetV2', 'CNN', 'ANN'],
    githubUrl: 'https://github.com/satya-eesa/Deep-Learning-Projects',
    metrics: [
      {
        label: 'Plant Leaf Disease Detection',
        value: '91.96%',
        subtext: 'MobileNetV2 transfer learning • PlantVillage (3 classes, 1,118 images)',
        percentage: 91.96
      },
      {
        label: 'MNIST Digit Recognition',
        value: '98.97%',
        subtext: '2D CNN (98.97%) vs. ANN (92.51%) • 70,000 28×28 images',
        percentage: 98.97,
        secondaryLabel: 'ANN Baseline: 92.51%',
        secondaryPercentage: 92.51
      },
      {
        label: 'Fashion-MNIST Classification',
        value: '87.51%',
        subtext: 'Dense + Dropout neural network • 70,000 images',
        percentage: 87.51
      },
      {
        label: 'Bank Churn Prediction',
        value: '85.80%',
        subtext: 'Tabular ANN • 10,000 customer records • ROC-AUC 0.860',
        percentage: 85.8
      }
    ]
  }
];

// ============================================================================
// TECHNICAL SKILLS (STRICTLY MATCHING RESUME)
// ============================================================================
export const skillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    badge: 'Core Programming',
    color: 'from-emerald-500 to-teal-600',
    description: 'Systems, hardware description, scripting, and foundational markup languages.',
    skills: [
      { name: 'C', level: 'Core' },
      { name: 'C++', level: 'Core' },
      { name: 'Python', level: 'ML & Scripting' },
      { name: 'Embedded C/C++', level: 'MCU Firmware' },
      { name: 'Verilog HDL', level: 'RTL Design' },
      { name: 'HTML', level: 'Markup' },
      { name: 'CSS', level: 'Styling' }
    ]
  },
  {
    title: 'VLSI & EDA Tools',
    badge: 'Silicon Core',
    color: 'from-cyan-500 to-blue-600',
    description: 'Digital logic design, hardware verification, synthesis workflows, and simulation tools.',
    skills: [
      { name: 'RTL Design', level: 'Core Focus' },
      { name: 'Digital Logic Design', level: 'Strong' },
      { name: 'FPGA & SoC Fundamentals', level: 'Certified' },
      { name: 'Semiconductor Process', level: 'Intel Cert' },
      { name: 'Icarus Verilog', level: 'Simulation' },
      { name: 'GTKWave', level: 'Waveforms' },
      { name: 'Xilinx Vivado', level: 'EDA Suite' },
      { name: 'MATLAB', level: 'MathWorks Cert' }
    ]
  },
  {
    title: 'Embedded & Control',
    badge: 'Physical Compute',
    color: 'from-amber-500 to-orange-600',
    description: 'Microcontrollers, IMU sensor fusion, motor actuation, real-time control, and computer vision.',
    skills: [
      { name: 'ESP32 / ESP32-S3', level: 'Hands-on' },
      { name: 'Raspberry Pi', level: 'Hands-on' },
      { name: 'Arduino', level: 'Hands-on' },
      { name: 'MPU6050', level: 'IMU' },
      { name: 'I²C', level: 'Protocol' },
      { name: 'PWM', level: 'Actuation' },
      { name: 'L298N / L293D', level: 'Motor Drivers' },
      { name: 'PID Control', level: '100 Hz Loop' },
      { name: 'RTOS', level: 'Real-Time' },
      { name: 'AWS IoT', level: 'AWS Cert' },
      { name: 'OpenCV', level: 'Vision' }
    ]
  },
  {
    title: 'ML & Deep Learning',
    badge: 'Applied AI',
    color: 'from-indigo-500 to-violet-600',
    description: 'Neural architectures, transfer learning, data analysis, and model evaluation.',
    skills: [
      { name: 'TensorFlow / Keras', level: 'Modeling' },
      { name: 'Scikit-learn', level: 'Evaluation' },
      { name: 'NumPy', level: 'Numerical' },
      { name: 'Pandas', level: 'Data Prep' },
      { name: 'Matplotlib', level: 'Visualization' },
      { name: 'Transfer Learning (MobileNetV2)', level: 'Vision' },
      { name: 'ANN', level: 'Tabular & Vision' },
      { name: 'CNN', level: 'Image Models' }
    ]
  },
  {
    title: 'Developer Tools',
    badge: 'Engineering Workflow',
    color: 'from-sky-500 to-cyan-600',
    description: 'Version control, collaborative repositories, editors, and interactive notebooks.',
    skills: [
      { name: 'Git', level: 'Version Control' },
      { name: 'GitHub', level: 'Collaboration' },
      { name: 'VS Code', level: 'IDE' },
      { name: 'Jupyter Notebook', level: 'ML Experiments' }
    ]
  }
];

// ============================================================================
// LEADERSHIP & EXPERIENCE
// ============================================================================
export const leadershipData: LeadershipItem[] = [
  {
    organization: 'ConnexIon – Technical & IoT Club, IIIT Sri City',
    subtitle: 'Executive Committee • VLSI Sub-Committee & Electronics Wing',
    period: 'Oct 2025 – Present',
    location: 'IIIT Sri City',
    category: 'Technical Leadership',
    roles: [
      {
        role: 'Executive Committee – VLSI Sub-Committee',
        period: 'Aug 2026 – Present',
        description:
          'Co-organized Connect & Sync 2026 (Robotics × Healthcare hackathon with NexSync, Oct 2026; 80–90 participants, INR 10,000 prize pool, IEEE ITSS partner) and helped launch new VLSI/Mechatronics wings.',
        highlights: [
          '80–90 hackathon participants',
          'INR 10,000 prize pool',
          'IEEE ITSS partner event',
          'Launched VLSI & Mechatronics wings'
        ]
      },
      {
        role: 'Club Member – PR & Design and Electronics Wing',
        period: 'Oct 2025 – Aug 2026',
        description:
          'Supported outreach, Introductory Session ’26 tech demos, and club event communications.'
      }
    ]
  },
  {
    organization: 'VALIARA – The Finance Club of IIIT Sri City',
    subtitle: 'Economics & Equity Research',
    period: 'Nov 2025 – May 2026',
    location: 'IIIT Sri City',
    category: 'Analytics',
    roles: [
      {
        role: 'Analyst',
        period: 'Nov 2025 – May 2026',
        description: 'Contributed to economics and equity research analytics within the club.'
      }
    ]
  }
];

// ============================================================================
// EDUCATION
// ============================================================================
export const educationData: EducationItem[] = [
  {
    degree: 'B.Tech in Electronics and Communication Engineering',
    institution: 'Indian Institute of Information Technology Sri City',
    period: 'Aug 2025 – May 2029',
    score: 'CGPA: 9.05 / 10 (up to Sem II)',
    location: 'Sri City, Andhra Pradesh',
    description:
      'Pursuing undergraduate studies in Electronics and Communication Engineering with hands-on focus across digital VLSI design, embedded control systems, autonomous robotics, and machine learning.',
    coursesOrHighlights: [
      'Digital Logic Design',
      'Data Structures & Algorithms',
      'Control Systems',
      'Embedded Systems',
      'Circuit Network Analysis',
      'Signals & Systems'
    ],
    color: 'border-cyan-500'
  },
  {
    degree: 'Higher Secondary Education – Intermediate (MPC)',
    institution: 'Narayana Junior College',
    period: '2023 – 2025',
    score: '994 / 1000 (99.4%)',
    location: 'Andhra Pradesh, India',
    description:
      'Completed intermediate education with top-tier distinction across Mathematics, Physics, and Chemistry.',
    coursesOrHighlights: [
      'Secured 994 / 1000 (99.4%) aggregate in MPC',
      'Qualified JEE Advanced 2025'
    ],
    color: 'border-violet-500'
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Sri Vasavi Vidyanikethan School',
    period: 'Completed 2023',
    score: '587 / 600 (97.8%)',
    location: 'Andhra Pradesh, India',
    description:
      'Graduated with strong academic honors across science, mathematics, and core subjects.',
    coursesOrHighlights: [
      'Secured 587 / 600 (97.8%) overall score'
    ],
    color: 'border-amber-500'
  }
];

// ============================================================================
// CERTIFICATIONS (LATEST FROM RESUME WITH VERIFIED LINKS)
// ============================================================================
export const certificationsData: CertificationItem[] = [
  {
    title: 'VLSI Workshop 1.0',
    issuer: 'RnD Cell, CCA, NIT Durgapur',
    date: 'Dec 2026',
    category: 'VLSI & Silicon'
  },
  {
    title: 'Introduction to Semiconductors',
    issuer: 'Intel',
    date: 'Dec 2026',
    category: 'VLSI & Silicon'
  },
  {
    title: 'VLSI System on Chip Design – Overview',
    issuer: 'Maven Silicon',
    date: 'Jun 2026',
    credentialId: 'MS41811',
    verifyUrl: 'https://elearn.maven-silicon.com/verify/MS41811',
    category: 'VLSI & Silicon'
  },
  {
    title: 'Python Programming Language',
    issuer: 'GeeksforGeeks',
    date: 'Mar 2026',
    verifyUrl: 'https://www.geeksforgeeks.org/certificate/dc133ce3939eb9b6a43e212d26fe3ea9',
    category: 'Programming'
  },
  {
    title: 'MATLAB Onramp',
    issuer: 'MathWorks',
    date: 'Jan 2026',
    verifyUrl: 'https://matlabacademy.mathworks.com/progress/share/certificate.html?id=25ca2175-7680-4d9d-8dd4-43f3d4773335',
    category: 'Programming'
  },
  {
    title: 'Getting Started with AWS IoT',
    issuer: 'AWS Training & Certification',
    date: 'Jan 2026',
    category: 'IoT & Cloud'
  },
  {
    title: 'Getting Started with Cybersecurity',
    issuer: 'IBM',
    date: 'Jan 2026',
    verifyUrl: 'https://www.credly.com/badges/66b73189-1afc-46f3-94ba-5533688a6635/linked_in_profile',
    category: 'Cybersecurity'
  }
];

// ============================================================================
// ACHIEVEMENTS & MILESTONES
// ============================================================================
export const achievementsData: AchievementItem[] = [
  {
    title: 'JEE Advanced 2025 Qualified',
    subtitle: 'National Engineering Entrance Examination',
    description:
      'Qualified the prestigious JEE Advanced 2025 examination and secured admission into IIIT Sri City for B.Tech in Electronics & Communication Engineering.',
    badge: 'Competitive Merit',
    category: 'Competitive',
    icon: 'Trophy',
    color: 'from-amber-500 to-yellow-400'
  },
  {
    title: 'IDEAthon 2026 Participant',
    subtitle: 'Ratan Tata Innovation Hub, Tirupati & IIIT Sri City',
    description:
      'Participated in IDEAthon 2026 hosted jointly by Ratan Tata Innovation Hub, Tirupati and IIIT Sri City, collaborating on innovation-driven engineering concepts.',
    badge: 'Innovation Event',
    category: 'Engineering',
    icon: 'Cpu',
    color: 'from-indigo-500 to-purple-400'
  },
  {
    title: 'Intermediate Distinction: 994/1000',
    subtitle: 'Narayana Junior College (2025)',
    description:
      'Achieved 994 out of 1000 (99.4%) in Intermediate MPC, demonstrating consistent rigor in Mathematics, Physics, and Chemistry.',
    badge: '99.4% Aggregate',
    category: 'Academics',
    icon: 'GraduationCap',
    color: 'from-cyan-500 to-blue-400'
  },
  {
    title: 'SSC Academic Honors: 587/600',
    subtitle: 'Secondary School Certificate (2023)',
    description:
      'Secured 587 out of 600 (97.8%) in SSC examinations, building a strong academic foundation in science and mathematics.',
    badge: '97.8% Score',
    category: 'Academics',
    icon: 'Award',
    color: 'from-emerald-500 to-teal-400'
  },
  {
    title: 'Connect & Sync 2026 Co-Organizer',
    subtitle: 'ConnexIon × NexSync × IEEE ITSS',
    description:
      'Co-organized a Robotics × Healthcare hackathon in October 2026 bringing together 80–90 participants with an INR 10,000 prize pool.',
    badge: '80–90 Participants',
    category: 'Leadership',
    icon: 'Trophy',
    color: 'from-violet-500 to-purple-400'
  },
  {
    title: 'CGPA 9.05/10 at IIIT Sri City',
    subtitle: 'B.Tech ECE (up to Sem II)',
    description:
      'Maintaining strong undergraduate academic standing while pursuing an ongoing VLSI Design project under Dr. V. Ramesh Kumar.',
    badge: '9.05 / 10 CGPA',
    category: 'Academics',
    icon: 'GraduationCap',
    color: 'from-sky-500 to-cyan-400'
  }
];
