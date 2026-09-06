import React, { useState, useMemo } from 'react';
import type { Lesson, VocabularyItem } from '../types';
import { useAppContext } from '../contexts/AppContext';
import { speak } from '../services/ttsService';
import { VolumeUpIcon, CheckCircleIcon, XIcon, SparklesIcon } from './icons/Icons';

interface ExerciseEngineProps {
  lesson: Lesson;
  onComplete?: (score: number, total: number) => void;
}

type QuestionType = 'multiple_choice' | 'matching' | 'sentence_ordering' | 'fill_in_blank';

interface Question {
  id: number;
  type: QuestionType;
  prompt: string;
  chineseContext?: string;
  pinyinContext?: string;
  audioText?: string;
  options?: string[];
  correctAnswer: string | string[];
  explanation: string;
  vocabTarget?: VocabularyItem;
}

export const ExerciseEngine: React.FC<ExerciseEngineProps> = ({ lesson, onComplete }) => {
  const { language, updateVocabStatus, recordQuizAttempt } = useAppContext();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswer, setUserAnswer] = useState<string | string[] | null>(null);
  const [selectedTokens, setSelectedTokens] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Generate dynamic interactive questions based on lesson vocabulary and grammar
  const questions: Question[] = useMemo(() => {
    const generated: Question[] = [];
    const vocab = lesson.vocabulary || [];
    if (vocab.length === 0) return [];

    // Helper to pick distractors
    const getDistractors = (target: VocabularyItem, key: 'vietnamese' | 'english' | 'pinyin' | 'chinese') => {
      const field = language === 'vi' ? 'vietnamese' : (key === 'vietnamese' ? (target.english ? 'english' : 'vietnamese') : key);
      const otherVocabs = vocab.filter(v => v.chinese !== target.chinese);
      const shuffled = [...otherVocabs].sort(() => 0.5 - Math.random());
      const dists = shuffled.slice(0, 3).map(v => (field === 'english' && v.english) ? v.english : (v as any)[field] || v.vietnamese);
      const correctVal = (field === 'english' && target.english) ? target.english : (target as any)[field] || target.vietnamese;
      return [...dists, correctVal].sort(() => 0.5 - Math.random());
    };

    vocab.forEach((item, idx) => {
      // 1. Multiple Choice: Chinese to Meaning
      const targetMeaning = language === 'vi' ? item.vietnamese : (item.english || item.vietnamese);
      generated.push({
        id: idx * 4 + 1,
        type: 'multiple_choice',
        prompt: language === 'vi' ? `Nghĩa của từ "${item.chinese}" (${item.pinyin}) là gì?` : `What is the meaning of "${item.chinese}" (${item.pinyin})?`,
        chineseContext: item.chinese,
        pinyinContext: item.pinyin,
        options: getDistractors(item, language === 'vi' ? 'vietnamese' : 'english'),
        correctAnswer: targetMeaning,
        explanation: `${item.chinese} (${item.pinyin}) = ${targetMeaning}`,
        vocabTarget: item,
      });

      // 2. Listening / Pinyin Recognition
      generated.push({
        id: idx * 4 + 2,
        type: 'multiple_choice',
        prompt: language === 'vi' ? 'Nghe phát âm và chọn chữ Hán đúng:' : 'Listen and select the correct Chinese character:',
        audioText: item.chinese,
        options: [...vocab.filter(v => v.chinese !== item.chinese).slice(0, 3).map(v => v.chinese), item.chinese].sort(() => 0.5 - Math.random()),
        correctAnswer: item.chinese,
        explanation: `${item.chinese} (${item.pinyin}) - ${targetMeaning}`,
        vocabTarget: item,
      });

      // 3. Fill in the Blank / Sentence Ordering if sentence context available
      const tokens = [item.chinese, item.pinyin, targetMeaning].sort(() => 0.5 - Math.random());
      generated.push({
        id: idx * 4 + 3,
        type: 'sentence_ordering',
        prompt: language === 'vi' ? `Ghép các thành phần tương ứng của từ "${item.chinese}"` : `Order/arrange key elements for "${item.chinese}"`,
        options: tokens,
        correctAnswer: [item.chinese, item.pinyin, targetMeaning].join(' '),
        explanation: `${item.chinese} | ${item.pinyin} | ${targetMeaning}`,
        vocabTarget: item,
      });
    });

    return generated.sort(() => 0.5 - Math.random()).slice(0, 8); // Pick up to 8 interactive items
  }, [lesson, language]);

  if (questions.length === 0) {
    return (
      <div className="p-6 text-center text-gray-500 dark:text-gray-400">
        {language === 'vi' ? 'Chưa có đủ từ vựng để tạo bài tập luyện tập cho bài học này.' : 'Not enough vocabulary to generate interactive exercises for this lesson.'}
      </div>
    );
  }

  const q = questions[currentIdx];

  const handleSelectOption = (opt: string) => {
    if (isSubmitted) return;
    setUserAnswer(opt);
  };

  const handleToggleToken = (token: string) => {
    if (isSubmitted) return;
    if (selectedTokens.includes(token)) {
      const next = selectedTokens.filter(t => t !== token);
      setSelectedTokens(next);
      setUserAnswer(next.join(' '));
    } else {
      const next = [...selectedTokens, token];
      setSelectedTokens(next);
      setUserAnswer(next.join(' '));
    }
  };

  const handleSubmit = () => {
    if (!userAnswer || isSubmitted) return;
    setIsSubmitted(true);

    let isCorrect = false;
    if (Array.isArray(q.correctAnswer)) {
      isCorrect = JSON.stringify(userAnswer) === JSON.stringify(q.correctAnswer);
    } else {
      isCorrect = (userAnswer as string).trim() === (q.correctAnswer as string).trim();
    }

    if (isCorrect) {
      setScore(prev => prev + 1);
      if (q.vocabTarget) {
        updateVocabStatus(q.vocabTarget.chinese, 'FAMILIAR', true);
      }
    } else {
      if (q.vocabTarget) {
        updateVocabStatus(q.vocabTarget.chinese, 'LEARNING', false);
      }
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setUserAnswer(null);
      setSelectedTokens([]);
      setIsSubmitted(false);
    } else {
      setIsFinished(true);
      const finalScore = score + (isCorrectCurrent() ? 1 : 0);
      recordQuizAttempt({
        lessonId: lesson.id,
        score: finalScore,
        totalQuestions: questions.length,
      });
      if (onComplete) {
        onComplete(finalScore, questions.length);
      }
    }
  };

  const isCorrectCurrent = () => {
    if (!userAnswer) return false;
    if (Array.isArray(q.correctAnswer)) {
      return JSON.stringify(userAnswer) === JSON.stringify(q.correctAnswer);
    }
    return (userAnswer as string).trim() === (q.correctAnswer as string).trim();
  };

  if (isFinished) {
    const percent = Math.round((score / questions.length) * 100);
    return (
      <div className="p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg text-center space-y-6 max-w-lg mx-auto">
        <div className="inline-flex p-4 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300">
          <SparklesIcon className="w-12 h-12" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          {language === 'vi' ? 'Hoàn thành bài luyện tập!' : 'Exercise Completed!'}
        </h3>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          {language === 'vi' ? `Bạn đã trả lời đúng ${score} / ${questions.length} câu (${percent}%).` : `You scored ${score} out of ${questions.length} (${percent}%).`}
        </p>
        <button
          onClick={() => {
            setCurrentIdx(0);
            setScore(0);
            setIsFinished(false);
            setUserAnswer(null);
            setSelectedTokens([]);
            setIsSubmitted(false);
          }}
          className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-md"
        >
          {language === 'vi' ? 'Luyện tập lại' : 'Practice Again'}
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md border dark:border-gray-700 space-y-6 max-w-2xl mx-auto">
      {/* Header / Progress bar */}
      <div className="flex justify-between items-center text-sm font-semibold text-gray-500 dark:text-gray-400">
        <span>{language === 'vi' ? `Câu ${currentIdx + 1} / ${questions.length}` : `Question ${currentIdx + 1} of ${questions.length}`}</span>
        <span>{score} {language === 'vi' ? 'đúng' : 'correct'}</span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
        <div
          className="bg-blue-600 h-2 transition-all duration-300"
          style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* Question Prompt */}
      <div className="space-y-3">
        <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          {q.prompt}
          {q.audioText && (
            <button
              onClick={() => speak(q.audioText!)}
              className="p-2 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-300 hover:scale-105 transition-transform"
              title="Listen"
            >
              <VolumeUpIcon className="w-5 h-5" />
            </button>
          )}
        </h4>
        {q.chineseContext && (
          <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg text-center">
            <span className="text-3xl font-extrabold text-blue-600 dark:text-blue-400 block">{q.chineseContext}</span>
            {q.pinyinContext && <span className="text-sm text-gray-500 dark:text-gray-400">{q.pinyinContext}</span>}
          </div>
        )}
      </div>

      {/* Answer options */}
      {q.type === 'sentence_ordering' ? (
        <div className="space-y-4">
          <div className="min-h-[50px] p-3 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg flex flex-wrap gap-2 items-center bg-gray-50 dark:bg-gray-900/50">
            {selectedTokens.length === 0 ? (
              <span className="text-gray-400 text-sm">{language === 'vi' ? 'Bấm các từ bên dưới để sắp xếp...' : 'Click words below to order...'}</span>
            ) : (
              selectedTokens.map((tok, i) => (
                <button
                  key={i}
                  onClick={() => handleToggleToken(tok)}
                  className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700"
                >
                  {tok}
                </button>
              ))
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {q.options?.map((tok, i) => (
              <button
                key={i}
                disabled={selectedTokens.includes(tok) || isSubmitted}
                onClick={() => handleToggleToken(tok)}
                className={`px-3 py-1.5 border rounded-md text-sm font-medium transition-all ${
                  selectedTokens.includes(tok)
                    ? 'opacity-40 border-gray-300 bg-gray-100 dark:bg-gray-800'
                    : 'border-gray-300 dark:border-gray-600 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400'
                }`}
              >
                {tok}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {q.options?.map((opt, i) => {
            let optionStyle = "border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-gray-700";
            if (userAnswer === opt) {
              optionStyle = "border-blue-600 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-semibold ring-2 ring-blue-500";
            }
            if (isSubmitted) {
              if (opt === q.correctAnswer) {
                optionStyle = "border-green-600 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 font-semibold";
              } else if (userAnswer === opt && opt !== q.correctAnswer) {
                optionStyle = "border-red-600 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 font-semibold";
              }
            }

            return (
              <button
                key={i}
                onClick={() => handleSelectOption(opt)}
                disabled={isSubmitted}
                className={`p-3 border-2 rounded-xl text-left transition-all text-sm sm:text-base flex justify-between items-center ${optionStyle}`}
              >
                <span>{opt}</span>
                {isSubmitted && opt === q.correctAnswer && <CheckCircleIcon className="w-5 h-5 text-green-600" />}
                {isSubmitted && userAnswer === opt && opt !== q.correctAnswer && <XIcon className="w-5 h-5 text-red-600" />}
              </button>
            );
          })}
        </div>
      )}

      {/* Explanation & Feedback */}
      {isSubmitted && (
        <div className={`p-4 rounded-lg border text-sm ${
          isCorrectCurrent()
            ? 'bg-green-50 dark:bg-green-900/20 border-green-300 text-green-800 dark:text-green-200'
            : 'bg-red-50 dark:bg-red-900/20 border-red-300 text-red-800 dark:text-red-200'
        }`}>
          <div className="font-bold mb-1">
            {isCorrectCurrent()
              ? (language === 'vi' ? ' Chính xác!' : ' Correct!')
              : (language === 'vi' ? ' Chưa chính xác!' : ' Incorrect!')}
          </div>
          <div>{q.explanation}</div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-end pt-2">
        {!isSubmitted ? (
          <button
            onClick={handleSubmit}
            disabled={!userAnswer}
            className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md"
          >
            {language === 'vi' ? 'Kiểm tra' : 'Submit'}
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="px-6 py-2.5 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors shadow-md"
          >
            {currentIdx < questions.length - 1
              ? (language === 'vi' ? 'Câu tiếp theo' : 'Next Question')
              : (language === 'vi' ? 'Xem kết quả' : 'View Results')}
          </button>
        )}
      </div>
    </div>
  );
};
