export enum PageView {
  HOME = 'HOME',
  LIBRARY = 'LIBRARY',
  GALLERY = 'GALLERY',
  GURU = 'GURU',
  READER = 'READER'
}

export interface Scripture {
  id: string;
  title: string;
  category: string;
  description: string;
  content: string; // In a real app, this might be fetched on demand
  coverImage?: string;
}

export interface GodImage {
  id: string;
  name: string;
  description: string;
  url: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
}
