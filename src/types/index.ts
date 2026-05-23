
export type UserRole = 'player' | 'admin';

export interface User {
  id: string;
  username: string;
  role: UserRole;
  coins: number;
  rank: string;
  avatar?: string;
}

export interface Pokemon {
  id: number;
  name: string;
  types: string[];
  rarity: 'Common' | 'Uncommon' | 'Rare' | 'Legendary' | 'Ultra Beast' | 'Shiny';
  biome: string;
  spawnRate: string;
  time: string;
  dimension: string;
  sprite: string;
  gif: string;
  cry?: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  rewards: string[];
  banner: string;
  active: boolean;
}

export interface News {
  id: string;
  title: string;
  content: string;
  date: string;
  image: string;
  category: 'Update' | 'Event' | 'Announcement';
}

export interface VIP {
  id: string;
  name: string;
  category: string; // Nova Categoria
  price: string;
  duration: string;
  benefits: string[];
  color: string;
  pokemon: string; // GIF representativo
}

export interface TopBuyer {
  id: string;
  username: string;
  totalSpent: number;
  rank: number;
}

export interface UpdateLog {
  id: string;
  title: string;
  description: string;
  date: string;
}

export interface Feedback {
  id: string;
  userId: string;
  username: string;
  type: 'Bug' | 'Suggestion' | 'Other';
  message: string;
  status: 'Pending' | 'Reviewed' | 'Resolved';
  date: string;
}
