
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import CodeInput from './components/CodeInput';
import CodeDisplay from './components/CodeDisplay';
import { generateCode } from './services/geminiService';
import { LanguageOption } from './types';
import { LANGUAGE_OPTIONS } from './constants';

const App: React.FC = () => {
    const [prompt, setPrompt] = useState<string>('');
    const [language, setLanguage] = useState<LanguageOption>(LANGUAGE_OPTIONS[0]);
    const [generatedCode, setGeneratedCode] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerateCode = useCallback(async () => {
        if (!prompt || isLoading) return;

        setIsLoading(true);
        setError(null);
        setGeneratedCode('');

        try {
            const code = await generateCode(prompt, language.value);
            setGeneratedCode(code);
        } catch (err) {
            setError('Failed to generate code. Please try again.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [prompt, language, isLoading]);

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-4 sm:p-6 lg:p-8">
            <div className="w-full max-w-6xl mx-auto">
                <Header />
                <main className="mt-8 flex flex-col lg:flex-row gap-8">
                    <div className="lg:w-1/3 flex-shrink-0">
                        <CodeInput
                            prompt={prompt}
                            setPrompt={setPrompt}
                            language={language}
                            setLanguage={setLanguage}
                            onSubmit={handleGenerateCode}
                            isLoading={isLoading}
                        />
                    </div>
                    <div className="lg:w-2/3 flex-grow min-h-[500px] lg:min-h-0">
                        <CodeDisplay
                            code={generatedCode}
                            isLoading={isLoading}
                            error={error}
                            language={language.value}
                        />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default App;
