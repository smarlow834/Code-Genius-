
import React from 'react';
import { LanguageOption } from '../types';
import { LANGUAGE_OPTIONS } from '../constants';
import { SparklesIcon } from './icons/SparklesIcon';

interface CodeInputProps {
    prompt: string;
    setPrompt: (prompt: string) => void;
    language: LanguageOption;
    setLanguage: (language: LanguageOption) => void;
    onSubmit: () => void;
    isLoading: boolean;
}

const CodeInput: React.FC<CodeInputProps> = ({ prompt, setPrompt, language, setLanguage, onSubmit, isLoading }) => {
    
    const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedOption = LANGUAGE_OPTIONS.find(opt => opt.value === e.target.value);
        if (selectedOption) {
            setLanguage(selectedOption);
        }
    };
    
    return (
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg space-y-4 h-full flex flex-col">
            <div>
                <label htmlFor="language-select" className="block text-sm font-medium text-gray-300 mb-2">
                    Language
                </label>
                <select
                    id="language-select"
                    value={language.value}
                    onChange={handleLanguageChange}
                    className="w-full bg-gray-700 text-white rounded-md border-gray-600 focus:ring-blue-500 focus:border-blue-500 py-2 px-3"
                >
                    {LANGUAGE_OPTIONS.map(opt => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
            </div>
            <div className="flex-grow flex flex-col">
                <label htmlFor="prompt-input" className="block text-sm font-medium text-gray-300 mb-2">
                    What do you want to build?
                </label>
                <textarea
                    id="prompt-input"
                    rows={12}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., A simple 'Snake' game in Python with Pygame"
                    className="w-full bg-gray-700 text-white rounded-md border-gray-600 focus:ring-blue-500 focus:border-blue-500 p-3 resize-none flex-grow"
                />
            </div>
            <button
                onClick={onSubmit}
                disabled={isLoading || !prompt}
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-blue-500"
            >
                {isLoading ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Generating...
                    </>
                ) : (
                    <>
                        <SparklesIcon className="w-5 h-5" />
                        Generate Code
                    </>
                )}
            </button>
        </div>
    );
};

export default CodeInput;
