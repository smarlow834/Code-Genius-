
import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

const Header: React.FC = () => {
    return (
        <header className="text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-teal-300 to-green-400 flex items-center justify-center gap-3">
                <SparklesIcon className="w-8 h-8 sm:w-10 sm:h-10 text-teal-300" />
                Code Genius
            </h1>
            <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
                Your AI partner for creating games and applications. Describe your idea, and get production-ready code in seconds.
            </p>
        </header>
    );
};

export default Header;
