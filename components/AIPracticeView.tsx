import React, { useState, useRef, useEffect } from 'react';
import { useAppContext } from '../contexts/AppContext';
// FIX: Imported the correct function 'generateChatResponse' which is exported from geminiService.
import { generateChatResponse } from '../services/geminiService';
import type { Content } from '@google/genai';
import ViewHeader from './ViewHeader';

const AIPracticeView: React.FC = () => {
    const { language } = useAppContext();
    const [history, setHistory] = useState<Content[]>([]);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatContainerRef = useRef<HTMLDivElement>(null);

    const translations = {
        vi: {
            title: "Luyện tập AI",
            subtitle: "Trò chuyện với AI để luyện tập tiếng Quan thoại của bạn.",
            placeholder: "Nhập tin nhắn của bạn...",
            send: "Gửi",
            user: "Bạn",
            model: "AI",
        },
        en: {
            title: "AI Practice",
            subtitle: "Chat with an AI to practice your Mandarin.",
            placeholder: "Enter your message...",
            send: "Send",
            user: "You",
            model: "AI",
        }
    };
    const t = translations[language];
    
    useEffect(() => {
        // Scroll to bottom on new message
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [history]);
    
    const handleSend = async () => {
        if (!userInput.trim() || isLoading) return;
        
        const newUserMessage: Content = { role: 'user', parts: [{ text: userInput }] };
        const updatedHistory = [...history, newUserMessage];
        setHistory(updatedHistory);
        setUserInput('');
        setIsLoading(true);

        try {
            // FIX: Replaced the incorrect function call with 'generateChatResponse' and provided a suitable system instruction.
            const systemInstruction = `You are an AI assistant for practicing Mandarin Chinese. Engage in a friendly conversation with the user. Keep your responses concise and relevant to practicing the language. The user's UI language is ${language === 'vi' ? 'Vietnamese' : 'English'}.`;
            const responseText = await generateChatResponse(updatedHistory, systemInstruction);
            const newModelMessage: Content = { role: 'model', parts: [{ text: responseText }] };
            setHistory([...updatedHistory, newModelMessage]);
        } catch (error) {
            console.error(error);
            const errorMessage: Content = { role: 'model', parts: [{ text: 'Sorry, I ran into an error.' }] };
            setHistory([...updatedHistory, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full p-4 sm:p-6 lg:p-8">
            <ViewHeader title={t.title} subtitle={t.subtitle} />

            <div className="flex-1 flex flex-col mt-6 bg-white dark:bg-gray-800/50 rounded-lg shadow-md border dark:border-gray-700 overflow-hidden">
                <div ref={chatContainerRef} className="flex-1 p-4 space-y-4 overflow-y-auto">
                    {history.map((item, index) => (
                        <div key={index} className={`flex ${item.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`p-3 rounded-lg max-w-lg ${item.role === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100'}`}>
                                <strong className='capitalize'>{item.role === 'user' ? t.user : t.model}: </strong>
                                {item.parts.map(part => part.text).join('')}
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                         <div className="flex justify-start">
                            <div className="p-3 rounded-lg max-w-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100">
                               <strong>{t.model}: </strong> ...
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
                            className="flex-1 p-2 border rounded-md dark:bg-gray-800 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            disabled={isLoading}
                        />
                        <button onClick={handleSend} disabled={isLoading || !userInput.trim()} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed">
                            {isLoading ? '...' : t.send}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AIPracticeView;