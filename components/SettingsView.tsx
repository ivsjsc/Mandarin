import React, { useRef } from 'react';
import { useAppContext } from '../contexts/AppContext';
import ViewHeader from './ViewHeader';
import { SunIcon, MoonIcon, DownloadIcon, UploadIcon } from './icons/Icons';
import type { UILanguage, Theme, FontSize, FontWeight, AppState, View } from '../types';

interface SettingsViewProps {
  setView: (view: View) => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ setView }) => {
    const { 
        language, setLanguage, 
        theme, setTheme,
        fontSize, setFontSize,
        fontWeight, setFontWeight,
        apiKeyStatus, 
        restoreState,
        toggleSidebar
    } = useAppContext();
    const fileInputRef = useRef<HTMLInputElement>(null);
    
    const translations = {
        vi: {
            title: "Cài đặt & Tùy chỉnh",
            subtitle: "Tùy chỉnh giao diện, font chữ và quản lý dữ liệu của bạn.",
            appearanceTitle: "Giao diện & Ngôn ngữ",
            themeLabel: "Giao diện",
            light: "Sáng",
            dark: "Tối",
            languageLabel: "Ngôn ngữ",
            fontSettingsTitle: "Cài đặt Font chữ",
            fontSizeLabel: "Cỡ chữ",
            small: "Nhỏ",
            normal: "Vừa",
            large: "Lớn",
            fontWeightLabel: "Độ đậm",
            fwLight: "Nhẹ",
            fwNormal: "Vừa",
            aiSettingsTitle: "Cài đặt AI",
            aiStatusLabel: "Trạng thái Dịch vụ AI:",
            status_valid: "Hoạt động",
            status_invalid: "Không hợp lệ",
            status_unset: "Chưa thiết lập",
            aiDescription: "Các tính năng được hỗ trợ bởi AI như Trợ lý AI được kích hoạt bởi quản trị viên. Nếu dịch vụ không hoạt động, vui lòng liên hệ hỗ trợ.",
            dataManagementTitle: "Quản lý Dữ liệu",
            backup: "Sao lưu Dữ liệu",
            restore: "Phục hồi Dữ liệu",
            dataDescription: "Lưu hồ sơ, lớp học và cài đặt của bạn vào một tệp, hoặc phục hồi từ một bản sao lưu.",
        },
        en: {
            title: "Settings & Customization",
            subtitle: "Customize your appearance, fonts, and manage your data.",
            appearanceTitle: "Appearance & Language",
            themeLabel: "Theme",
            light: "Light",
            dark: "Dark",
            languageLabel: "Language",
            fontSettingsTitle: "Font Settings",
            fontSizeLabel: "Font Size",
            small: "Small",
            normal: "Normal",
            large: "Large",
            fontWeightLabel: "Font Weight",
            fwLight: "Light",
            fwNormal: "Normal",
            aiSettingsTitle: "AI Settings",
            aiStatusLabel: "AI Services Status:",
            status_valid: "Active",
            status_invalid: "Invalid",
            status_unset: "Unset",
            aiDescription: "AI-powered features like the AI Assistant are enabled by an administrator. If services are inactive, please contact support.",
            dataManagementTitle: "Data Management",
            backup: "Backup Data",
            restore: "Restore Data",
            dataDescription: "Save your profile, classes, and settings to a file, or restore from a backup.",
        }
    };
    const t = translations[language];

    const handleBackup = () => {
        const stateString = localStorage.getItem('ivsMandarinLearnersState');
        if (stateString) {
            const blob = new Blob([stateString], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `ivs-mandarin-backup-${new Date().toISOString().split('T')[0]}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }
    };

    const handleRestoreClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const text = e.target?.result;
                    if (typeof text === 'string') {
                        const newState = JSON.parse(text) as AppState;
                        // Basic validation
                        if (newState.language && newState.theme && newState.completedLessons) {
                            restoreState(newState);
                            alert(language === 'vi' ? 'Phục hồi thành công! Ứng dụng sẽ tải lại.' : 'Restore successful! The app will now reload.');
                            setTimeout(() => window.location.reload(), 500);
                        } else {
                            throw new Error("Invalid backup file format");
                        }
                    }
                } catch (error) {
                    console.error("Failed to restore data:", error);
                    alert(language === 'vi' ? 'Phục hồi thất bại. Vui lòng kiểm tra tệp sao lưu.' : 'Failed to restore. Please check the backup file.');
                }
            };
            reader.readAsText(file);
        }
    };

    const SettingSection: React.FC<{title: string; children: React.ReactNode}> = ({ title, children }) => (
        <div className="p-6 bg-white dark:bg-gray-800/50 rounded-lg shadow-md border dark:border-gray-700">
            <h3 className="text-xl font-semibold leading-6 text-gray-900 dark:text-gray-100 mb-6">{title}</h3>
            {children}
        </div>
    );

    const OptionButton: React.FC<{label: string; isActive: boolean; onClick: () => void; icon?: React.ReactNode}> = ({ label, isActive, onClick, icon }) => (
        <button 
            onClick={onClick}
            className={`flex items-center justify-center space-x-2 px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ease-in-out transform hover:scale-105 ${
                isActive 
                ? 'bg-blue-600 text-white shadow-lg' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
            }`}
        >
            {icon}
            <span>{label}</span>
        </button>
    );

    const getStatusIndicator = () => {
        const statusMap = {
            valid: { text: t.status_valid, color: 'green' },
            invalid: { text: t.status_invalid, color: 'red' },
            unset: { text: t.status_unset, color: 'yellow' }
        };
        const currentStatus = statusMap[apiKeyStatus];
        return <span className={`px-2.5 py-0.5 inline-flex text-xs font-semibold rounded-full ${currentStatus.color === 'green' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200' : currentStatus.color === 'red' ? 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-200'}`}>{currentStatus.text}</span>;
    };
    
    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <ViewHeader title={t.title} subtitle={t.subtitle} onMenuClick={toggleSidebar}/>

            <div className="max-w-4xl mx-auto mt-6 grid grid-cols-1 gap-8">
                <SettingSection title={t.appearanceTitle}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t.themeLabel}</label>
                            <div className="flex space-x-2">
                                <OptionButton label={t.light} isActive={theme === 'light'} onClick={() => setTheme('light')} icon={<SunIcon className="w-4 h-4" />} />
                                <OptionButton label={t.dark} isActive={theme === 'dark'} onClick={() => setTheme('dark')} icon={<MoonIcon className="w-4 h-4" />} />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t.languageLabel}</label>
                             <div className="flex space-x-2">
                                <OptionButton label="English" isActive={language === 'en'} onClick={() => setLanguage('en')} />
                                <OptionButton label="Tiếng Việt" isActive={language === 'vi'} onClick={() => setLanguage('vi')} />
                            </div>
                        </div>
                    </div>
                </SettingSection>

                <SettingSection title={t.fontSettingsTitle}>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t.fontSizeLabel}</label>
                            <div className="flex space-x-2">
                                <OptionButton label={t.small} isActive={fontSize === 'small'} onClick={() => setFontSize('small')} />
                                <OptionButton label={t.normal} isActive={fontSize === 'normal'} onClick={() => setFontSize('normal')} />
                                <OptionButton label={t.large} isActive={fontSize === 'large'} onClick={() => setFontSize('large')} />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t.fontWeightLabel}</label>
                             <div className="flex space-x-2">
                                <OptionButton label={t.fwLight} isActive={fontWeight === 'light'} onClick={() => setFontWeight('light')} />
                                <OptionButton label={t.fwNormal} isActive={fontWeight === 'normal'} onClick={() => setFontWeight('normal')} />
                            </div>
                        </div>
                    </div>
                </SettingSection>

                <SettingSection title={t.aiSettingsTitle}>
                    <div className="flex items-center space-x-2">
                        <span className="font-medium text-gray-700 dark:text-gray-200">{t.aiStatusLabel}</span>
                        {getStatusIndicator()}
                    </div>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{t.aiDescription}</p>
                </SettingSection>

                <SettingSection title={t.dataManagementTitle}>
                    <div className="flex items-center space-x-4">
                        <OptionButton label={t.backup} onClick={handleBackup} icon={<DownloadIcon className="w-4 h-4"/>} isActive={false} />
                        <OptionButton label={t.restore} onClick={handleRestoreClick} icon={<UploadIcon className="w-4 h-4"/>} isActive={false} />
                         <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            className="hidden"
                            accept=".json"
                        />
                    </div>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{t.dataDescription}</p>
                </SettingSection>
            </div>
        </div>
    );
};

export default SettingsView;