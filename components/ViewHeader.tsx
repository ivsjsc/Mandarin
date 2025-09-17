import React from 'react';
import { MenuIcon } from './icons/Icons';

interface ViewHeaderProps {
    title: string;
    subtitle?: string;
    children?: React.ReactNode;
    onMenuClick?: () => void;
}

const ViewHeader: React.FC<ViewHeaderProps> = ({ title, subtitle, children, onMenuClick }) => {
    return (
        <header className="pb-4 border-b border-gray-200 dark:border-gray-700">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div className="flex items-center min-w-0">
                    {onMenuClick && (
                        <button
                            onClick={onMenuClick}
                            className="p-2 mr-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 md:hidden"
                            aria-label="Open menu"
                        >
                            <MenuIcon />
                        </button>
                    )}
                    <div className="min-w-0">
                        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 truncate">{title}</h1>
                        {subtitle && <p className="mt-1 text-md text-gray-500 dark:text-gray-400 truncate">{subtitle}</p>}
                    </div>
                </div>
                {children && <div className="flex-shrink-0 ml-4">{children}</div>}
            </div>
        </header>
    );
};

export default ViewHeader;