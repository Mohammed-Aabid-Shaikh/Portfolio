import type { Skill, Project, Education, SocialLink } from "@shared/schema";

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
    technologies: ["React", "Node.js", "PostgreSQL", "Stripe", "Tailwind CSS"],
    featured: true,
  },
  {
    id: "2",
    title: "Task Management App",
    description: "Collaborative task manager with real-time updates, team workspaces, and productivity analytics dashboard.",
    technologies: ["TypeScript", "React", "Express", "MongoDB", "Socket.io"],
    featured: true,
  },
  {
    id: "3",
    title: "Portfolio Website",
    description: "Modern, responsive portfolio site with dark mode, smooth animations, and contact form functionality.",
    technologies: ["React", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "4",
    title: "Weather Dashboard",
    description: "Real-time weather application with location search, 7-day forecast, and interactive weather maps.",
    technologies: ["React", "OpenWeather API", "Chart.js"],
  },
  {
    id: "5",
    title: "Blog Platform",
    description: "Content management system with markdown support, SEO optimization, and comment system.",
    technologies: ["Next.js", "PostgreSQL", "Prisma", "NextAuth"],
  },
  {
    id: "6",
    title: "Chat Application",
    description: "Real-time messaging app with group chats, file sharing, and end-to-end encryption.",
    technologies: ["React", "Node.js", "Socket.io", "Redis"],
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

export const aboutText = `I'm a recent BCA graduate with a passion for creating elegant solutions to complex problems. My journey in computer applications has equipped me with a strong foundation in software development, database management, and web technologies.

Throughout my academic career, I've developed a keen interest in full-stack development, focusing on building user-centric applications that make a real impact. I believe in writing clean, maintainable code and continuously learning new technologies to stay at the forefront of the industry.

When I'm not coding, you'll find me exploring new frameworks, contributing to open-source projects, or sharing knowledge with the developer community. I'm currently seeking opportunities to apply my skills in a dynamic team environment where I can continue to grow as a software developer.`;
