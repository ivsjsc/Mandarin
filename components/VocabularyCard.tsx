import React from 'react';
import type { VocabularyItem } from '../types';
import { VolumeUpIcon } from './icons/Icons';
import { speak } from '../services/ttsService';
import { useAppContext } from '../contexts/AppContext';

interface VocabularyCardProps {
  item: VocabularyItem;
}

const VocabularyCard: React.FC<VocabularyCardProps> = ({ item }) => {
  const { language } = useAppContext();
  
  const handleSpeak = (text: string) => {
    speak(text, 'zh-CN');
  };
  
  const mainText = language === 'vi' ? item.vietnamese : (item.english || item.pinyin);

  return (
    <div className="bg-white dark:bg-gray-700 p-4 rounded-lg shadow-md border border-gray-200 dark:border-gray-600 flex flex-col items-center justify-center text-center h-full transition-shadow hover:shadow-lg dark:hover:shadow-blue-900/50">
      <p className="text-3xl font-semibold text-gray-800 dark:text-gray-100 mb-2">{item.chinese}</p>
      <p className="text-lg text-gray-500 dark:text-gray-400 mb-4">{item.pinyin}</p>
      <p className="text-md font-medium text-blue-600 dark:text-blue-400">{mainText}</p>
      <button 
        onClick={() => handleSpeak(item.chinese)} 
        className="mt-4 p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 hover:text-gray-700 dark:hover:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-label={`Pronounce ${item.chinese}`}
      >
        <VolumeUpIcon className="h-6 w-6" />
      </button>
    </div>
  );
};

export default VocabularyCard;