import React, { useState } from 'react';
import type { VocabularyItem, VocabularyStatus } from '../types';
import { VolumeUpIcon, CheckCircleIcon } from './icons/Icons';
import { speak } from '../services/ttsService';
import { useAppContext } from '../contexts/AppContext';

interface VocabularyCardProps {
  item: VocabularyItem;
}

const statusBadgeColors: Record<VocabularyStatus, string> = {
  NEW: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border-gray-300',
  LEARNING: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300 border-yellow-300',
  FAMILIAR: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300 border-blue-300',
  MASTERED: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300 border-green-300',
};

const VocabularyCard: React.FC<VocabularyCardProps> = ({ item }) => {
  const { language, vocabularyProgress, updateVocabStatus } = useAppContext();
  const [isFlipped, setIsFlipped] = useState(false);

  const currentProgress = vocabularyProgress[item.chinese];
  const status: VocabularyStatus = currentProgress?.status || 'NEW';

  const handleSpeak = (e: React.MouseEvent, text: string) => {
    e.stopPropagation();
    speak(text, 'zh-CN');
  };

  const handleCycleStatus = (e: React.MouseEvent) => {
    e.stopPropagation();
    const cycleMap: Record<VocabularyStatus, VocabularyStatus> = {
      NEW: 'LEARNING',
      LEARNING: 'FAMILIAR',
      FAMILIAR: 'MASTERED',
      MASTERED: 'NEW',
    };
    updateVocabStatus(item.chinese, cycleMap[status]);
  };

  const mainText = language === 'vi' ? item.vietnamese : (item.english || item.vietnamese);
  const secondaryText = language === 'vi' ? item.english : item.vietnamese;

  return (
    <div
      onClick={() => setIsFlipped(prev => !prev)}
      className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 flex flex-col justify-between text-center min-h-[180px] cursor-pointer hover:shadow-xl transition-all transform hover:-translate-y-1 relative group"
    >
      {/* Top bar with status pill */}
      <div className="flex justify-between items-center w-full mb-2">
        <button
          onClick={handleCycleStatus}
          className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${statusBadgeColors[status]} hover:opacity-80 transition-opacity`}
          title={language === 'vi' ? 'Bấm để đổi trạng thái ghi nhớ' : 'Click to cycle mastery status'}
        >
          {status}
        </button>

        <button
          onClick={(e) => handleSpeak(e, item.chinese)}
          className="p-1.5 rounded-full text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors"
          aria-label={`Pronounce ${item.chinese}`}
        >
          <VolumeUpIcon className="h-5 w-5" />
        </button>
      </div>

      {/* Main content flip area */}
      {!isFlipped ? (
        <div className="flex-1 flex flex-col items-center justify-center my-1">
          <p className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 tracking-wide">{item.chinese}</p>
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mt-1">{item.pinyin}</p>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center my-1 space-y-1">
          <p className="text-base font-bold text-gray-800 dark:text-gray-100">{mainText}</p>
          {secondaryText && <p className="text-xs text-gray-500 dark:text-gray-400">{secondaryText}</p>}
        </div>
      )}

      {/* Bottom hint */}
      <div className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-wider font-semibold">
        {isFlipped ? (language === 'vi' ? 'Chữ Hán' : 'Hanzi') : (language === 'vi' ? 'Lật mặt sau' : 'Flip to reveal')}
      </div>
    </div>
  );
};

export default VocabularyCard;
