export interface Tag {
  type: 'video' | 'livestream' | 'solution' | 'web-app' | 'flashcard';
  label: string;
}

export interface Course {
  id: string;
  title: string;
  thumbnail: string;
  originalPrice?: number;
  price: number;
  tags: Tag[];
  category: string;
  isNew?: boolean;
  year?: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface User {
  id: string;
  name: string;
  avatar: string;
}