import React, { useState, useCallback } from 'react';
import InputForm from './InputForm';
import ResultsView from './ResultsView';
import { generateMealPlan } from './api/gemini';

// Problem it solves: Entry point that holds state and coordinates between the input form and the results display.

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [resultsData, setResultsData] = useState(null);
  const [error, setError] = useState('');

  const handleGeneratePlan = useCallback(async (formData) => {
    setIsLoading(true);
    setError('');
    
    try {
      const data = await generateMealPlan(formData);
      setResultsData(data);
    } catch (err) {
      setError(err.message || 'An unexpected error occurred while generating the plan.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleReset = useCallback(() => {
    setResultsData(null);
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen p-4 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-400 mb-4 tracking-tight drop-shadow-sm">
            AI Chef Assistant
          </h1>
          <p className="text-gray-600 text-lg md:text-xl font-medium max-w-2xl mx-auto">
            Your personal cooking to-do list based on your day, diet, and budget.
          </p>
        </header>

        <main>
          {error && (
            <div className="max-w-2xl mx-auto mb-8 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 rounded shadow-sm flex items-center">
              <span className="text-xl mr-3">⚠️</span>
              <p className="font-medium">{error}</p>
            </div>
          )}

          {!resultsData ? (
            <div className="flex justify-center transition-opacity duration-500 ease-in-out">
              <InputForm onSubmit={handleGeneratePlan} isLoading={isLoading} />
            </div>
          ) : (
            <div className="transition-opacity duration-500 ease-in-out">
              <ResultsView data={resultsData} onReset={handleReset} />
            </div>
          )}
        </main>
        
        <footer className="mt-16 text-center text-gray-400 text-sm font-medium pb-8">
          Powered by Gemini AI • Built with React & Tailwind
        </footer>
      </div>
    </div>
  );
}

export default App;
