import React, { useState, useEffect, useRef } from 'react';
import type { Content } from '@google/genai';
import { useAppContext } from '../contexts/AppContext';
import type { Lesson } from '../types';
import { XIcon, VolumeUpIcon, SparklesIcon } from './icons/Icons';
import { speak } from '../services/ttsService';
import { generateChatResponse } from '../services/geminiService';

// This component parses the AI's response to find Chinese text wrapped in <zh> tags,
// renders it distinctively, and adds a button to trigger text-to-speech.
const ParsedMessage: React.FC<{ text: string }> = ({ text }) => {
    // Split the message by the <zh> tags to separate Chinese from other text.
    const parts = text.split(/(<zh>.*?<\/zh>)/g).filter(part => part);

    const handleSpeak = (chineseText: string) => {
        // Use the ttsService to pronounce the Chinese text.
        speak(chineseText, 'zh-CN');
    };

    return (
        <p>
            {parts.map((part, index) => {
                const zhMatch = part.match(/<zh>(.*?)<\/zh>/);
                if (zhMatch) {
                    const chineseText = zhMatch[1];
                    // Render Chinese text with a pronunciation button.
                    return (
                        <span key={index} className="inline-flex items-center gap-1">
                            <b className="text-blue-600 dark:text-blue-400 font-medium">{chineseText}</b>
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
                // Render non-Chinese text normally.
                return <span key={index}>{part}</span>;
            })}
        </p>
    );
};

// Main AI Assistant component
interface AIAssistantProps {
    lesson: Lesson;
    onClose: () => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ lesson, onClose }) => {
    const { language } = useAppContext();
    const [history, setHistory] = useState<Content[]>([]);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatContainerRef = useRef<HTMLDivElement>(null);

    const translations = {
        vi: {
            title: "Trợ lý AI",
            placeholder: "Hỏi bất cứ điều gì về bài học này...",
            send: "Gửi",
            initialGreeting: "Xin chào! Tôi có thể giúp gì cho bạn với bài học này?",
        },
        en: {
            title: "AI Assistant",
            placeholder: "Ask anything about this lesson...",
            send: "Send",
            initialGreeting: "Hello! How can I help you with this lesson?",
        }
    };
    const t = translations[language];

    // Creates the system instruction for the AI, providing context from the current lesson.
    const getSystemInstruction = () => {
        const lessonContent = `
            Lesson Title: ${lesson.title[language]}
            Vocabulary: ${lesson.vocabulary.map(v => `${v.chinese} (${v.pinyin}): ${language === 'vi' ? v.vietnamese : v.english}`).join(', ')}
            Grammar: ${lesson.grammar.map(g => `${g.title[language]}: ${g.explanation[language].join(' ')}`).join('; ')}
        `;

        return `You are a friendly and encouraging Mandarin Chinese tutor. Your student is studying a lesson with the following content:
        ${lessonContent}
        Your primary goal is to help the student understand and practice this specific lesson material.
        - Answer questions clearly and concisely.
        - Create relevant examples using the lesson's vocabulary and grammar.
        - Ask practice questions related to the lesson.
        - Respond in the user's UI language: ${language === 'vi' ? 'Vietnamese' : 'English'}.
        - When you include Chinese text, ALWAYS wrap it in <zh> tags, like <zh>你好</zh>. This is crucial.
        - After the Chinese text in <zh> tags, provide the pinyin and the translation in parentheses. Example: <zh>你好</zh> (nǐ hǎo - hello).
        `;
    };

    // Initialize the chat with a greeting from the AI.
    useEffect(() => {
        setHistory([{ role: 'model', parts: [{ text: t.initialGreeting }] }]);
    }, [lesson, language]);

    // Auto-scroll to the latest message.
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
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl h-[80vh] flex flex-col">
                <header className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center space-x-2">
                         <SparklesIcon className="h-6 w-6 text-blue-500" />
                        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">{t.title}</h2>
                    </div>
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700" aria-label="Close">
                        <XIcon className="h-5 w-5" />
                    </button>
                </header>

                <div ref={chatContainerRef} className="flex-1 p-4 space-y-4 overflow-y-auto">
                    {history.map((item, index) => (
                        <div key={index} className={`flex items-start gap-3 ${item.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {item.role === 'model' && <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white"><SparklesIcon className="h-5 w-5" /></div>}
                            <div className={`py-2 px-4 rounded-xl max-w-lg ${item.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100'}`}>
                                <div className="prose dark:prose-invert max-w-none text-sm leading-relaxed">
                                   <ParsedMessage text={item.parts[0].text || ''} />
                                </div>
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex items-start gap-3 justify-start">
                             <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white"><SparklesIcon className="h-5 w-5" /></div>
                            <div className="py-2 px-4 rounded-xl bg-gray-100 dark:bg-gray-700">
                                <div className="flex items-center space-x-1.5 h-6">
                                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse-fast"></div>
                                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse-medium" style={{animationDelay: '0.2s'}}></div>
                                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse-slow" style={{animationDelay: '0.4s'}}></div>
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
                            className="flex-1 p-3 border-2 border-gray-300 dark:border-gray-600 rounded-full dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            disabled={isLoading}
                            aria-label={t.placeholder}
                        />
                        <button onClick={handleSend} disabled={isLoading || !userInput.trim()} className="px-5 py-2 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed transition-colors">
                            {t.send}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AIAssistant;
