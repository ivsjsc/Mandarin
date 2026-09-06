export type UILanguage = 'vi' | 'en';
export type Theme = 'light' | 'dark';
export type FontSize = 'small' | 'normal' | 'large';
export type FontWeight = 'light' | 'normal';
export type View = 'learn' | 'review' | 'settings' | 'guide';

export type VocabularyStatus = 'NEW' | 'LEARNING' | 'FAMILIAR' | 'MASTERED';

export interface VocabularyProgress {
  chinese: string;
  status: VocabularyStatus;
  lastReviewedAt?: number;
  correctCount: number;
  incorrectCount: number;
}

export interface QuizAttempt {
  lessonId: number;
  score: number;
  totalQuestions: number;
  completedAt: number;
}

export interface TranslatedText {
  en: string;
  vi: string;
  zh: string;
}

export interface VocabularyItem {
  chinese: string;
  pinyin: string;
  vietnamese: string;
  english?: string;
}

export interface GrammarPoint {
  title: TranslatedText;
  explanation: { en: string[], vi: string[], zh: string[] };
}

export interface Activity {
  type: string;
  description: { en: string[] | string; vi: string[] | string; zh: string[] | string; };
}

export interface Lesson {
  id: number;
  day?: number;
  title: TranslatedText;
  aims: {
    en: string[];
    vi: string[];
    zh: string[];
  };
  vocabulary: VocabularyItem[];
  grammar: GrammarPoint[];
  activities: Activity[];
}

export interface Unit {
  id: number;
  title: TranslatedText;
  lessons: Lesson[];
}

export interface HSKLevel {
  level: number;
  title: TranslatedText;
  units: Unit[];
  finalTest?: any;
}

export interface Curriculum {
  title: TranslatedText;
  levels: HSKLevel[];
}

export interface AppState {
  language: UILanguage;
  theme: Theme;
  fontSize: FontSize;
  fontWeight: FontWeight;
  selectedLessonId: number | null;
  completedLessons: number[];
  isSidebarOpen: boolean;
  apiKeyStatus: 'unset' | 'valid' | 'invalid';
  // Enhanced edtech tracking fields
  vocabularyProgress: Record<string, VocabularyProgress>;
  streak: number;
  lastActiveDate: string | null; // YYYY-MM-DD
  quizAttempts: QuizAttempt[];
  totalStudyTimeSeconds: number;
}
