import type { Skill, Project, Education, SocialLink, Testimonial } from "@shared/schema";

export const skills: Skill[] = [
  { name: "JavaScript", category: "Languages", level: 90 },
  { name: "TypeScript", category: "Languages", level: 85 },
  { name: "Python", category: "Languages", level: 80 },
  { name: "Java", category: "Languages", level: 75 },
  { name: "C++", category: "Languages", level: 70 },
  { name: "HTML/CSS", category: "Languages", level: 95 },
  
  { name: "React", category: "Frameworks", level: 90 },
  { name: "Node.js", category: "Frameworks", level: 85 },
  { name: "Express", category: "Frameworks", level: 80 },
  { name: "Next.js", category: "Frameworks", level: 75 },
  { name: "Tailwind CSS", category: "Frameworks", level: 90 },
  
  { name: "Git", category: "Tools", level: 85 },
  { name: "VS Code", category: "Tools", level: 95 },
  { name: "Docker", category: "Tools", level: 70 },
  { name: "Figma", category: "Tools", level: 75 },
  { name: "Postman", category: "Tools", level: 80 },
  
  { name: "PostgreSQL", category: "Databases", level: 80 },
  { name: "MongoDB", category: "Databases", level: 75 },
  { name: "MySQL", category: "Databases", level: 80 },
  { name: "Redis", category: "Databases", level: 65 },
];

export const projects: Project[] = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description: "Full-stack online shopping platform with payment integration, inventory management, and real-time order tracking.",
    longDescription: "A comprehensive e-commerce solution built from the ground up, featuring a robust product catalog, secure payment processing, and an intuitive admin dashboard. This platform handles everything from product management to order fulfillment, providing a seamless shopping experience for customers and powerful tools for store administrators.",
    technologies: ["React", "Node.js", "PostgreSQL", "Stripe", "Tailwind CSS"],
    featured: true,
    role: "Full Stack Developer",
    duration: "4 months",
    teamSize: "Solo Project",
    features: [
      "Secure user authentication and authorization",
      "Product catalog with advanced filtering and search",
      "Shopping cart with real-time inventory updates",
      "Stripe payment integration for secure transactions",
      "Admin dashboard for product and order management",
      "Email notifications for order confirmations",
      "Responsive design for mobile and desktop"
    ],
    challenges: [
      "Implementing secure payment processing with Stripe webhooks",
      "Managing complex state across multiple components",
      "Optimizing database queries for faster product searches",
      "Ensuring real-time inventory synchronization"
    ],
    outcomes: [
      "Successfully processed test transactions with 100% accuracy",
      "Achieved page load times under 2 seconds",
      "Built a scalable architecture supporting 1000+ products",
      "Implemented comprehensive error handling and logging"
    ]
  },
  {
    id: "2",
    title: "Task Management App",
    description: "Collaborative task manager with real-time updates, team workspaces, and productivity analytics dashboard.",
    longDescription: "A powerful task management application designed for teams to collaborate efficiently. Built with real-time synchronization, this app allows team members to create, assign, and track tasks seamlessly. The integrated analytics dashboard provides insights into team productivity and project progress.",
    technologies: ["TypeScript", "React", "Express", "MongoDB", "Socket.io"],
    featured: true,
    role: "Full Stack Developer",
    duration: "3 months",
    teamSize: "2 developers",
    features: [
      "Real-time task updates using WebSockets",
      "Team workspaces with role-based access control",
      "Drag-and-drop task boards (Kanban style)",
      "Advanced task filtering and sorting",
      "Productivity analytics and reporting",
      "File attachments and comments on tasks",
      "Push notifications for task updates"
    ],
    challenges: [
      "Implementing conflict resolution for simultaneous edits",
      "Optimizing real-time performance for large teams",
      "Building complex permission systems",
      "Designing an intuitive drag-and-drop interface"
    ],
    outcomes: [
      "Achieved real-time sync with sub-100ms latency",
      "Successfully handled 50+ concurrent users in testing",
      "Reduced task management overhead by 40% for test teams",
      "Built reusable WebSocket infrastructure"
    ]
  },
  {
    id: "3",
    title: "Portfolio Website",
    description: "Modern, responsive portfolio site with dark mode, smooth animations, and contact form functionality.",
    longDescription: "A sleek and modern portfolio website showcasing projects, skills, and professional experience. Built with performance and user experience in mind, featuring smooth animations, dark mode support, and a fully functional contact form.",
    technologies: ["React", "Tailwind CSS", "Framer Motion"],
    role: "Frontend Developer",
    duration: "2 weeks",
    teamSize: "Solo Project",
    features: [
      "Responsive design for all devices",
      "Dark mode with seamless transitions",
      "Smooth scroll animations",
      "Interactive project showcases",
      "Contact form with validation",
      "SEO optimized pages"
    ],
    challenges: [
      "Creating smooth animations without performance impact",
      "Implementing accessible dark mode toggle",
      "Optimizing images for fast loading"
    ],
    outcomes: [
      "Achieved 95+ Lighthouse performance score",
      "Fully accessible (WCAG 2.1 compliant)",
      "Zero accessibility violations"
    ]
  },
  {
    id: "4",
    title: "Weather Dashboard",
    description: "Real-time weather application with location search, 7-day forecast, and interactive weather maps.",
    longDescription: "A comprehensive weather application that provides real-time weather data, forecasts, and interactive maps. Users can search for any location worldwide and view detailed weather information including temperature, humidity, wind speed, and more.",
    technologies: ["React", "OpenWeather API", "Chart.js"],
    role: "Frontend Developer",
    duration: "3 weeks",
    teamSize: "Solo Project",
    features: [
      "Location-based weather detection",
      "7-day weather forecast",
      "Hourly weather updates",
      "Interactive weather maps",
      "Weather alerts and notifications",
      "Historical weather data visualization",
      "Favorite locations management"
    ],
    challenges: [
      "Handling API rate limits efficiently",
      "Visualizing complex weather data",
      "Managing geolocation permissions",
      "Creating responsive chart components"
    ],
    outcomes: [
      "Integrated multiple weather data sources",
      "Built reusable chart components",
      "Achieved 99% API uptime",
      "Implemented smart caching to reduce API calls by 60%"
    ]
  },
  {
    id: "5",
    title: "Blog Platform",
    description: "Content management system with markdown support, SEO optimization, and comment system.",
    longDescription: "A feature-rich blogging platform with a focus on content creation and SEO. Built with Next.js for server-side rendering and optimal performance, featuring markdown support, code syntax highlighting, and a comprehensive comment system.",
    technologies: ["Next.js", "PostgreSQL", "Prisma", "NextAuth"],
    role: "Full Stack Developer",
    duration: "5 weeks",
    teamSize: "Solo Project",
    features: [
      "Markdown editor with live preview",
      "Code syntax highlighting",
      "SEO-friendly URLs and meta tags",
      "Comment system with moderation",
      "User authentication and profiles",
      "Tag-based content organization",
      "RSS feed generation",
      "Social media sharing integration"
    ],
    challenges: [
      "Implementing server-side rendering for SEO",
      "Building a secure comment moderation system",
      "Optimizing markdown parsing performance",
      "Creating a user-friendly editor interface"
    ],
    outcomes: [
      "Achieved excellent SEO rankings in test scenarios",
      "Built with 100% TypeScript for type safety",
      "Implemented comprehensive testing coverage",
      "Created reusable markdown components"
    ]
  },
  {
    id: "6",
    title: "Chat Application",
    description: "Real-time messaging app with group chats, file sharing, and end-to-end encryption.",
    longDescription: "A secure real-time messaging application supporting one-on-one and group conversations. Features include file sharing, message reactions, typing indicators, and end-to-end encryption for privacy-conscious users.",
    technologies: ["React", "Node.js", "Socket.io", "Redis"],
    role: "Full Stack Developer",
    duration: "6 weeks",
    teamSize: "3 developers",
    features: [
      "Real-time messaging with WebSockets",
      "Group chat functionality",
      "File sharing and image uploads",
      "Message reactions and replies",
      "Typing indicators and read receipts",
      "End-to-end encryption option",
      "Message search and history",
      "User presence status"
    ],
    challenges: [
      "Implementing end-to-end encryption",
      "Scaling WebSocket connections",
      "Managing message delivery across multiple devices",
      "Building efficient message search"
    ],
    outcomes: [
      "Successfully handled 100+ concurrent connections",
      "Implemented military-grade encryption",
      "Built horizontally scalable architecture",
      "Achieved 99.9% message delivery rate"
    ]
  },
];

export const education: Education[] = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "University Name",
    location: "City, State",
    year: "2021 - 2024",
    gpa: "8.5/10",
    highlights: [
      "Specialized in Web Development and Database Management",
      "Led team project on Enterprise Resource Planning System",
      "Published research paper on Cloud Computing Applications",
      "Active member of Coding Club and Tech Society",
    ],
  },
];

export const socialLinks: SocialLink[] = [
  { platform: "GitHub", url: "https://github.com/yourusername", icon: "Github" },
  { platform: "LinkedIn", url: "https://linkedin.com/in/yourusername", icon: "Linkedin" },
  { platform: "Twitter", url: "https://twitter.com/yourusername", icon: "Twitter" },
  { platform: "Email", url: "mailto:your.email@example.com", icon: "Mail" },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    role: "Project Manager",
    company: "Tech Solutions Inc.",
    content: "Working with this developer was an absolute pleasure. They delivered a high-quality e-commerce platform that exceeded our expectations. The attention to detail and commitment to best practices was impressive.",
    rating: 5,
  },
  {
    id: "2",
    name: "Michael Chen",
    role: "Senior Developer",
    company: "Digital Innovations",
    content: "Their technical skills and problem-solving abilities are outstanding. The task management app they built for our team has significantly improved our productivity. Highly recommended!",
    rating: 5,
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    role: "CTO",
    company: "StartUp Labs",
    content: "A talented developer who truly understands modern web development. The chat application they developed has robust features and excellent performance. Great communication throughout the project.",
    rating: 5,
  },
];

export const aboutText = `I'm a recent BCA graduate with a passion for creating elegant solutions to complex problems. My journey in computer applications has equipped me with a strong foundation in software development, database management, and web technologies.

Throughout my academic career, I've developed a keen interest in full-stack development, focusing on building user-centric applications that make a real impact. I believe in writing clean, maintainable code and continuously learning new technologies to stay at the forefront of the industry.

When I'm not coding, you'll find me exploring new frameworks, contributing to open-source projects, or sharing knowledge with the developer community. I'm currently seeking opportunities to apply my skills in a dynamic team environment where I can continue to grow as a software developer.`;
