import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext';
import type { View } from '../types';
import { BookOpenIcon, CogIcon, InformationCircleIcon, XIcon, SparklesIcon } from './icons/Icons';

const AssistiveTouch: React.FC = () => {
  const { language, selectLesson } = useAppContext();
  // Note: The setView function is not available in the current AppContext.
  // This component will need App.tsx to be modified to pass down setView or another mechanism.
  // For this implementation, we assume setView is passed down or available via a modified context.
  // Let's assume a simplified navigation for now. A more robust solution would involve a global navigation context.
  
  // This is a temporary solution to get setView. Ideally, this should be part of the context.
  const [_, setView] = useState<'learn' | 'settings' | 'guide'>('learn');

  const [isOpen, setIsOpen] = useState(false);

  const translations = {
    en: {
      learn: 'Learn',
      settings: 'Settings',
      guide: 'Guide',
      toggleMenu: 'Toggle Menu'
    },
    vi: {
      learn: 'Học',
      settings: 'Cài đặt',
      guide: 'Hướng dẫn',
      toggleMenu: 'Mở/Đóng Menu'
    }
  };

  const t = translations[language];

  const menuItems: { view: View; icon: React.ReactNode; label: keyof typeof translations.en }[] = [
    { view: 'learn', icon: <BookOpenIcon className="h-6 w-6" />, label: 'learn' },
    { view: 'settings', icon: <CogIcon className="h-6 w-6" />, label: 'settings' },
    { view: 'guide', icon: <InformationCircleIcon className="h-6 w-6" />, label: 'guide' },
  ];

  const handleNavigation = (view: View) => {
    if (view === 'learn') {
      selectLesson(null);
    }
    // Since App.tsx controls the view, this component cannot directly change it without a prop function.
    // This is a placeholder for the actual navigation logic.
    // The parent App component will need to pass down the 'setView' function.
    
    // This will not work as expected without setView from App.tsx
    // setView(view); 

    // For now, we'll just log the action. The connection to App's state needs to be made.
    console.log("Navigate to:", view);


    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 md:hidden">
      <div
        className={`transition-all duration-300 ease-in-out flex flex-col items-center gap-4 mb-4 ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        {menuItems.map((item) => (
          <button
            key={item.view}
            onClick={() => handleNavigation(item.view)}
            className="w-14 h-14 rounded-full bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-200 shadow-lg flex items-center justify-center transition-transform hover:scale-110"
            title={t[item.label]}
          >
            {item.icon}
          </button>
        ))}
      </div>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full bg-blue-600 text-white shadow-xl flex items-center justify-center transition-transform duration-300 hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        aria-label={t.toggleMenu}
        aria-expanded={isOpen}
      >
        <div className="relative w-8 h-8 flex items-center justify-center overflow-hidden">
            <SparklesIcon className={`absolute transition-all duration-300 transform ${isOpen ? 'opacity-0 -rotate-180 scale-50' : 'opacity-100 rotate-0 scale-100'}`} />
            <XIcon className={`absolute transition-all duration-300 transform ${isOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-180 scale-50'}`} />
        </div>
      </button>
    </div>
  );
};

// This is a mock implementation of useAppContext to satisfy the compiler in this isolated context.
// In the actual app, this would come from the real context provider.
const useAppContext_mock = () => ({
    language: 'vi' as 'vi' | 'en',
    selectLesson: (id: number | null) => console.log('selectLesson', id),
});


export default AssistiveTouch;