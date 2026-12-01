export interface Raag {
  id: string;
  name: string;
  hindiName: string;
  thaat: string;
  mood: string;
  moodHindi: string;
  timeOfDay: 'Morning' | 'Afternoon' | 'Evening' | 'Night' | 'Any Time';
  season?: string;
  description: string;
  shortDescription: string;
  aroha: string;
  avaroha: string;
  pakad: string;
  vadi: string;
  samvadi: string;
  image: string;
  category: ('Morning' | 'Evening' | 'Devotional' | 'Romantic' | 'Classical' | 'Beginner Friendly')[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  relatedRaags: string[];
  artists: string[];
  audioUrl?: string;
  duration?: string;
  isFavorite?: boolean;
  tags: string[];
}

export interface RaagListItem {
  id: string;
  name: string;
  hindiName: string;
  thaat: string;
  mood: string;
  timeOfDay: string;
  image: string;
  difficulty: string;
  isFavorite?: boolean;
}
