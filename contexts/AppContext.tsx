import React, { createContext, useContext, ReactNode, useCallback, useEffect } from 'react';
import type { UILanguage, AppState, Lesson, Curriculum, Theme, FontSize, FontWeight, VocabularyStatus, VocabularyProgress, QuizAttempt } from '../types';
import usePersistentState from '../hooks/usePersistentState';
import curriculumData from '../data/curriculum';

interface AppContextType extends AppState {
  setLanguage: (language: UILanguage) => void;
  setTheme: (theme: Theme) => void;
  setFontSize: (size: FontSize) => void;
  setFontWeight: (weight: FontWeight) => void;
  restoreState: (newState: AppState) => void;
  selectLesson: (lessonId: number | null) => void;
  toggleLessonComplete: (lessonId: number) => void;
  isLessonCompleted: (lessonId: number) => boolean;
  toggleSidebar: () => void;
  curriculum: Curriculum;
  findLesson: (lessonId: number) => Lesson | undefined;
  setApiKeyStatus: (status: 'unset' | 'valid' | 'invalid') => void;
  // New edtech progress management helpers
  updateVocabStatus: (chinese: string, status: VocabularyStatus, isCorrect?: boolean) => void;
  recordQuizAttempt: (attempt: Omit<QuizAttempt, 'completedAt'>) => void;
  addStudyTime: (seconds: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const findLessonById = (curriculum: Curriculum, lessonId: number): Lesson | undefined => {
    for (const level of curriculum.levels) {
        for (const unit of level.units) {
            const foundLesson = unit.lessons.find(lesson => lesson.id === lessonId);
            if (foundLesson) {
                return foundLesson;
            }
        }
    }
    return undefined;
};

const getTodayDateString = () => new Date().toISOString().split('T')[0];

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [appState, setAppState] = usePersistentState<AppState>('ivsMandarinLearnersState', {
    language: 'vi',
    theme: 'dark',
    fontSize: 'normal',
    fontWeight: 'normal',
    selectedLessonId: null,
    completedLessons: [],
    isSidebarOpen: true,
    apiKeyStatus: 'unset',
    vocabularyProgress: {},
    streak: 0,
    lastActiveDate: null,
    quizAttempts: [],
    totalStudyTimeSeconds: 0,
  });

  // Ensure missing fields from older stored states are gracefully backfilled
  useEffect(() => {
    const today = getTodayDateString();
    setAppState(prev => {
      let streak = prev.streak || 0;
      let lastActiveDate = prev.lastActiveDate || null;

      if (!lastActiveDate) {
        streak = 1;
        lastActiveDate = today;
      } else if (lastActiveDate !== today) {
        const lastDate = new Date(lastActiveDate);
        const currDate = new Date(today);
        const diffTime = Math.abs(currDate.getTime() - lastDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
          streak += 1;
          lastActiveDate = today;
        } else if (diffDays > 1) {
          streak = 1;
          lastActiveDate = today;
        }
      }

      return {
        ...prev,
        vocabularyProgress: prev.vocabularyProgress || {},
        streak,
        lastActiveDate,
        quizAttempts: prev.quizAttempts || [],
        totalStudyTimeSeconds: prev.totalStudyTimeSeconds || 0,
      };
    });
  }, [setAppState]);

  const setLanguage = useCallback((language: UILanguage) => {
    setAppState(prev => ({ ...prev, language }));
  }, [setAppState]);

  const setTheme = useCallback((theme: Theme) => {
    setAppState(prev => ({ ...prev, theme }));
  }, [setAppState]);

  const setFontSize = useCallback((size: FontSize) => {
    setAppState(prev => ({ ...prev, fontSize: size }));
  }, [setAppState]);

  const setFontWeight = useCallback((weight: FontWeight) => {
    setAppState(prev => ({ ...prev, fontWeight: weight }));
  }, [setAppState]);

  const restoreState = useCallback((newState: AppState) => {
    setAppState(() => newState);
  }, [setAppState]);

  const selectLesson = useCallback((lessonId: number | null) => {
    setAppState(prev => ({ ...prev, selectedLessonId: lessonId, isSidebarOpen: window.innerWidth > 768 ? prev.isSidebarOpen : false }));
  }, [setAppState]);

  const toggleLessonComplete = useCallback((lessonId: number) => {
    setAppState(prev => {
      const completed = new Set(prev.completedLessons || []);
      if (completed.has(lessonId)) {
        completed.delete(lessonId);
      } else {
        completed.add(lessonId);
      }
      return { ...prev, completedLessons: Array.from(completed) };
    });
  }, [setAppState]);

  const isLessonCompleted = useCallback((lessonId: number) => {
    return (appState.completedLessons || []).includes(lessonId);
  }, [appState.completedLessons]);

  const toggleSidebar = useCallback(() => {
    setAppState(prev => ({ ...prev, isSidebarOpen: !prev.isSidebarOpen }));
  }, [setAppState]);

  const findLesson = useCallback((lessonId: number): Lesson | undefined => {
      return findLessonById(curriculumData, lessonId);
  }, []);
  
  const setApiKeyStatus = useCallback((status: 'unset' | 'valid' | 'invalid') => {
    setAppState(prev => ({ ...prev, apiKeyStatus: status }));
  }, [setAppState]);

  const updateVocabStatus = useCallback((chinese: string, status: VocabularyStatus, isCorrect?: boolean) => {
    setAppState(prev => {
      const currentVocab = prev.vocabularyProgress?.[chinese] || {
        chinese,
        status: 'NEW',
        correctCount: 0,
        incorrectCount: 0,
      };

      const updatedVocab: VocabularyProgress = {
        ...currentVocab,
        status,
        lastReviewedAt: Date.now(),
        correctCount: currentVocab.correctCount + (isCorrect === true ? 1 : 0),
        incorrectCount: currentVocab.incorrectCount + (isCorrect === false ? 1 : 0),
      };

      return {
        ...prev,
        vocabularyProgress: {
          ...prev.vocabularyProgress,
          [chinese]: updatedVocab,
        },
      };
    });
  }, [setAppState]);

  const recordQuizAttempt = useCallback((attempt: Omit<QuizAttempt, 'completedAt'>) => {
    setAppState(prev => {
      const newAttempt: QuizAttempt = {
        ...attempt,
        completedAt: Date.now(),
      };
      return {
        ...prev,
        quizAttempts: [...(prev.quizAttempts || []), newAttempt],
      };
    });
  }, [setAppState]);

  const addStudyTime = useCallback((seconds: number) => {
    setAppState(prev => ({
      ...prev,
      totalStudyTimeSeconds: (prev.totalStudyTimeSeconds || 0) + seconds,
    }));
  }, [setAppState]);

  const value: AppContextType = {
    ...appState,
    vocabularyProgress: appState.vocabularyProgress || {},
    streak: appState.streak || 0,
    lastActiveDate: appState.lastActiveDate || null,
    quizAttempts: appState.quizAttempts || [],
    totalStudyTimeSeconds: appState.totalStudyTimeSeconds || 0,
    setLanguage,
    setTheme,
    setFontSize,
    setFontWeight,
    restoreState,
    selectLesson,
    toggleLessonComplete,
    isLessonCompleted,
    toggleSidebar,
    curriculum: curriculumData,
    findLesson,
    setApiKeyStatus,
    updateVocabStatus,
    recordQuizAttempt,
    addStudyTime,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
