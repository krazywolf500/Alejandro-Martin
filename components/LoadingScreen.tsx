
import React from 'react';

interface LoadingScreenProps {
  progress: number;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ progress }) => {
  // Dividimos la carga en dos fases para la animación del texto
  const showFirstText = progress < 50;
  const showSecondText = progress >= 55; // Pequeño espacio de tiempo vacío para la transición

  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-center p-6 text-center select-none z-20">
      {/* Animated Content Area */}
      <div className="flex flex-col items-center gap-8 w-full max-w-lg">
        <div className="relative h-32 w-full flex items-center justify-center overflow-hidden">
          {/* Texto 1: Para Majose */}
          <div 
            className={`absolute transition-all duration-1000 ease-in-out flex items-center justify-center w-full ${
              showFirstText ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8 pointer-events-none'
            }`}
          >
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal-soft italic font-medium tracking-tight">
              Para Majose
            </h1>
          </div>

          {/* Texto 2: De Tintín */}
          <div 
            className={`absolute transition-all duration-1000 ease-in-out flex items-center justify-center w-full ${
              showSecondText ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
            }`}
          >
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary italic font-medium tracking-tight">
              De Tintín
            </h1>
          </div>
        </div>

        {/* Pulsing Heart */}
        <div className="pulse-heart flex flex-col items-center justify-center mt-4">
          <span 
            className="material-symbols-outlined text-primary text-6xl fill-1" 
          >
            favorite
          </span>
          <div className="w-12 h-0.5 bg-primary/20 rounded-full mt-2"></div>
        </div>
      </div>

      {/* Progress Section (Bottom) */}
      <div className="absolute bottom-12 flex flex-col items-center gap-4 w-full max-w-xs px-4">
        <div className="w-full h-1 bg-primary/10 rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-300 ease-out rounded-full shadow-[0_0_8px_rgba(238,43,75,0.2)]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-charcoal-soft/60 text-sm font-medium uppercase tracking-[0.2em]">
            Cargando Sorpresa
          </p>
          <p className="text-primary/40 text-xs font-normal italic">
            Preparando algo especial
          </p>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 right-10 opacity-20 rotate-12">
        <span className="material-symbols-outlined text-4xl">edit</span>
      </div>
      <div className="absolute bottom-24 left-10 opacity-10 -rotate-12 animate-float">
        <span className="material-symbols-outlined text-5xl">auto_awesome</span>
      </div>
    </div>
  );
};

export default LoadingScreen;
