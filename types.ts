export type UILanguage = 'vi' | 'en';
export type Theme = 'light' | 'dark';
export type FontSize = 'small' | 'normal' | 'large';
export type FontWeight = 'light' | 'normal';
export type View = 'learn' | 'settings' | 'guide';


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
  day?: number; // Optional day number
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
  finalTest?: any; // Define more strictly if needed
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
}