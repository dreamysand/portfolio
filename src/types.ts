export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  image: string;
  gallery: string[];
  tags: string[];
  technologies: string[];
  features: { title: string; description: string }[];
  liveUrl?: string;
  githubUrl?: string;
  year: string;
}

export interface Skill {
  name: string;
  icon: string;
  category: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}
