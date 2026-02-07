
import React, { useState } from 'react';
import { WorldData } from './types';
import { generateWorld } from './services/geminiService';
import WorldInput from './components/WorldInput';
import WorldDisplay from './components/WorldDisplay';
import Loader from './components/Loader';

const App: React.FC = () => {
  const [worldData, setWorldData] = useState<WorldData | null>(null);
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateWorld = async (prompt: string) => {
    if (!prompt.trim()) {
      setError('Please enter a description for your world.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setWorldData(null);
    setImageUrls([]);

    try {
      const result = await generateWorld(prompt);
      setWorldData(result.worldData);
      setImageUrls(result.imageUrls);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen text-gray-100 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
            AI World Immerser
          </h1>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            Bring your imagination to life. Describe any world, and watch as AI crafts its story and visuals.
          </p>
        </header>

        <main>
          <WorldInput onGenerate={handleGenerateWorld} isLoading={isLoading} />
          
          {error && (
            <div className="mt-8 text-center bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg max-w-3xl mx-auto">
              <p><strong>Error:</strong> {error}</p>
            </div>
          )}

          {isLoading && <Loader />}

          {!isLoading && worldData && imageUrls.length > 0 && (
            <WorldDisplay worldData={worldData} imageUrls={imageUrls} />
          )}

          {!isLoading && !worldData && (
             <div className="text-center mt-12 text-gray-500">
                <p>Your generated world will appear here.</p>
                <p className="text-sm mt-2">Built-in guardrails promote a safe and creative environment.</p>
            </div>
          )}
        </main>
        <footer className="text-center mt-12 text-gray-600 text-sm">
            <p>Powered by Google Gemini</p>
            <p>Copyright &copy; {new Date().getFullYear()} John Inc.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
