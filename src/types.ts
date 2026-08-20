export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  client: string;
  image: string;
  aspect: string;
  description: string;
  colorScheme: {
    primary: string;
    accent: string;
    bgGlow: string;
  };
  details: {
    deliverables: string[];
    synopsis: string;
    artDirection: string;
    awards?: string;
  };
  gallery: string[];
}

export interface ServiceItem {
  id: string;
  number: string;
  subline: string;
  title: string;
  category: string;
  image: string;
  capabilities: string[];
  deliverables: string[];
  statement: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  image: string;
}

export type ColorTheme = 'vibrant' | 'electric' | 'sunset' | 'noir';
