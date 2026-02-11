import project1 from "../assets/projects/project-1.jpg";
import project2 from "../assets/projects/project-2.jpg";
import project3 from "../assets/projects/project-3.jpg";
import project4 from "../assets/projects/project-4.jpg";

export const HERO_CONTENT = `🚀 M.Tech student in Data Science at NIT Patna | Full Stack Developer | DevOps Enthusiast | Deep Learning Explorer

Actively seeking internships, projects, and full-time roles. Building innovative applications with React, Next.js, Node.js. Proven track record of shipping production applications while pursuing graduate studies.`;

export const ABOUT_TEXT = `I'm an M.Tech student in Data Science at NIT Patna with a passion for full stack web development, DevOps, and deep learning. Although I'm early in my career, I'm deeply committed to building scalable web applications and exploring the intersection of AI and modern development practices. I have a strong foundation in computer science with expertise in React, Next.js, Node.js, and TypeScript. I thrive in collaborative environments, solving complex technical problems while maintaining clean, maintainable code. My journey in tech is driven by curiosity and a desire to create meaningful solutions. I'm actively learning and contributing to projects that expand my knowledge in web development, cloud technologies, and machine learning.`;

export const PROJECTS = [
  {
    title: "WebGenie",
    image: project1,
    description:
       "AI-powered code generation tool that transforms ideas into production-ready code. Features intelligent prompt understanding, clean UI generation, and instant code delivery. Powered by advanced AI models for accurate code generation.",
    technologies: ["React", "Node.js", "TypeScript", "Tailwind CSS", "Mistral AI", "PostgreSQL"],
    frontend:"https://github.com/Ayush06102000/webgenie-frontend",
    backend:"https://github.com/Ayush06102000/webgenie",
    link:"https://webgenie.ayushsah.shop/"
  },
  {
    title: "DocuBot (Chat with PDF)",
    image: project2,
    description:
      "Intelligent PDF analysis tool using vector search and semantic understanding. Enables natural language Q&A on document content without manual reading. Perfect for quickly extracting relevant information from lengthy documents.",
    technologies: ["React", "Node.js", "TypeScript", "Tailwind CSS", "Mistral AI", "PostgreSQL"],
    frontend:"https://github.com/Ayush06102000/chatwithpdffe",
    backend:"https://github.com/Ayush06102000/chatwithpdfbe",
    link:"https://chat.ayushsah.shop/"
  },
  {
    title: "Synapso",
    image: project3,
    description:
      "Intelligent task management application leveraging vector search and semantic understanding. Enhances traditional to-do workflows with AI-powered features for smarter task organization and prioritization.",
    technologies: ["React", "Node.js", "TypeScript", "Tailwind CSS", "Gemini API", "PostgreSQL"],
    frontend:"https://github.com/Ayush06102000/synapso-fe",
    backend:"https://github.com/Ayush06102000/synapso-be",
    link:"https://synapso.ayushsah.shop/"
  },
];

export const CONTACT = {
  phoneNo: "+91 70047-82365",
  email: "ayushkumar061000@gmail.com",
};
