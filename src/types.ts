export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  category: 'photography' | 'design' | 'production';
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'wedding' | 'events' | 'portrait' | 'fashion' | 'drone' | 'commercial';
  imageUrl: string;
  client: string;
  year: string;
}

export interface AlbumCover {
  id: string;
  title: string;
  category: 'wedding' | 'couple' | 'fashion' | 'family' | 'baby' | 'outdoor';
  imageUrl: string;
  year: string;
  totalPages: number;
}

export interface TeamMember {
  id: string;
  name: string;
  position: string;
  imageUrl: string;
  socials: {
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export interface BehindSceneItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: 'camera' | 'editing' | 'drone' | 'studio' | 'team';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  content: string;
  imageUrl: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
