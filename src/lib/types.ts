export type CategoryKey = 'general' | 'news' | 'sports' | 'movies' | 'entertainment' | 'music' | 'kids' | 'documentary' | 'lifestyle' | 'science' | 'religious' | 'cooking' | 'travel' | 'business' | 'other';

export interface CategoryMeta {
  label: string;
  icon: string;
  color: string;
}

export interface CountryMeta {
  name: string;
  flag: string;
}

export interface Channel {
  id: string;
  name: string;
  logo: string;
  group: string;
  url: string;
  category: CategoryKey;
  country?: string; // e.g. "US"
}
