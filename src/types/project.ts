export type ProjectCategory = 'Full-Stack' | 'Front-end' | 'Dados & BI';

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  category: ProjectCategory;
  repoUrl: string;
  liveUrl: string;
  allowIframe: boolean;
  featured: boolean;
  thumbnail?: string;
  disableCoverIframe?: boolean;
  isPrivate?: boolean;
  iframeBlockedReason?: string;
}
