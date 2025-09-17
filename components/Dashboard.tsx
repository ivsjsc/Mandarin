import React from 'react';
import { useAppContext } from '../contexts/AppContext';
import { MenuIcon } from './icons/Icons';

const translations = {
    vi: {
        welcome: "Chào mừng trở lại!",
        description: "Chọn một bài học từ thanh bên để tiếp tục hành trình học tiếng Quan thoại của bạn.",
        progress: "Tiến độ của bạn",
        lessonsCompleted: "bài học đã hoàn thành",
        openMenu: "Mở menu"
    },
    en: {
        welcome: "Welcome Back!",
        description: "Select a lesson from the sidebar to continue your Mandarin learning journey.",
        progress: "Your Progress",
        lessonsCompleted: "lessons completed",
        openMenu: "Open menu"
    }
};

const Dashboard: React.FC<{ onMenuClick: () => void }> = ({ onMenuClick }) => {
    const { language, completedLessons, curriculum } = useAppContext();
    const t = translations[language];

    const totalLessons = curriculum.levels.reduce((total, level) => 
        total + level.units.reduce((unitTotal, unit) => unitTotal + unit.lessons.length, 0), 
    0);

    const progressPercentage = totalLessons > 0 ? (completedLessons.length / totalLessons) * 100 : 0;

    return (
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
            <header className="flex items-center mb-6">
                <button
                    onClick={onMenuClick}
                    className="p-2 mr-4 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 md:hidden"
                    aria-label={t.openMenu}
                >
                    <MenuIcon />
                </button>
                <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50">{t.welcome}</h2>
                    <p className="text-gray-600 dark:text-gray-400">{t.description}</p>
                </div>
            </header>

            <div className="bg-white dark:bg-gray-800/50 p-6 rounded-lg shadow-md border dark:border-gray-700">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4">{t.progress}</h3>
                <div className="space-y-4">
                    <div>
                        <div className="flex justify-between mb-1">
                            <span className="text-base font-medium text-blue-700 dark:text-blue-400">{`${completedLessons.length} / ${totalLessons} ${t.lessonsCompleted}`}</span>
                            <span className="text-sm font-medium text-blue-700 dark:text-blue-400">{Math.round(progressPercentage)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                            <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
