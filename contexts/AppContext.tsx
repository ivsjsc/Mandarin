import React, { createContext, useContext, ReactNode, useCallback } from 'react';
import type { UILanguage, AppState, Lesson, Curriculum, Theme, FontSize, FontWeight } from '../types';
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
  });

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
      const completed = new Set(prev.completedLessons);
      if (completed.has(lessonId)) {
        completed.delete(lessonId);
      } else {
        completed.add(lessonId);
      }
      return { ...prev, completedLessons: Array.from(completed) };
    });
  }, [setAppState]);

  const isLessonCompleted = useCallback((lessonId: number) => {
    return appState.completedLessons.includes(lessonId);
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

  const value: AppContextType = {
    ...appState,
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