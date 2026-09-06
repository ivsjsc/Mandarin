import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { BookOpenIcon, CheckCircleIcon, ChevronRightIcon, CogIcon, XIcon, InformationCircleIcon, RefreshIcon } from './icons/Icons';
import type { Lesson, Unit, HSKLevel, TranslatedText, View } from '../types';

interface SidebarProps {
  currentView: View;
  onSetView: (view: View) => void;
  isOpen: boolean;
  onClose: () => void;
}

function getLocalizedText(textObj: TranslatedText, language: 'en' | 'vi'): string {
    return textObj[language] || textObj.en;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onSetView, isOpen, onClose }) => {
    const { curriculum, language, selectLesson, selectedLessonId, isLessonCompleted } = useAppContext();
    const [openLevels, setOpenLevels] = useState<{ [key: number]: boolean }>({ 1: true });

    const toggleLevel = (level: number) => {
        setOpenLevels(prev => ({ ...prev, [level]: !prev[level] }));
    };

    const handleLessonClick = (lesson: Lesson) => {
        selectLesson(lesson.id);
        onSetView('learn');
    };

    const NavItem: React.FC<{
        icon: React.ReactNode;
        label: string;
        isActive: boolean;
        onClick: () => void;
        disabled?: boolean;
    }> = ({ icon, label, isActive, onClick, disabled }) => (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`w-full flex items-center px-4 py-2.5 text-sm font-medium rounded-md transition-colors ${
                isActive
                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
            {icon}
            <span className="ml-3">{label}</span>
        </button>
    );

    return (
        <>
            <div className={`fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden ${isOpen ? 'block' : 'hidden'}`} onClick={onClose}></div>
            <aside className={`bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col w-72 min-w-[18rem] transition-transform transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 fixed md:static h-full z-40`}>
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                    <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">{getLocalizedText(curriculum.title, language)}</h1>
                    <button onClick={onClose} className="md:hidden text-gray-500 hover:text-gray-700">
                      <XIcon className="h-6 w-6" />
                    </button>
                </div>

                <nav className="flex-1 overflow-y-auto p-4 space-y-4">
                    <div className="space-y-1">
                        <NavItem
                            icon={<BookOpenIcon />}
                            label={language === 'vi' ? 'Học tập' : 'Learn'}
                            isActive={currentView === 'learn'}
                            onClick={() => {
                                selectLesson(null);
                                onSetView('learn');
                            }}
                        />
                        <NavItem
                            icon={<RefreshIcon className="h-5 w-5" />}
                            label={language === 'vi' ? 'Ôn tập SRS' : 'SRS Review'}
                            isActive={currentView === 'review'}
                            onClick={() => {
                                onSetView('review');
                            }}
                        />
                    </div>
                    
                    <div className="border-t border-gray-200 dark:border-gray-700"></div>

                    <div className="space-y-2">
                        {curriculum.levels.map((level: HSKLevel) => (
                            <div key={level.level}>
                                <button onClick={() => toggleLevel(level.level)} className="w-full flex justify-between items-center p-2 text-left text-lg font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md">
                                    <span>{getLocalizedText(level.title, language)}</span>
                                    <ChevronRightIcon />
                                </button>
                                {openLevels[level.level] && (
                                    <div className="pl-4 mt-1 space-y-1">
                                        {level.units.map((unit: Unit) => (
                                            <div key={unit.id}>
                                                <h4 className="font-semibold my-2 text-gray-500 dark:text-gray-400 text-sm">{getLocalizedText(unit.title, language)}</h4>
                                                {unit.lessons.map((lesson: Lesson) => (
                                                    <a
                                                        key={lesson.id}
                                                        href="#"
                                                        onClick={(e) => { e.preventDefault(); handleLessonClick(lesson); }}
                                                        className={`flex items-center p-2 text-sm rounded-md transition-colors ${
                                                            selectedLessonId === lesson.id && currentView === 'learn'
                                                                ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300'
                                                                : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                                                        }`}
                                                    >
                                                        <span className="flex-1">{getLocalizedText(lesson.title, language)}</span>
                                                        {isLessonCompleted(lesson.id) && <CheckCircleIcon className="h-5 w-5 text-green-500" />}
                                                    </a>
                                                ))}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </nav>

                <div className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
                     <NavItem
                        icon={<InformationCircleIcon className="h-5 w-5" />}
                        label={language === 'vi' ? 'Hướng dẫn sử dụng' : 'How to Use'}
                        isActive={currentView === 'guide'}
                        onClick={() => onSetView('guide')}
                    />
                     <NavItem
                        icon={<CogIcon className="h-5 w-5" />}
                        label={language === 'vi' ? 'Cài đặt' : 'Settings'}
                        isActive={currentView === 'settings'}
                        onClick={() => onSetView('settings')}
                    />
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
