import React from 'react';
import { useAppContext } from '../contexts/AppContext';
import ViewHeader from './ViewHeader';
import { ShareIcon, DotsVerticalIcon } from './icons/Icons';
import type { View } from '../types';

interface GuideViewProps {
  setView: (view: View) => void;
}

const GuideView: React.FC<GuideViewProps> = ({ setView }) => {
    const { language, toggleSidebar } = useAppContext();

    const translations = {
        vi: {
            title: "Hướng dẫn sử dụng",
            subtitle: "Chào mừng bạn đến với IVS Mandarin Learners!",
            introTitle: "Giới thiệu ứng dụng",
            introText: "IVS Mandarin Learners là một ứng dụng học tiếng Trung toàn diện, được thiết kế để giúp bạn nắm vững ngôn ngữ từ cấp độ HSK 1 đến HSK 4. Ứng dụng cung cấp các bài học có cấu trúc, từ vựng, ngữ pháp chi tiết và các hoạt động tương tác. Đặc biệt, trợ lý AI tích hợp trong mỗi bài học sẽ giúp bạn giải đáp thắc mắc, luyện tập và phát âm một cách hiệu quả nhất.",
            usageTitle: "Cách sử dụng ứng dụng",
            usageText1: "1. **Chọn bài học:** Sử dụng thanh điều hướng bên trái để chọn cấp độ HSK và bài học bạn muốn học.",
            usageText2: "2. **Khám phá bài học:** Mỗi bài học bao gồm các tab Mục tiêu, Từ vựng, Ngữ pháp và Hoạt động. Chuyển đổi giữa các tab để học.",
            usageText3: "3. **Sử dụng Trợ lý AI:** Trong mỗi bài học, nhấp vào nút 'Trợ lý AI' để mở cửa sổ trò chuyện. Bạn có thể hỏi AI về từ vựng, ngữ pháp, yêu cầu ví dụ hoặc luyện tập phát âm. AI nhận biết được nội dung bài học hiện tại để đưa ra câu trả lời phù hợp nhất.",
            usageText4: "4. **Theo dõi tiến độ:** Sau khi hoàn thành một bài học, hãy đánh dấu là 'Hoàn thành' để theo dõi tiến trình học tập của bạn.",
            usageText5: "5. **Tùy chỉnh:** Vào mục 'Cài đặt' để thay đổi giao diện, ngôn ngữ, kích thước font chữ và sao lưu/phục hồi dữ liệu học tập.",
            pwaTitle: "Cài đặt ứng dụng lên thiết bị",
            pwaText: "Để truy cập nhanh hơn, bạn có thể cài đặt ứng dụng này lên màn hình chính của thiết bị:",
            windowsTitle: "Trên Windows (sử dụng Chrome hoặc Edge):",
            windowsStep1: "1. Mở ứng dụng trong trình duyệt.",
            windowsStep2: "2. Nhấp vào biểu tượng ba chấm (",
            windowsStep3: ") ở góc trên bên phải.",
            windowsStep4: "3. Chọn 'Cài đặt [Tên ứng dụng]' (Install App).",
            iphoneTitle: "Trên iPhone (sử dụng Safari):",
            iphoneStep1: "1. Mở ứng dụng trong Safari.",
            iphoneStep2: "2. Nhấn vào biểu tượng Chia sẻ (",
            iphoneStep3: ") ở thanh công cụ.",
            iphoneStep4: "3. Cuộn xuống và chọn 'Thêm vào MH chính' (Add to Home Screen).",
            androidTitle: "Trên Android (sử dụng Chrome):",
            androidStep1: "1. Mở ứng dụng trong Chrome.",
            androidStep2: "2. Nhấn vào biểu tượng ba chấm (",
            androidStep3: ") ở góc trên bên phải.",
            androidStep4: "3. Chọn 'Cài đặt ứng dụng' (Install app) hoặc 'Thêm vào màn hình chính' (Add to Home screen).",
            developerTitle: "Thông tin Nhà phát triển",
            duns: "Mã D-U-N-S",
            copyright: "© 2025 IVS JSC. Bảo lưu mọi quyền.",
            developedBy: "Thiết kế và phát triển bởi IVS Celestech, IVS JSC.",
            contactPhone: "Điện thoại liên hệ",
            website: "Trang web",
            email: "Email",
        },
        en: {
            title: "How to Use",
            subtitle: "Welcome to IVS Mandarin Learners!",
            introTitle: "About the Application",
            introText: "IVS Mandarin Learners is a comprehensive Chinese learning application designed to help you master the language from HSK Level 1 to HSK 4. The app provides structured lessons, detailed vocabulary, grammar, and interactive activities. Notably, the AI Assistant integrated into each lesson will help you clarify doubts, practice, and pronounce effectively.",
            usageTitle: "How to Use the App",
            usageText1: "1. **Select a Lesson:** Use the left sidebar to choose the HSK level and lesson you want to study.",
            usageText2: "2. **Explore the Lesson:** Each lesson includes tabs for Aims, Vocabulary, Grammar, and Activities. Switch between tabs to learn.",
            usageText3: "3. **Use the AI Assistant:** Within each lesson, click the 'AI Assistant' button to open a chat window. You can ask the AI about vocabulary, grammar, request examples, or practice pronunciation. The AI is aware of the current lesson's content to provide the most relevant answers.",
            usageText4: "4. **Track Progress:** After completing a lesson, mark it as 'Complete' to track your learning progress.",
            usageText5: "5. **Customize:** Go to 'Settings' to change the theme, language, font size, and to back up/restore your learning data.",
            pwaTitle: "Install the App on Your Device",
            pwaText: "For quicker access, you can install this application on your device's home screen:",
            windowsTitle: "On Windows (using Chrome or Edge):",
            windowsStep1: "1. Open the app in the browser.",
            windowsStep2: "2. Click the three-dot icon (",
            windowsStep3: ") in the top-right corner.",
            windowsStep4: "3. Select 'Install [App Name]'.",
            iphoneTitle: "On iPhone (using Safari):",
            iphoneStep1: "1. Open the app in Safari.",
            iphoneStep2: "2. Tap the Share icon (",
            iphoneStep3: ") in the toolbar.",
            iphoneStep4: "3. Scroll down and select 'Add to Home Screen'.",
            androidTitle: "On Android (using Chrome):",
            androidStep1: "1. Open the app in Chrome.",
            androidStep2: "2. Tap the three-dot icon (",
            androidStep3: ") in the top-right corner.",
            androidStep4: "3. Select 'Install app' or 'Add to Home screen'.",
            developerTitle: "Developer Information",
            duns: "D-U-N-S Number",
            copyright: "© 2025 IVS JSC. All rights reserved.",
            developedBy: "Designed and developed by IVS Celestech, IVS JSC.",
            contactPhone: "Contact Phone",
            website: "Website",
            email: "Email",
        }
    };
    const t = translations[language];

    const Section: React.FC<{title: string; children: React.ReactNode}> = ({ title, children }) => (
        <div className="p-6 bg-white dark:bg-gray-800/50 rounded-lg shadow-md border dark:border-gray-700">
            <h3 className="text-xl font-semibold leading-6 text-gray-900 dark:text-gray-100 mb-4">{title}</h3>
            <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 space-y-3">
                {children}
            </div>
        </div>
    );

    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <ViewHeader title={t.title} subtitle={t.subtitle} onMenuClick={toggleSidebar} />
            <div className="max-w-4xl mx-auto mt-6 grid grid-cols-1 gap-8">
                <Section title={t.introTitle}>
                    <p>{t.introText}</p>
                </Section>
                <Section title={t.usageTitle}>
                    <p>{t.usageText1}</p>
                    <p>{t.usageText2}</p>
                    <p>{t.usageText3}</p>
                    <p>{t.usageText4}</p>
                    <p>{t.usageText5}</p>
                </Section>
                <Section title={t.pwaTitle}>
                    <p>{t.pwaText}</p>
                    <div className="mt-4 p-4 border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-900/20 rounded-r-lg">
                        <h4 className="font-semibold text-gray-800 dark:text-gray-100">{t.windowsTitle}</h4>
                        <p>{t.windowsStep1}</p>
                        <p>{t.windowsStep2}<DotsVerticalIcon className="inline-block h-5 w-5 mx-1" />{t.windowsStep3}</p>
                        <p>{t.windowsStep4}</p>
                    </div>
                     <div className="mt-4 p-4 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20 rounded-r-lg">
                        <h4 className="font-semibold text-gray-800 dark:text-gray-100">{t.iphoneTitle}</h4>
                        <p>{t.iphoneStep1}</p>
                        <p>{t.iphoneStep2}<ShareIcon className="inline-block h-5 w-5 mx-1" />{t.iphoneStep3}</p>
                        <p>{t.iphoneStep4}</p>
                    </div>
                     <div className="mt-4 p-4 border-l-4 border-purple-500 bg-purple-50 dark:bg-purple-900/20 rounded-r-lg">
                        <h4 className="font-semibold text-gray-800 dark:text-gray-100">{t.androidTitle}</h4>
                        <p>{t.androidStep1}</p>
                        <p>{t.androidStep2}<DotsVerticalIcon className="inline-block h-5 w-5 mx-1" />{t.androidStep3}</p>
                        <p>{t.androidStep4}</p>
                    </div>
                </Section>
                <Section title={t.developerTitle}>
                    <p><strong>{t.duns}:</strong> 646434880</p>
                    <p>{t.copyright}</p>
                    <p>{t.developedBy}</p>
                    <div className="mt-4 border-t pt-4 dark:border-gray-600 space-y-2">
                        <p><strong>{t.contactPhone}:</strong> 0795 555 789 (Zalo)</p>
                        <p><strong>{t.website}:</strong> <a href="https://ivsacademy.edu.vn" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">ivsacademy.edu.vn</a></p>
                        <p><strong>{t.email}:</strong> <a href="mailto:info@ivsacademy.edu.vn" className="text-blue-600 dark:text-blue-400 hover:underline">info@ivsacademy.edu.vn</a></p>
                    </div>
                </Section>
            </div>
        </div>
    );
};

export default GuideView;