export type ProjectCategory = 'all' | 'embedded' | 'software' | 'robotics'

export interface ProjectItem {
  id: string
  title: string
  category: Exclude<ProjectCategory, 'all'>
  badge: string
  summary: string
  highlights: string[]
  tech: string[]
  repoUrl?: string
  featured?: boolean
}

export interface SkillGroup {
  id: string
  label: string
  description: string
  items: { name: string; level?: string; href?: string }[]
}

export interface EducationItem {
  period: string
  degree: string
  institution: string
  location: string
  score: string
  details: string
}

export interface AchievementItem {
  year: string
  kind: string
  title: string
  org: string
}

export interface ActivityItem {
  role: string
  org: string
  detail: string
}

export interface PhotoItem {
  id: number
  src: string
  title: string
  caption: string
  aspect: 'portrait' | 'landscape' | 'square'
}

export const PROFILE = {
  name: 'Shreyas A Jain',
  shortName: 'Shreyas Jain',
  role: 'Electronics & Telecommunication Engineering Student',
  tagline:
    'Motivated Electronics and Telecommunication Engineering student with an interest in software development, embedded systems, IoT, and problem-solving.',
  about:
    "I'm an engineering student specializing in Electronics and Telecommunication at Siddaganga Institute of Technology, Tumakuru, with hands-on interests in embedded systems, IoT, robotics, and software development. Beyond circuits and code, I'm passionate about capturing the world through my lens — photography and visual storytelling help me think carefully about framing, detail, and creative problem-solving.",
  location: 'Tumakuru, India',
  phone: '+91-8618029809',
  phoneHref: 'tel:+918618029809',
  email: 'shreyasajain415@gmail.com',
  github: 'https://github.com/ShreyasAJain',
  linkedin: 'https://www.linkedin.com/in/shreyas-jain-9a53002ab/',
  twitter: 'https://x.com/Shreyasjain910/',
  instagram: 'https://www.instagram.com/shrey_yaz_/',
  videoPortfolio: 'https://cam-dotexe.vercel.app/',
  resumePdf: '/docs/Resume.pdf',
  profileImage: '/images/profile.webp',
  logo: '/images/logo-light.png',
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'agv-delivery',
    title: 'AGV-Based Product Delivery System',
    category: 'robotics',
    badge: 'Robotics & Web',
    featured: true,
    summary:
      'Automated Guided Vehicle (AGV) engineered for autonomous indoor product delivery with web-based path selection, monitoring, and control.',
    highlights: [
      'Developed an Automated Guided Vehicle (AGV) for autonomous indoor product delivery.',
      'Integrated Arduino, Raspberry Pi, wheel encoders, and motor drivers.',
      'Designed a web-based interface for path selection, monitoring, and control.',
    ],
    tech: ['Arduino', 'Raspberry Pi', 'Wheel Encoders', 'Motor Drivers', 'Web UI'],
    repoUrl: 'https://github.com/ShreyasAJain',
  },
  {
    id: 'smart-health-companion',
    title: 'Smart Health Companion',
    category: 'embedded',
    badge: 'IoT Wearable',
    featured: true,
    summary:
      'IoT-based wearable health monitoring prototype tracking heart rate, SpO₂, body temperature, and step count with MQTT alerts.',
    highlights: [
      'Developed an IoT-based wearable health monitoring system.',
      'Monitored heart rate, SpO₂, body temperature, and step count in real time.',
      'Implemented MQTT communication, OLED display, and SOS alerts.',
    ],
    tech: ['ESP32 / Arduino', 'MQTT', 'OLED', 'SpO₂ & HR Sensors', 'SOS Alerts'],
    repoUrl: 'https://github.com/ShreyasAJain',
  },
  {
    id: 'lora-npk',
    title: 'LoRa-Based NPK Soil Monitoring System',
    category: 'embedded',
    badge: 'IEEE YESIST12 Prelims',
    featured: true,
    summary:
      'Long-range IoT soil nutrient monitoring system using LoRa communication and Supabase with mobile alerts and dashboard visualization.',
    highlights: [
      'Monitored soil nutrients in real time using long-range LoRa communication.',
      'Connected telemetry to Supabase with mobile alerts and dashboard visualization.',
      'Presented at IEEE YESIST12 Prelims, Kaushalya, NITTE (2025).',
    ],
    tech: ['LoRa', 'IoT Sensors', 'Supabase', 'Dashboard UI'],
    repoUrl: 'https://github.com/ShreyasAJain/lora-based-npk-monitor',
  },
  {
    id: 'disaster-management',
    title: 'Disaster Management System',
    category: 'software',
    badge: 'Web Application',
    summary:
      'Web-based coordination platform for disaster relief operations, volunteer management, resource allocation, and affected community records.',
    highlights: [
      'Developed a disaster management system for coordinating relief operations and resource distribution.',
      'Managed volunteer information, resource allocation, and affected community records.',
      'Designed interactive web pages using HTML to improve communication and response efficiency.',
    ],
    tech: ['HTML', 'CSS', 'Web Design', 'Resource Tracking'],
    repoUrl: 'https://github.com/ShreyasAJain/DisasterManagement-',
  },
  {
    id: 'control-systems-visualizer',
    title: 'Control Systems Visualizer',
    category: 'software',
    badge: 'MATLAB',
    summary:
      'Interactive MATLAB project for analyzing Routh’s array, Root Locus, and Bode plots with dynamic graphs for learning control systems.',
    highlights: [
      'Visualizes Routh’s stability array, Root Locus trajectories, and Bode plots interactively.',
      'Built dynamic plotting workflows to make core control systems concepts intuitive.',
    ],
    tech: ['MATLAB', 'Control Systems', 'Signal Plotting'],
    repoUrl: 'https://github.com/ShreyasAJain',
  },
  {
    id: 'line-following-robot',
    title: 'Line Following Robot',
    category: 'robotics',
    badge: '1st Place · NIE 2024',
    summary:
      'Autonomous line-following robot built with Arduino Nano and IR sensors featuring obstacle detection and speed control.',
    highlights: [
      'Built using Arduino Nano and IR sensor array for precise path tracking.',
      'Integrated obstacle detection and smooth speed control tuning.',
      'Won 1st Place at ROBORIKISHI Robotics Club competition, NIE (2024).',
    ],
    tech: ['Arduino Nano', 'IR Sensors', 'Embedded C', 'Motor Control'],
    repoUrl: 'https://github.com/ShreyasAJain',
  },
  {
    id: 'robo-soccer-race',
    title: 'Robo Soccer & Rugged Race Bots',
    category: 'robotics',
    badge: 'Competition Bots',
    summary:
      'Custom-built competitive robots designed for high-torque agility, rugged terrain handling, and rapid arena control.',
    highlights: [
      'Designed and assembled Robo Soccer Bots and Rugged Race Bots for college robotics events.',
      'Tuned mechanical drive trains, power delivery, and responsive controller inputs.',
    ],
    tech: ['Robotics', 'Motor Drivers', 'Hardware Prototyping'],
    repoUrl: 'https://github.com/ShreyasAJain',
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Programming',
    description: 'Core languages and problem-solving foundations.',
    items: [
      { name: 'C' },
      { name: 'C++' },
      { name: 'DSA' },
      { name: 'Python', level: 'Basics', href: 'https://www.python.org/' },
      { name: 'Java', level: 'Basics', href: 'https://www.java.com/' },
    ],
  },
  {
    id: 'web',
    label: 'Web & Backend',
    description: 'Interfaces and cloud data services for IoT and web apps.',
    items: [
      { name: 'HTML', href: 'https://www.w3schools.com/html/' },
      { name: 'CSS', href: 'https://www.w3schools.com/css/' },
      { name: 'SpringBoot', href: 'https://spring.io/projects/spring-boot' },
      { name: 'Supabase', href: 'https://supabase.com/' },
    ],
  },
  {
    id: 'tools',
    label: 'Software Tools',
    description: 'Development, simulation, and embedded IDE suite.',
    items: [
      { name: 'GitHub', href: 'https://github.com/ShreyasAJain' },
      { name: 'Docker', level: 'Basics' },
      { name: 'VS Code' },
      { name: 'MATLAB', href: 'https://www.mathworks.com/products/matlab.html' },
      { name: 'LabVIEW' },
      { name: 'Keil µVision' },
      { name: 'Arduino IDE' },
    ],
  },
  {
    id: 'embedded',
    label: 'Embedded & IoT',
    description: 'Hardware prototyping, sensors, and wireless telemetry.',
    items: [
      { name: 'Arduino' },
      { name: 'ESP32' },
      { name: 'Raspberry Pi' },
      { name: 'Sensor Interfacing' },
      { name: 'Robotics' },
      { name: 'LoRa Communication' },
    ],
  },
]

export const EDUCATION: EducationItem[] = [
  {
    period: '2023 – Present',
    degree: 'Bachelor of Engineering in Electronics & Telecommunication',
    institution: 'Siddaganga Institute of Technology',
    location: 'Tumakuru',
    score: 'CGPA: 8.61',
    details: 'Focusing on Embedded Systems, IoT, Robotics, Control Systems, and Software Development.',
  },
  {
    period: '2022 – 2023',
    degree: 'Pre-University Education (Science Stream)',
    institution: 'Masters PU College',
    location: 'Tumakuru',
    score: '89.6%',
    details: 'Physics, Chemistry, Mathematics, and Computer Science.',
  },
  {
    period: '2020 – 2021',
    degree: 'Secondary School (10th Grade KSEEB)',
    institution: 'Seshadripuram English Medium High School',
    location: 'Tumakuru',
    score: '79.36%',
    details: 'Strong foundation in Science and Mathematics.',
  },
]

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    year: '2024',
    kind: 'Winner',
    title: 'Line Following Robot Competition',
    org: 'ROBORIKISHI Robotics Club, NIE',
  },
  {
    year: '2025',
    kind: 'Presenter',
    title: 'LoRa-Based Soil Monitoring Project',
    org: 'IEEE YESIST12 Prelims, Kaushalya, NITTE',
  },
  {
    year: '2025',
    kind: 'Participant',
    title: 'Hack-cse-lerate Hackathon',
    org: 'ResearchGate, SIT Tumakuru',
  },
]

export const ACTIVITIES: ActivityItem[] = [
  {
    role: 'Member',
    org: 'Ad-lib Arts Club',
    detail: 'Photography, cinematography and post-production.',
  },
  {
    role: 'Genre Coordinator',
    org: 'Halcyon College Fest',
    detail: 'Coordinated and managed technical and cultural events.',
  },
  {
    role: 'NSS Volunteer',
    org: 'National Service Scheme',
    detail: 'Participated in tree plantation drives and social awareness programs.',
  },
]

export const PHOTOS: PhotoItem[] = [
  {
    id: 1,
    src: '/images/photo1.webp',
    title: 'Canopy & Cumulus',
    caption: 'Upward framing of sunlit clouds framed by deep tree foliage.',
    aspect: 'portrait',
  },
  {
    id: 2,
    src: '/images/photo2.webp',
    title: 'Wings in Monochrome',
    caption: 'Symmetrical macro study of dragonfly wing geometry on textured plaster.',
    aspect: 'portrait',
  },
  {
    id: 3,
    src: '/images/photo3.webp',
    title: 'Chiaroscuro Study',
    caption: 'Low-key portrait caught in soft directional indoor light.',
    aspect: 'landscape',
  },
  {
    id: 4,
    src: '/images/photo4.webp',
    title: 'Zenabox 1900s',
    caption: 'Vintage twin-lens box camera displayed under museum spotlight.',
    aspect: 'portrait',
  },
  {
    id: 5,
    src: '/images/photo5.webp',
    title: 'Afternoon Shelter',
    caption: 'Warm golden light across a candid street corner.',
    aspect: 'square',
  },
  {
    id: 6,
    src: '/images/photo6.webp',
    title: 'Solitary Bloom',
    caption: 'Selective focus yellow wildflower against soft woodland bokeh.',
    aspect: 'portrait',
  },
  {
    id: 7,
    src: '/images/photo7.webp',
    title: 'Twilight Perch',
    caption: 'Minimal silhouette study against deep evening storm clouds.',
    aspect: 'portrait',
  },
  {
    id: 8,
    src: '/images/photo8.webp',
    title: 'Selective Crimson',
    caption: 'Desaturated street frame isolating a bright red Mustang in traffic.',
    aspect: 'square',
  },
]
