import React, { useState, useEffect, useRef } from 'react';
import type { Content } from '@google/genai';
import { useAppContext } from '../contexts/AppContext';
import type { Lesson } from '../types';
import { XIcon, VolumeUpIcon, SparklesIcon, CheckCircleIcon } from './icons/Icons';
import { speak } from '../services/ttsService';
import { generateChatResponse } from '../services/geminiService';

type AIMode = 'general' | 'grammar_fix' | 'speaking' | 'reaction';

const ParsedMessage: React.FC<{ text: string }> = ({ text }) => {
    const parts = text.split(/(<zh>.*?<\/zh>)/g).filter(part => part);

    const handleSpeak = (chineseText: string) => {
        speak(chineseText, 'zh-CN');
    };

    return (
        <p>
            {parts.map((part, index) => {
                const zhMatch = part.match(/<zh>(.*?)<\/zh>/);
                if (zhMatch) {
                    const chineseText = zhMatch[1];
                    return (
                        <span key={index} className="inline-flex items-center gap-1">
                            <b className="text-blue-600 dark:text-blue-400 font-bold">{chineseText}</b>
                            <button
                                onClick={() => handleSpeak(chineseText)}
                                className="p-1 rounded-full text-gray-500 dark:text-gray-400 hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
                                aria-label={`Pronounce ${chineseText}`}
                            >
                                <VolumeUpIcon className="h-4 w-4" />
                            </button>
                        </span>
                    );
                }
                return <span key={index}>{part}</span>;
            })}
        </p>
    );
};

interface AIAssistantProps {
    lesson: Lesson;
    onClose: () => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ lesson, onClose }) => {
    const { language } = useAppContext();
    const [history, setHistory] = useState<Content[]>([]);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [mode, setMode] = useState<AIMode>('general');
    const chatContainerRef = useRef<HTMLDivElement>(null);

    const translations = {
        vi: {
            title: "Trợ lý AI Học Tiếng Trung",
            placeholder: "Nhập tin nhắn hoặc câu tiếng Trung...",
            send: "Gửi",
            initialGreeting: "Xin chào! Tôi là Trợ lý AI tiếng Trung của bạn. Hãy chọn chế độ học bên trên để bắt đầu!",
            modeGeneral: "Giải thích & Hỏi đáp",
            modeGrammar: "Sửa Lỗi Ngữ Pháp",
            modeSpeaking: "Luyện Hội thoại",
            modeReaction: "Phản xạ Tình huống",
        },
        en: {
            title: "AI Mandarin Learning Assistant",
            placeholder: "Type a message or Chinese sentence...",
            send: "Send",
            initialGreeting: "Hello! I am your AI Mandarin tutor. Select a mode above to start practicing!",
            modeGeneral: "General QA",
            modeGrammar: "Grammar Correction",
            modeSpeaking: "Roleplay Conversation",
            modeReaction: "Reaction Training",
        }
    };
    const t = translations[language];

    const getSystemInstruction = () => {
        const lessonContent = `
            Lesson Title: ${lesson.title[language]}
            Vocabulary: ${lesson.vocabulary.map(v => `${v.chinese} (${v.pinyin}): ${language === 'vi' ? v.vietnamese : v.english}`).join(', ')}
            Grammar: ${lesson.grammar.map(g => `${g.title[language]}: ${g.explanation[language].join(' ')}`).join('; ')}
        `;

        let modePrompt = "";
        if (mode === 'grammar_fix') {
            modePrompt = `Focus strictly on Grammar Correction. Whenever the user submits a sentence in Chinese, evaluate its correctness, point out any errors, explain clearly in ${language === 'vi' ? 'Vietnamese' : 'English'}, and provide a natural corrected version wrapped in <zh> tags.`;
        } else if (mode === 'speaking') {
            modePrompt = `Engage in a friendly Chinese dialogue based on the lesson topic. Keep your sentences appropriate for HSK level. Always include pinyin and translation.`;
        } else if (mode === 'reaction') {
            modePrompt = `Give the user a realistic scenario in ${language === 'vi' ? 'Vietnamese' : 'English'} and ask them to respond in Chinese using lesson vocabulary.`;
        } else {
            modePrompt = `Answer questions clearly, create examples with lesson vocabulary, and give constructive feedback.`;
        }

        return `You are an expert Mandarin Chinese tutor. Student is studying:
        ${lessonContent}
        Mode instruction: ${modePrompt}
        - Language of instruction: ${language === 'vi' ? 'Vietnamese' : 'English'}.
        - ALWAYS wrap Chinese text in <zh> tags, like <zh>你好</zh>.
        - Provide pinyin and translation in parentheses after <zh> tags.
        `;
    };

    useEffect(() => {
        setHistory([{ role: 'model', parts: [{ text: t.initialGreeting }] }]);
    }, [lesson, language, mode]);

    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [history]);

    const handleSend = async () => {
        if (!userInput.trim() || isLoading) return;

        const userMessage: Content = { role: 'user', parts: [{ text: userInput }] };
        const currentHistory = [...history, userMessage];
        setHistory(currentHistory);
        setUserInput('');
        setIsLoading(true);

        try {
            const responseText = await generateChatResponse(currentHistory, getSystemInstruction());
            const modelMessage: Content = { role: 'model', parts: [{ text: responseText }] };
            setHistory([...currentHistory, modelMessage]);
        } catch (error) {
            console.error("AI Assistant Error:", error);
            const errorMessage: Content = { role: 'model', parts: [{ text: 'Sorry, I encountered an error. Please try again.' }] };
            setHistory([...currentHistory, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl h-[85vh] flex flex-col overflow-hidden">
                <header className="flex flex-col p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/80">
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                            <SparklesIcon className="h-6 w-6 text-blue-500" />
                            <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100">{t.title}</h2>
                        </div>
                        <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700" aria-label="Close">
                            <XIcon className="h-5 w-5" />
                        </button>
                    </div>

                    {/* Tutor Modes */}
                    <div className="flex flex-wrap gap-2">
                        {[
                            { key: 'general', label: t.modeGeneral },
                            { key: 'grammar_fix', label: t.modeGrammar },
                            { key: 'speaking', label: t.modeSpeaking },
                            { key: 'reaction', label: t.modeReaction },
                        ].map((m) => (
                            <button
                                key={m.key}
                                onClick={() => setMode(m.key as AIMode)}
                                className={`px-3 py-1 text-xs font-semibold rounded-full border transition-colors ${
                                    mode === m.key
                                        ? 'bg-blue-600 text-white border-blue-600'
                                        : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-gray-100'
                                }`}
                            >
                                {m.label}
                            </button>
                        ))}
                    </div>
                </header>

                <div ref={chatContainerRef} className="flex-1 p-4 space-y-4 overflow-y-auto">
                    {history.map((item, index) => (
                        <div key={index} className={`flex items-start gap-3 ${item.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {item.role === 'model' && (
                                <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
                                    <SparklesIcon className="h-5 w-5" />
                                </div>
                            )}
                            <div className={`py-2 px-4 rounded-2xl max-w-lg ${item.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100'}`}>
                                <div className="prose dark:prose-invert max-w-none text-sm leading-relaxed">
                                   <ParsedMessage text={item.parts[0].text || ''} />
                                </div>
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex items-start gap-3 justify-start">
                             <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white"><SparklesIcon className="h-5 w-5" /></div>
                            <div className="py-2 px-4 rounded-2xl bg-gray-100 dark:bg-gray-700">
                                <div className="flex items-center space-x-1.5 h-6">
                                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex space-x-2">
                        <input
                            type="text"
                            value={userInput}
                            onChange={(e) => setUserInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            placeholder={t.placeholder}
                            className="flex-1 p-3 border border-gray-300 dark:border-gray-600 rounded-full dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            disabled={isLoading}
                        />
                        <button
                            onClick={handleSend}
                            disabled={isLoading || !userInput.trim()}
                            className="px-6 py-2 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed transition-colors"
                        >
                            {t.send}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AIAssistant;
