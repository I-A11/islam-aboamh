export interface Screenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organisation: string;
  period: string;
  summary: string;
  highlights: string[];
  tech: string[];
  liveUrl?: string;
  note?: string;
  screenshots?: Screenshot[];
}

export interface ProjectEntry {
  id: string;
  title: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  codeUrl?: string;
  featured?: boolean;
}
