
import React, { useState } from 'react';
import Header from './components/Header';
import PromptForm from './components/PromptForm';
import ResponseDisplay from './components/ResponseDisplay';
import { TaskMode, AIResponse } from './types';
import { generateAIResponse } from './services/geminiService';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<AIResponse | null>(null);
  const [currentMode, setCurrentMode] = useState<TaskMode | null>(null);

  const handleAIRequest = async (mode: TaskMode, input: string) => {
    setIsLoading(true);
    setCurrentMode(mode);
    setResponse(null); // Clear previous
    
    const result = await generateAIResponse(mode, input);
    setResponse(result);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      
      <main className="flex-grow max-w-4xl w-full mx-auto px-4 pb-12">
        <div className="mb-8 text-center sm:text-left">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Smart Learning, <span className="text-indigo-600">Simplified.</span>
          </h2>
          <p className="mt-3 text-lg text-gray-500 max-w-2xl">
            Empower your studies with specialized AI tools designed to help you understand, 
            retain, and communicate better.
          </p>
        </div>

        <PromptForm onSubmit={handleAIRequest} isLoading={isLoading} />
        
        {isLoading && (
          <div className="py-12 flex flex-col items-center justify-center space-y-4">
            <div className="relative">
               <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                 <i className="fas fa-brain text-indigo-400"></i>
               </div>
            </div>
            <div className="text-center">
              <p className="text-gray-600 font-medium">EduGenius is processing...</p>
              <p className="text-xs text-gray-400">Crafting your custom study material</p>
            </div>
          </div>
        )}

        <ResponseDisplay response={response} mode={currentMode} />
        
        {!response && !isLoading && (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 opacity-60">
             <div className="bg-white p-6 rounded-xl border border-dashed border-gray-300 flex flex-col items-center text-center">
                <i className="fas fa-lightbulb text-indigo-400 text-2xl mb-3"></i>
                <h4 className="font-bold text-gray-700">Expert Personas</h4>
                <p className="text-xs text-gray-500 mt-2">Every response uses a tailored academic role.</p>
             </div>
             <div className="bg-white p-6 rounded-xl border border-dashed border-gray-300 flex flex-col items-center text-center">
                <i className="fas fa-shield-halved text-indigo-400 text-2xl mb-3"></i>
                <h4 className="font-bold text-gray-700">Guardrail Checks</h4>
                <p className="text-xs text-gray-500 mt-2">Minimized hallucinations with built-in uncertainty protocols.</p>
             </div>
             <div className="bg-white p-6 rounded-xl border border-dashed border-gray-300 flex flex-col items-center text-center">
                <i className="fas fa-code text-indigo-400 text-2xl mb-3"></i>
                <h4 className="font-bold text-gray-700">Structured Data</h4>
                <p className="text-xs text-gray-500 mt-2">MCQs are generated as clean, parseable JSON structures.</p>
             </div>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-gray-200 py-8 mt-auto">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} EduGenius AI Student Assistant. Built for academic excellence.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
