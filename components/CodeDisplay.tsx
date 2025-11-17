
import React, { useState, useEffect, useMemo } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { CopyIcon } from './icons/CopyIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface CodeDisplayProps {
    code: string;
    isLoading: boolean;
    error: string | null;
    language: string;
}

const CodeDisplay: React.FC<CodeDisplayProps> = ({ code, isLoading, error, language }) => {
    const [copied, setCopied] = useState(false);

    const { codeContent, detectedLanguage } = useMemo(() => {
        const match = /`{3,}(\w+)?\n([\s\S]+?)\n`{3,}/.exec(code);
        if (match) {
            return {
                detectedLanguage: match[1] || language,
                codeContent: match[2].trim(),
            };
        }
        return {
            detectedLanguage: language,
            codeContent: code.trim(),
        };
    }, [code, language]);

    const handleCopy = () => {
        if (codeContent) {
            navigator.clipboard.writeText(codeContent);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const LoadingSkeleton = () => (
        <div className="p-4 space-y-4 animate-pulse">
            <div className="h-4 bg-gray-700 rounded w-1/4"></div>
            <div className="h-4 bg-gray-700 rounded w-full"></div>
            <div className="h-4 bg-gray-700 rounded w-full"></div>
            <div className="h-4 bg-gray-700 rounded w-3/4"></div>
            <div className="h-4 bg-gray-700 rounded w-1/2"></div>
            <div className="h-4 bg-gray-700 rounded w-full"></div>
            <div className="h-4 bg-gray-700 rounded w-5/6"></div>
        </div>
    );
    
    const WelcomeMessage = () => (
        <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
            <SparklesIcon className="w-16 h-16 mb-4" />
            <h3 className="text-xl font-semibold text-gray-400">Welcome to Code Genius</h3>
            <p className="mt-2">Your generated code will appear here.</p>
        </div>
    );

    const ErrorMessage = () => (
         <div className="flex flex-col items-center justify-center h-full text-center text-red-400 p-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-xl font-semibold">An Error Occurred</h3>
            <p className="mt-2">{error}</p>
        </div>
    );


    return (
        <div className="bg-gray-800 rounded-lg shadow-lg h-full flex flex-col relative">
            {codeContent && (
                <button
                    onClick={handleCopy}
                    className="absolute top-4 right-4 bg-gray-700 hover:bg-gray-600 text-gray-300 p-2 rounded-md transition-colors"
                    title="Copy code"
                >
                    {copied ? 'Copied!' : <CopyIcon className="w-5 h-5" />}
                </button>
            )}

            <div className="flex-grow overflow-auto">
                {isLoading ? (
                    <LoadingSkeleton />
                ) : error ? (
                    <ErrorMessage />
                ) : codeContent ? (
                    <SyntaxHighlighter
                        language={detectedLanguage}
                        style={atomDark}
                        customStyle={{
                            background: 'transparent',
                            margin: 0,
                            padding: '1.5rem',
                            height: '100%',
                        }}
                        codeTagProps={{
                            style: {
                                fontFamily: "'JetBrains Mono', monospace",
                            }
                        }}
                        showLineNumbers
                    >
                        {codeContent}
                    </SyntaxHighlighter>
                ) : (
                    <WelcomeMessage />
                )}
            </div>
        </div>
    );
};

export default CodeDisplay;
