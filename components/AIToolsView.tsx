import React from 'react';
import { useAppContext } from '../contexts/AppContext';
import ViewHeader from './ViewHeader';
// FIX: The function 'generateText' is not exported from geminiService.
// I will import 'generateChatResponse' instead, as it is the available function for interacting with the Gemini API in this application.
import { generateChatResponse } from '../services/geminiService';
import type { Content } from '@google/genai';

const AIToolsView: React.FC = () => {
    const { language } = useAppContext();
    const [inputText, setInputText] = React.useState('');
    const [result, setResult] = React.useState('');
    const [isLoading, setIsLoading] = React.useState(false);

    const translations = {
        vi: {
            title: "Công cụ AI",
            subtitle: "Sử dụng AI để giải thích ngữ pháp, dịch thuật, và nhiều hơn nữa.",
            inputLabel: "Nhập văn bản hoặc câu hỏi của bạn:",
            placeholder: "Ví dụ: 'Giải thích sự khác biệt giữa 了 và 过'",
            generate: "Tạo",
            resultLabel: "Kết quả:",
        },
        en: {
            title: "AI Tools",
            subtitle: "Use AI for grammar explanations, translations, and more.",
            inputLabel: "Enter your text or question:",
            placeholder: "e.g., 'Explain the difference between 了 and 过'",
            generate: "Generate",
            resultLabel: "Result:",
        }
    };

    const t = translations[language];

    const handleGenerate = async () => {
        if (!inputText.trim()) return;
        setIsLoading(true);
        setResult('');
        try {
            const systemInstruction = "You are a helpful assistant for Mandarin Chinese learners. Provide clear, concise explanations and examples in the user's language (" + language + ").";
            // FIX: 'generateText' is not available. Using 'generateChatResponse' which expects a history array.
            // I will create a single-message history to adapt to the function's signature.
            const history: Content[] = [{ role: 'user', parts: [{ text: inputText }] }];
            const response = await generateChatResponse(history, systemInstruction);
            setResult(response);
        } catch (error) {
            setResult("An error occurred. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };


    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <ViewHeader title={t.title} subtitle={t.subtitle} />

            <div className="max-w-4xl mx-auto mt-6 space-y-6">
                <div className="p-6 bg-white dark:bg-gray-800/50 rounded-lg shadow-md border dark:border-gray-700">
                    <div>
                        <label htmlFor="ai-input" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            {t.inputLabel}
                        </label>
                        <div className="mt-1">
                            <textarea
                                id="ai-input"
                                rows={4}
                                className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md dark:bg-gray-800 dark:border-gray-600"
                                placeholder={t.placeholder}
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                            />
                        </div>
                    </div>
                     <div className="mt-4">
                        <button
                            type="button"
                            onClick={handleGenerate}
                            disabled={isLoading || !inputText.trim()}
                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-400 disabled:cursor-not-allowed"
                        >
                            {isLoading ? 'Generating...' : t.generate}
                        </button>
                    </div>
                </div>

                { (result || isLoading) && (
                    <div className="p-6 bg-white dark:bg-gray-800/50 rounded-lg shadow-md border dark:border-gray-700">
                         <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">{t.resultLabel}</h3>
                         <div className="mt-2 prose dark:prose-invert max-w-none">
                            {isLoading && <p>Loading...</p>}
                            {result && <p style={{ whiteSpace: 'pre-wrap' }}>{result}</p>}
                         </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AIToolsView;