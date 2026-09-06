import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import LessonView from './components/LessonView';
import SettingsView from './components/SettingsView';
import GuideView from './components/GuideView';
import { ReviewView } from './components/ReviewView';
import { useAppContext } from './contexts/AppContext';
import { GoogleGenAI } from '@google/genai';
import AssistiveTouch from './components/AssistiveTouch';
import type { View } from './types';

const App: React.FC = () => {
    const { selectedLessonId, isSidebarOpen, toggleSidebar, apiKeyStatus, setApiKeyStatus, theme, fontSize, fontWeight } = useAppContext();
    const [view, setView] = useState<View>('learn');

    useEffect(() => {
        const root = document.documentElement;
        
        // Theme
        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }

        // Font Size
        root.classList.remove('font-size-small', 'font-size-normal', 'font-size-large');
        if (fontSize) {
            root.classList.add(`font-size-${fontSize}`);
        }

        // Font Weight
        root.classList.remove('font-weight-light', 'font-weight-normal');
        if (fontWeight) {
            root.classList.add(`font-weight-${fontWeight}`);
        }
    }, [theme, fontSize, fontWeight]);

    useEffect(() => {
      const checkApiKey = async () => {
        const key = process.env.API_KEY;
        if (!key) {
          setApiKeyStatus('unset');
          return;
        }
        try {
          const ai = new GoogleGenAI({apiKey: key});
          await ai.models.generateContent({model: 'gemini-2.5-flash', contents: 'hi'});
          setApiKeyStatus('valid');
        } catch (error) {
          console.error("API Key validation failed:", error);
          setApiKeyStatus('invalid');
        }
      };
      if (apiKeyStatus === 'unset') {
        checkApiKey();
      }
    }, [setApiKeyStatus, apiKeyStatus]);

    const renderMainContent = () => {
        switch (view) {
            case 'settings':
                return <SettingsView setView={setView}/>;
            case 'guide':
                return <GuideView setView={setView}/>;
            case 'review':
                return <ReviewView />;
            case 'learn':
            default:
                if (selectedLessonId) {
                    return <LessonView key={selectedLessonId} lessonId={selectedLessonId} />;
                }
                return <Dashboard onMenuClick={toggleSidebar} />;
        }
    };

    return (
        <div className="flex h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
            <Sidebar
                currentView={view}
                onSetView={setView}
                isOpen={isSidebarOpen}
                onClose={toggleSidebar}
            />

            <div className="flex-1 flex flex-col overflow-hidden">
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 dark:bg-gray-900">
                    {renderMainContent()}
                </main>
            </div>
            <AssistiveTouch />
        </div>
    );
};

export default App;
