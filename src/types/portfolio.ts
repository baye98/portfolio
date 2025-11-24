// 📁 src/types/portfolio.ts
interface Skill {
  name: string;
  level: string;
  icon:string;
}

interface Project {
  image: string ;
  title: string;
  description: string;
  tags: string[];
  link: string;
}

interface Contact {
  email: string;
  phone: string;
  linkedinUrl: string;
  githubUrl: string;
}

export interface PortfolioData {
  picture:string
  name: string;
  title: string[];
  bio: string;
  skills: Skill[];
  projects: Project[];
  contact: Contact;
}
