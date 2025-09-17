import React from 'react';

interface ViewHeaderProps {
    title: string;
    subtitle?: string;
    children?: React.ReactNode;
}

const ViewHeader: React.FC<ViewHeaderProps> = ({ title, subtitle, children }) => {
    return (
        <header className="pb-4 border-b border-gray-200 dark:border-gray-700">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50">{title}</h1>
                    {subtitle && <p className="mt-1 text-md text-gray-500 dark:text-gray-400">{subtitle}</p>}
                </div>
                {children && <div className="flex-shrink-0">{children}</div>}
            </div>
        </header>
    );
};

export default ViewHeader;
