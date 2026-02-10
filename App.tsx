
import React, { useState, useEffect } from 'react';
import { AppState, SurpriseMessage } from './types';
import LoadingScreen from './components/LoadingScreen';
import ValentineScreen from './components/ValentineScreen';
import SurpriseScreen from './components/SurpriseScreen';
import { generateSurprise } from './geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.LOADING);
  const [progress, setProgress] = useState(0);
  const [content, setContent] = useState<SurpriseMessage | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const msg = await generateSurprise("Majose");
        setContent(msg);
      } catch (e) {
        console.error("Failed to fetch surprise", e);
      } finally {
        setIsLoaded(true);
      }
    };
    fetchContent();

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100 && isLoaded) {
      const timer = setTimeout(() => {
        setState(AppState.VALENTINE);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [progress, isLoaded]);

  const handleAccept = () => {
    setState(AppState.REVEAL);
  };

  const navigateTo = (newState: AppState) => {
    setState(newState);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-cream-soft">
      <div className="fixed inset-0 paper-texture opacity-40 z-0 pointer-events-none" />
      
      <div className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center">
        {state === AppState.LOADING && <LoadingScreen progress={progress} />}
        {state === AppState.VALENTINE && <ValentineScreen onAccept={handleAccept} />}
        {state === AppState.REVEAL && <SurpriseScreen content={content} onNavigate={navigateTo} />}
      </div>
    </div>
  );
};

export default App;
