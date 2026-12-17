export type AppSection = 'journey' | 'gallery' | 'notes';

export type LevelId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export interface LevelMeta {
  id: LevelId;
  shortTitle: string;
  fullTitle: string;
  subtitle: string;
}

export interface GiftSurprise {
  id: number;
  theme: string;
  title: string;
  message: string;
  boxGradient: string;
  ribbonColor: string;
  glowColor: string;
  floatDelay: string;
}

export interface StarWish {
  id: number;
  theme: string;
  title: string;
  message: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
}

export type TreasureIconName =
  | 'heart'
  | 'sun'
  | 'sparkles'
  | 'feather'
  | 'compass'
  | 'star'
  | 'flower'
  | 'music'
  | 'shield'
  | 'smile'
  | 'cloud'
  | 'gem'
  | 'flame'
  | 'book'
  | 'infinity';

export interface TreasureWish {
  id: number;
  category: string;
  icon: TreasureIconName;
  message: string;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  secret?: boolean;
}

export interface MemoryMediaItem {
  id: string;
  title: string;
  caption: string;
  dateLabel: string;
  type: 'image' | 'video';
  src: string;
  isBuiltIn?: boolean;
}

export interface PersonalNote {
  id: string;
  author: 'Punil' | 'Sakshi';
  title: string;
  body: string;
  createdAt: string;
  updatedAt?: string;
}
