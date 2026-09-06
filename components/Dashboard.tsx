import React from 'react';
import { useAppContext } from '../contexts/AppContext';
import { MenuIcon, SparklesIcon, CheckCircleIcon, BookOpenIcon } from './icons/Icons';

const translations = {
    vi: {
        welcome: "Chào mừng trở lại!",
        description: "Tiếp tục hành trình chinh phục Mandarin HSK1 - HSK4 của bạn hôm nay.",
        progress: "Tổng quan Tiến độ Học tập",
        lessonsCompleted: "bài học đã hoàn thành",
        openMenu: "Mở menu",
        streakTitle: "Chuỗi ngày học (Streak)",
        streakDays: "ngày liên tiếp",
        vocabMastery: "Từ vựng đã thuộc",
        words: "từ",
        hskBreakdown: "Tiến độ theo Cấp độ HSK",
        nextLesson: "Bài học tiếp theo đề xuất",
        startLesson: "Học ngay",
    },
    en: {
        welcome: "Welcome Back!",
        description: "Continue your Mandarin HSK1 - HSK4 mastery journey today.",
        progress: "Overall Learning Progress",
        lessonsCompleted: "lessons completed",
        openMenu: "Open menu",
        streakTitle: "Learning Streak",
        streakDays: "days streak",
        vocabMastery: "Mastered Words",
        words: "words",
        hskBreakdown: "Progress by HSK Level",
        nextLesson: "Recommended Next Lesson",
        startLesson: "Start Lesson",
    }
};

const Dashboard: React.FC<{ onMenuClick: () => void }> = ({ onMenuClick }) => {
    const { language, completedLessons, curriculum, streak, vocabularyProgress, selectLesson } = useAppContext();
    const t = translations[language];

    const totalLessons = curriculum.levels.reduce((total, level) => 
        total + level.units.reduce((unitTotal, unit) => unitTotal + unit.lessons.length, 0), 
    0);

    const progressPercentage = totalLessons > 0 ? (completedLessons.length / totalLessons) * 100 : 0;

    const masteredCount = Object.values(vocabularyProgress).filter(v => v.status === 'MASTERED').length;

    // Find next uncompleted lesson
    let nextUncompletedLesson: { id: number; title: string; levelTitle: string } | null = null;
    for (const level of curriculum.levels) {
        for (const unit of level.units) {
            for (const lesson of unit.lessons) {
                if (!completedLessons.includes(lesson.id)) {
                    nextUncompletedLesson = {
                        id: lesson.id,
                        title: lesson.title[language] || lesson.title.en,
                        levelTitle: level.title[language] || level.title.en,
                    };
                    break;
                }
            }
            if (nextUncompletedLesson) break;
        }
        if (nextUncompletedLesson) break;
    }

    return (
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8">
            <header className="flex items-center justify-between">
                <div className="flex items-center">
                    <button
                        onClick={onMenuClick}
                        className="p-2 mr-4 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 md:hidden"
                        aria-label={t.openMenu}
                    >
                        <MenuIcon />
                    </button>
                    <div>
                        <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-gray-50">{t.welcome}</h2>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">{t.description}</p>
                    </div>
                </div>
            </header>

            {/* Quick Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-amber-500 to-orange-600 text-white p-6 rounded-2xl shadow-lg flex items-center justify-between">
                    <div>
                        <p className="text-sm font-semibold opacity-90 uppercase tracking-wider">{t.streakTitle}</p>
                        <h3 className="text-3xl font-black mt-1">{streak} {t.streakDays}</h3>
                    </div>
                    <div className="p-3 bg-white/20 rounded-full">
                        <SparklesIcon className="w-8 h-8 text-white" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-6 rounded-2xl shadow-lg flex items-center justify-between">
                    <div>
                        <p className="text-sm font-semibold opacity-90 uppercase tracking-wider">{t.progress}</p>
                        <h3 className="text-3xl font-black mt-1">{completedLessons.length} / {totalLessons}</h3>
                        <p className="text-xs opacity-80 mt-1">{Math.round(progressPercentage)}% completed</p>
                    </div>
                    <div className="p-3 bg-white/20 rounded-full">
                        <CheckCircleIcon className="w-8 h-8 text-white" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-emerald-500 to-teal-700 text-white p-6 rounded-2xl shadow-lg flex items-center justify-between">
                    <div>
                        <p className="text-sm font-semibold opacity-90 uppercase tracking-wider">{t.vocabMastery}</p>
                        <h3 className="text-3xl font-black mt-1">{masteredCount} {t.words}</h3>
                    </div>
                    <div className="p-3 bg-white/20 rounded-full">
                        <BookOpenIcon className="w-8 h-8 text-white" />
                    </div>
                </div>
            </div>

            {/* Recommended Next Lesson Banner */}
            {nextUncompletedLesson && (
                <div className="bg-blue-50 dark:bg-gray-800 border-2 border-blue-200 dark:border-blue-900 p-6 rounded-2xl shadow-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider block mb-1">
                            {t.nextLesson} • {nextUncompletedLesson.levelTitle}
                        </span>
                        <h4 className="text-xl font-bold text-gray-900 dark:text-gray-100">{nextUncompletedLesson.title}</h4>
                    </div>
                    <button
                        onClick={() => selectLesson(nextUncompletedLesson!.id)}
                        className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg"
                    >
                        {t.startLesson}
                    </button>
                </div>
            )}

            {/* HSK Level Breakdown */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md border dark:border-gray-700 space-y-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">{t.hskBreakdown}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {curriculum.levels.map((level) => {
                        const levelLessons = level.units.flatMap(u => u.lessons);
                        const levelCompleted = levelLessons.filter(l => completedLessons.includes(l.id)).length;
                        const levelPct = levelLessons.length > 0 ? Math.round((levelCompleted / levelLessons.length) * 100) : 0;

                        return (
                            <div key={level.level} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl space-y-2 border dark:border-gray-600">
                                <div className="flex justify-between items-center font-semibold">
                                    <span className="text-gray-800 dark:text-gray-100">{level.title[language] || level.title.en}</span>
                                    <span className="text-sm text-blue-600 dark:text-blue-400">{levelCompleted} / {levelLessons.length} ({levelPct}%)</span>
                                </div>
                                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-3 overflow-hidden">
                                    <div className="bg-blue-600 h-3 rounded-full transition-all duration-300" style={{ width: `${levelPct}%` }} />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
