import React, { useState, useMemo } from 'react';
import { useAppContext } from '../contexts/AppContext';
import ViewHeader from './ViewHeader';
import VocabularyCard from './VocabularyCard';
import type { VocabularyItem } from '../types';
import { SparklesIcon, VolumeUpIcon, CheckCircleIcon, RefreshIcon } from './icons/Icons';
import { speak } from '../services/ttsService';

export const ReviewView: React.FC = () => {
  const { curriculum, vocabularyProgress, updateVocabStatus, language, toggleSidebar } = useAppContext();
  const [activeTab, setActiveTab] = useState<'flashcards' | 'all'>('flashcards');
  const [currentCardIdx, setCurrentCardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Extract all unique vocabulary from curriculum
  const allVocab: VocabularyItem[] = useMemo(() => {
    const list: VocabularyItem[] = [];
    const seen = new Set<string>();
    curriculum.levels.forEach(level => {
      level.units.forEach(unit => {
        unit.lessons.forEach(lesson => {
          lesson.vocabulary.forEach(v => {
            if (!seen.has(v.chinese)) {
              seen.add(v.chinese);
              list.push(v);
            }
          });
        });
      });
    });
    return list;
  }, [curriculum]);

  // Words that need review (LEARNING or FAMILIAR or NEW)
  const reviewWords = useMemo(() => {
    return allVocab.filter(v => {
      const status = vocabularyProgress[v.chinese]?.status || 'NEW';
      return status === 'LEARNING' || status === 'FAMILIAR' || status === 'NEW';
    });
  }, [allVocab, vocabularyProgress]);

  const currentWord = reviewWords[currentCardIdx] || reviewWords[0];

  const handleKnow = () => {
    if (!currentWord) return;
    updateVocabStatus(currentWord.chinese, 'MASTERED', true);
    setIsFlipped(false);
    if (currentCardIdx < reviewWords.length - 1) {
      setCurrentCardIdx(prev => prev + 1);
    }
  };

  const handleNeedPractice = () => {
    if (!currentWord) return;
    updateVocabStatus(currentWord.chinese, 'LEARNING', false);
    setIsFlipped(false);
    if (currentCardIdx < reviewWords.length - 1) {
      setCurrentCardIdx(prev => prev + 1);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <ViewHeader
        title={language === 'vi' ? 'Ôn tập Từ vựng (SRS)' : 'Vocabulary Review (SRS)'}
        subtitle={language === 'vi' ? 'Hệ thống lặp lại ngắt quãng củng cố trí nhớ dài hạn' : 'Spaced Repetition System for long-term memory'}
        onMenuClick={toggleSidebar}
      />

      {/* Tabs for Flashcards vs All Vocabulary */}
      <div className="flex border-b border-gray-200 dark:border-gray-700 my-6">
        <button
          onClick={() => setActiveTab('flashcards')}
          className={`py-2 px-4 font-semibold text-sm border-b-2 transition-colors ${
            activeTab === 'flashcards'
              ? 'border-blue-600 text-blue-600 dark:text-blue-400'
              : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700'
          }`}
        >
          {language === 'vi' ? `Flashcards Ôn tập (${reviewWords.length})` : `Review Flashcards (${reviewWords.length})`}
        </button>
        <button
          onClick={() => setActiveTab('all')}
          className={`py-2 px-4 font-semibold text-sm border-b-2 transition-colors ${
            activeTab === 'all'
              ? 'border-blue-600 text-blue-600 dark:text-blue-400'
              : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700'
          }`}
        >
          {language === 'vi' ? `Tất cả từ vựng (${allVocab.length})` : `All Vocabulary (${allVocab.length})`}
        </button>
      </div>

      {activeTab === 'flashcards' ? (
        reviewWords.length === 0 ? (
          <div className="p-12 text-center bg-white dark:bg-gray-800 rounded-xl shadow-md space-y-4 max-w-lg mx-auto">
            <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              {language === 'vi' ? 'Tuyệt vời! Bạn đã thuộc hết từ vựng cần ôn tập.' : 'Awesome! You have mastered all review words.'}
            </h3>
          </div>
        ) : (
          <div className="max-w-md mx-auto space-y-6">
            <div className="text-center text-sm font-semibold text-gray-500 dark:text-gray-400">
              {language === 'vi' ? `Từ ${currentCardIdx + 1} / ${reviewWords.length}` : `Word ${currentCardIdx + 1} of ${reviewWords.length}`}
            </div>

            {/* Flashcard Component */}
            <div
              onClick={() => setIsFlipped(prev => !prev)}
              className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 flex flex-col items-center justify-center text-center min-h-[260px] cursor-pointer hover:shadow-2xl transition-all transform hover:-translate-y-1 relative"
            >
              <button
                onClick={(e) => { e.stopPropagation(); speak(currentWord.chinese); }}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-blue-50 dark:bg-gray-700 text-blue-600 dark:text-blue-400 hover:scale-110 transition-transform"
              >
                <VolumeUpIcon className="w-6 h-6" />
              </button>

              {!isFlipped ? (
                <div className="space-y-3">
                  <p className="text-5xl font-black text-gray-900 dark:text-gray-50">{currentWord.chinese}</p>
                  <p className="text-xl font-medium text-blue-600 dark:text-blue-400">{currentWord.pinyin}</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {language === 'vi' ? currentWord.vietnamese : (currentWord.english || currentWord.vietnamese)}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{currentWord.chinese} ({currentWord.pinyin})</p>
                </div>
              )}

              <p className="absolute bottom-4 text-xs font-semibold text-gray-400 uppercase tracking-widest">
                {isFlipped ? (language === 'vi' ? 'Chữ Hán' : 'Hanzi') : (language === 'vi' ? 'Lật để xem nghĩa' : 'Tap to reveal meaning')}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleNeedPractice}
                className="flex-1 py-3 px-4 bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 rounded-xl font-bold hover:bg-red-200 dark:hover:bg-red-900/60 transition-colors"
              >
                {language === 'vi' ? 'Cần luyện thêm' : 'Need Practice'}
              </button>
              <button
                onClick={handleKnow}
                className="flex-1 py-3 px-4 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-colors shadow-lg"
              >
                {language === 'vi' ? 'Đã thuộc' : 'Mastered'}
              </button>
            </div>
          </div>
        )
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {allVocab.map((item, idx) => (
            <VocabularyCard key={idx} item={item} />
          ))}
        </div>
      )}
    </div>
  );
};
