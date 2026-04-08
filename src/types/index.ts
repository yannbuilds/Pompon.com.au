export interface Post {
  id: string;
  title: string;
  slug: string;
  date: string;
  category: 'essay' | 'critique' | 'note';
  excerpt: string;
  content: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Subscriber {
  id: string;
  email: string;
  subscribedAt: string;
  active: boolean;
}
