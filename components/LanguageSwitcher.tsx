import React from 'react';
import { useAppContext } from '../contexts/AppContext';
import type { UILanguage as Language } from '../types';

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useAppContext();

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
  };

  const getButtonClass = (lang: Language) => {
    return `px-3 py-1 text-sm font-medium rounded-md transition-colors ${
      language === lang
        ? 'bg-blue-600 text-white'
        : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
    }`;
  };

  return (
    <div className="flex items-center space-x-2">
      <button
        onClick={() => handleLanguageChange('vi')}
        className={getButtonClass('vi')}
        aria-pressed={language === 'vi'}
      >
        VI
      </button>
      <button
        onClick={() => handleLanguageChange('en')}
        className={getButtonClass('en')}
        aria-pressed={language === 'en'}
      >
        EN
      </button>
    </div>
  );
};

export default LanguageSwitcher;