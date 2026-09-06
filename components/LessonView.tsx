import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext';
import VocabularyCard from './VocabularyCard';
import ViewHeader from './ViewHeader';
import Tabs from './Tabs';
import { TranslatedText, Lesson } from '../types';
import { SparklesIcon } from './icons/Icons';
import AIAssistant from './AIAssistant';
import { ExerciseEngine } from './ExerciseEngine';

interface LessonViewProps {
  lessonId: number;
}

function getLocalizedText(textObj: TranslatedText | { en: string[], vi: string[], zh: string[] } | { en: string | string[], vi: string | string[], zh: string | string[] }, language: 'en' | 'vi'): any {
    if (textObj && typeof textObj === 'object' && language in textObj) {
        return (textObj as any)[language];
    }
    return (textObj as any)?.en;
}

const LessonView: React.FC<LessonViewProps> = ({ lessonId }) => {
    const { findLesson, language, isLessonCompleted, toggleLessonComplete, apiKeyStatus, toggleSidebar } = useAppContext();
    const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);
    const lesson = findLesson(lessonId);

    if (!lesson) {
        return <div className="p-8 text-center text-red-500">Lesson not found!</div>;
    }
    
    const lessonTitle = getLocalizedText(lesson.title, language);

    const t = {
        vi: { aiAssistant: 'Trợ lý AI' },
        en: { aiAssistant: 'AI Assistant' },
    }[language];

    const aimsContent = (
      <div className="prose dark:prose-invert max-w-none">
        <ul className="list-disc pl-5 space-y-2">
            {lesson.aims[language].map((aim, index) => <li key={index}>{aim}</li>)}
        </ul>
      </div>
    );
    
    const vocabularyContent = (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {lesson.vocabulary.map((item, index) => (
                <VocabularyCard key={index} item={item} />
            ))}
        </div>
    );
    
    const grammarContent = (
      <div className="space-y-6">
        {lesson.grammar.map((point, index) => (
          <div key={index} className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg border dark:border-gray-700">
            <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2">{getLocalizedText(point.title, language)}</h4>
            <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300">
              {point.explanation[language].map((line, i) => <p key={i}>{line}</p>)}
            </div>
          </div>
        ))}
      </div>
    );
    
    const activitiesContent = (
      <div className="space-y-4">
        {lesson.activities.map((activity, index) => (
          <div key={index} className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg border dark:border-gray-700">
            <h4 className="text-md font-semibold text-gray-800 dark:text-gray-100 mb-2 capitalize">{activity.type}</h4>
            <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300">
              {Array.isArray(activity.description[language]) 
                ? (
                  <ul className="list-disc pl-5">
                    {(activity.description[language] as string[]).map((desc, i) => <li key={i}>{desc}</li>)}
                  </ul>
                )
                : <p>{getLocalizedText(activity.description, language)}</p>
              }
            </div>
          </div>
        ))}
      </div>
    );

    const exerciseContent = (
      <ExerciseEngine lesson={lesson} />
    );

    const tabs = [
        { label: language === 'vi' ? 'Mục tiêu' : 'Aims', content: aimsContent },
        { label: language === 'vi' ? 'Từ vựng' : 'Vocabulary', content: vocabularyContent },
        { label: language === 'vi' ? 'Ngữ pháp' : 'Grammar', content: grammarContent },
        { label: language === 'vi' ? 'Luyện tập & Quiz' : 'Practice & Quiz', content: exerciseContent },
        { label: language === 'vi' ? 'Hoạt động' : 'Activities', content: activitiesContent },
    ];
    
    return (
        <div className="p-4 sm:p-6 lg:p-8">
             <ViewHeader 
                title={lessonTitle}
                subtitle={lesson.title.zh}
                onMenuClick={toggleSidebar}
            >
                {apiKeyStatus === 'valid' && (
                    <button
                        onClick={() => setIsAIAssistantOpen(true)}
                        className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                        title={t.aiAssistant}
                    >
                        <SparklesIcon className="h-5 w-5" />
                        <span className="hidden sm:inline">{t.aiAssistant}</span>
                    </button>
                )}
             </ViewHeader>

            <div className="max-w-7xl mx-auto mt-6">
                <Tabs tabs={tabs} />
                
                <div className="mt-8 text-center">
                    <button
                        onClick={() => toggleLessonComplete(lesson.id)}
                        className={`px-6 py-2 rounded-md font-semibold transition-colors ${
                            isLessonCompleted(lesson.id)
                                ? 'bg-green-600 text-white hover:bg-green-700'
                                : 'bg-blue-600 text-white hover:bg-blue-700'
                        }`}
                    >
                        {isLessonCompleted(lesson.id) 
                            ? (language === 'vi' ? 'Đánh dấu là chưa hoàn thành' : 'Mark as Incomplete')
                            : (language === 'vi' ? 'Đánh dấu là hoàn thành' : 'Mark as Complete')
                        }
                    </button>
                </div>
            </div>

            {isAIAssistantOpen && lesson && (
                <AIAssistant lesson={lesson} onClose={() => setIsAIAssistantOpen(false)} />
            )}
        </div>
    );
};

export default LessonView;
