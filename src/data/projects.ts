import { Project, Skill, TimelineEvent } from '../types';

export const projects: Project[] = [
  {
    id: 'apotek-sri',
    title: 'Apotek Sri',
    description: 'A simple pharmacy management website built during my 11th grade to handle medicine data, orders, and prescription uploads.',
    fullDescription: 'Apotek Sri is a web-based pharmacy system that I developed during my 11th grade as a learning project. The system focuses on basic pharmacy operations such as managing medicine data, handling orders, and processing prescriptions uploaded by users. Although the system is relatively simple, it demonstrates core web development concepts including CRUD operations, file uploads, and PDF report generation. The project was built using PHP for the backend, Tailwind CSS for the interface, and DomPDF for generating printable documents.',
    image: '/images/projects/pharmacy-system/cover.png',
    gallery: [
      '/images/projects/pharmacy-system/image-1.png',
      '/images/projects/pharmacy-system/image-2.png',
      '/images/projects/pharmacy-system/image-3.png',
      '/images/projects/pharmacy-system/image-4.png',
      '/images/projects/pharmacy-system/image-5.png',
      '/images/projects/pharmacy-system/image-6.png',
      '/images/projects/pharmacy-system/image-7.png',
      '/images/projects/pharmacy-system/image-8.png',
      '/images/projects/pharmacy-system/image-9.png',
      '/images/projects/pharmacy-system/image-10.png',
      '/images/projects/pharmacy-system/image-11.png',
      '/images/projects/pharmacy-system/image-12.png',
      '/images/projects/pharmacy-system/image-13.png',
      '/images/projects/pharmacy-system/image-14.png',
      '/images/projects/pharmacy-system/image-15.png',
      '/images/projects/pharmacy-system/image-16.png',
      '/images/projects/pharmacy-system/image-17.png',
      '/images/projects/pharmacy-system/image-18.png',
    ],
    tags: ['Web Application', 'Management System'],
    technologies: [
      'HTML', 
      'TailwindCSS', 
      'JavaScript', 
      'PHP', 
      'DomPDF',
      'MySQL',
    ],
    features: [
      { 
        title: 'Medicine Management', 
        description: 'Manage medicine data including categories and drug classifications through a simple CRUD interface.' 
      },
      { 
        title: 'Medicine Ordering System', 
        description: 'Allows users to place medicine orders through the website and record transaction data.' 
      },
      { 
        title: 'Prescription Upload System', 
        description: 'Users can upload prescription files which can then be reviewed and processed by the pharmacy.' 
      },
      { 
        title: 'PDF Reports & Receipts', 
        description: 'Generate printable reports and transaction receipts in PDF format using DomPDF.' 
      }
    ],
    liveUrl: '',
    githubUrl: 'https://github.com/dreamysand/apoteksri',
    year: '2024'
  },
  {
    id: 'undangan-online',
    title: 'Undangan Online',
    description: 'A web-based invitation management system that allows users to create events, manage guests, and send invitations via WhatsApp.',
    fullDescription: 'The Online Invitation System is a web application I developed during my 11th grade as a learning project. The system helps users create and manage digital invitations for events such as weddings, birthdays, or other celebrations. It provides tools to organize event details, manage guest lists, and send invitations directly through WhatsApp using the UltraMsg API. Users can also customize the invitation appearance to match the theme of their event. This project demonstrates practical web development concepts such as CRUD operations, API integration, dynamic content management, and user-friendly interface design.',
    image: '/images/projects/online-invitation/cover.png',
    gallery: [
      '/images/projects/online-invitation/image-1.png',
      '/images/projects/online-invitation/image-2.png',
      '/images/projects/online-invitation/image-3.png',
      '/images/projects/online-invitation/image-4.png',
      '/images/projects/online-invitation/image-5.png',
      '/images/projects/online-invitation/image-6.png',
      '/images/projects/online-invitation/image-7.png',
      '/images/projects/online-invitation/image-8.png',
      '/images/projects/online-invitation/image-9.png',
    ],
    tags: ['Web Application', 'Management System'],
    technologies: [
      'HTML', 
      'TailwindCSS', 
      'JavaScript', 
      'PHP', 
      'UltraMsg',
      'MySQL',
    ],
    features: [
    { 
      title: 'Event Management', 
      description: 'Create and manage event information including event name, date, location, and description.' 
    },
    { 
      title: 'Guest Management', 
      description: 'Add, edit, and organize guest lists for each event to keep invitation data structured.' 
    },
    { 
      title: 'WhatsApp Invitation Sending', 
      description: 'Send invitations directly to guests via WhatsApp using UltraMsg API integration.' 
    },
    { 
      title: 'Custom Invitation Design', 
      description: 'Customize the appearance and layout of the digital invitation to match the event theme.' 
    }
  ],
    liveUrl: '',
    githubUrl: 'https://github.com/dreamysand/apoteksri',
    year: '2024'
  },
];

export const skills: Skill[] = [
  { name: 'HTML5', icon: 'Layout', category: 'Frontend' },
  { name: 'CSS3', icon: 'Layout', category: 'Frontend' },
  { name: 'TailwindCSS', icon: 'Layout', category: 'Frontend' },
  { name: 'JavaScript', icon: 'Code2', category: 'Frontend' },
  { name: 'JavaScript', icon: 'Code2', category: 'Frontend' },
  { name: 'PHP / Laravel', icon: 'Code2', category: 'Backend' },
  { name: 'Python', icon: 'Terminal', category: 'Backend' },
  { name: 'Java / C++', icon: 'Code2', category: 'Backend' },
  { name: 'Databases', icon: 'Database', category: 'Backend' },
  { name: 'Cyber Security', icon: 'Shield', category: 'Security' },
  { name: 'Bash / Figma', icon: 'PenTool', category: 'Tools' }
];

export const timeline: TimelineEvent[] = [
  { year: '2021', title: 'The Beginning', description: 'Started my journey in web development, learning the fundamentals of HTML, CSS, and JavaScript.' },
  { year: '2022', title: 'Expanding Horizons', description: 'Dived into backend technologies like PHP and Python, building my first full-stack applications.' },
  { year: '2023', title: 'Professional Growth', description: 'Focused on modern frameworks like React and Laravel, working on more complex and scalable projects.' },
  { year: 'Today', title: 'Innovation & Mastery', description: 'Continuously learning and exploring new technologies like AI integration and advanced cyber security.' }
];
