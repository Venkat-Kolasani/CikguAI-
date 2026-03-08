import React from 'react';
import { useLocation } from 'react-router-dom';

const Header = () => {
    const location = useLocation();

    const getPageTitle = () => {
        switch (location.pathname) {
            case '/': return 'Dashboard Overview';
            case '/chat': return 'Ask CikguAI';
            case '/calls': return 'Live Call Center';
            case '/analytics': return 'Analytics Dashboard';
            case '/content': return 'Content Library';
            case '/history': return 'Call History';
            default: return 'CikguAI';
        }
    };

    return (
        <header className="h-16 bg-white border-b border-[#E5E7EB] sticky top-0 z-20 px-8 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[#111827]">{getPageTitle()}</h2>
        </header>
    );
};

export default Header;
