export interface Taal {
  id: string;
  name: string;
  hindiName: string;
  beatCount: number;
  vibhag: number;
  structure: string;
  description: string;
  shortDescription: string;
  tempo: 'Slow (Vilambit)' | 'Medium (Madhya)' | 'Fast (Drut)';
  examples: string[];
  usedIn: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  isFavorite?: boolean;
}

export interface Instrument {
  id: string;
  name: string;
  hindiName: string;
  category: 'String' | 'Percussion' | 'Wind' | 'Keyboard';
  description: string;
  shortDescription: string;
  origin: string;
  image: string;
  notableArtists: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  isFavorite?: boolean;
}

export interface Artist {
  id: string;
  name: string;
  instrument: string;
  gharana: string;
  description: string;
  shortDescription: string;
  image: string;
  notableRaags: string[];
  era: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  relatedRaags?: string[];
}

export interface Conversation {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: Date;
  messages: ChatMessage[];
}

export interface UserProfile {
  id: string;
  name: string;
  avatar?: string;
  learningStreak: number;
  completedLessons: number;
  savedRaags: number;
  savedTaals: number;
  totalMinutesLearned: number;
  joinedDate: Date;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  achievements: Achievement[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  earnedDate?: Date;
  isEarned: boolean;
}

export interface LearningProgress {
  raagId: string;
  progress: number;
  lastViewed: Date;
  isCompleted: boolean;
}
