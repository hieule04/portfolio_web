import { Project } from './types';

export const USER_DATA = {
  name: "Hieu Le",
  role: "Senior Full Stack Engineer",
  avatar: "https://picsum.photos/seed/alex/150/150",
  bio: "Hi! I'm a passionate Senior Frontend Engineer specializing in building exceptional digital experiences. Currently, I'm focused on accessible, human-centered products using React, TypeScript, and Generative AI.",
  location: "Da Nang, Viet Nam",
  email: "leminhhieuu2603@gmail.com",
  socials: {
    github: "github.com/alexdev",
    linkedin: "linkedin.com/in/alexdev",
    twitter: "twitter.com/alexdev",
    website: "alex-developer.com"
  },
  skills: [
    "React", "TypeScript", "Node.js", "Next.js", 
    "Tailwind CSS", "Gemini API", "PostgreSQL", "AWS"
  ],
  projects: [
    {
      title: 'E-Commerce Dashboard',
      description: 'A comprehensive dashboard for managing online stores with real-time analytics.',
      tags: ['React', 'D3.js', 'Tailwind'],
      link: '#',
      image: 'https://picsum.photos/600/400?random=1'
    },
    {
      title: 'AI Image Generator',
      description: 'Web application leveraging Gemini Imagen models to generate creative assets.',
      tags: ['Gemini API', 'Node.js', 'Canvas'],
      link: '#',
      image: 'https://picsum.photos/600/400?random=2'
    },
    {
      title: 'Crypto Tracker',
      description: 'Real-time cryptocurrency tracking app with price alerts and portfolio management.',
      tags: ['WebSocket', 'Chart.js', 'Firebase'],
      link: '#',
      image: 'https://picsum.photos/600/400?random=3'
    }
  ] as Project[]
};