import React from 'react';
import { SparklesIcon } from './icons/Icons';
import { useAppContext } from '../contexts/AppContext';

const AISetupPrompt: React.FC = () => {
  const { language, apiKeyStatus } = useAppContext();
  
  const translations = {
    vi: {
      title: "Tính năng AI chưa được kích hoạt",
      description: "Để sử dụng các tính năng AI, cần có khóa API Google Gemini hợp lệ.",
      status_unset: "Khóa API chưa được cấu hình. Vui lòng đặt biến môi trường API_KEY.",
      status_invalid: "Khóa API được cung cấp không hợp lệ hoặc đã hết hạn. Vui lòng kiểm tra lại biến môi trường API_KEY.",
    },
    en: {
      title: "AI Features Not Activated",
      description: "To use the AI features, a valid Google Gemini API key is required.",
      status_unset: "The API key has not been configured. Please set the API_KEY environment variable.",
      status_invalid: "The provided API key is invalid or has expired. Please check the API_KEY environment variable.",
    }
  };

  const t = translations[language];
  const statusMessage = apiKeyStatus === 'unset' ? t.status_unset : t.status_invalid;

  return (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-gray-50 dark:bg-gray-800/50 rounded-lg m-8">
      <SparklesIcon className="h-16 w-16 text-yellow-400 mb-4" />
      <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">{t.title}</h2>
      <p className="text-gray-600 dark:text-gray-400 max-w-md mb-4">{t.description}</p>
      <div className="bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300 p-3 rounded-md">
        <p>{statusMessage}</p>
      </div>
    </div>
  );
};

export default AISetupPrompt;
