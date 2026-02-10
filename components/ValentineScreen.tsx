
import React, { useState, useCallback, useRef, useEffect } from 'react';

interface ValentineScreenProps {
  onAccept: () => void;
}

const ValentineScreen: React.FC<ValentineScreenProps> = ({ onAccept }) => {
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [yesScale, setYesScale] = useState(1);
  const [message, setMessage] = useState("Will you be my Valentine, Majose?");
  const [isAccepted, setIsAccepted] = useState(false);
  const noBtnRef = useRef<HTMLButtonElement>(null);

  const messages = [
    "¿Segura?",
    "Piénsalo otra vez...",
    "¡Anda, di que sí!",
    "Te daré un chocolate",
    "¡Me vas a romper el corazón!",
    "¡Última oportunidad!"
  ];

  const moveButton = useCallback(() => {
    if (!noBtnRef.current) return;

    // Viewport dimensions
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Button dimensions
    const btnRect = noBtnRef.current.getBoundingClientRect();
    const bw = btnRect.width;
    const bh = btnRect.height;

    // Padding to keep away from edges
    const padding = 20;

    // The button is inside a relative div that's centered.
    // Calculate boundaries relative to its natural center.
    const halfW = vw / 2;
    const halfH = vh / 2;

    // Limit range so it doesn't leave the screen
    const maxX = halfW - bw / 2 - padding;
    const maxY = halfH - bh / 2 - padding;

    // Generate new random position
    const newX = (Math.random() - 0.5) * maxX * 1.8;
    const newY = (Math.random() - 0.5) * maxY * 1.8;

    setNoButtonPos({ x: newX, y: newY });
    setYesScale(prev => Math.min(prev + 0.3, 4.5));
    setMessage(messages[Math.floor(Math.random() * messages.length)]);
  }, [messages]);

  const handleYes = () => {
    setIsAccepted(true);
    setTimeout(onAccept, 800);
  };

  return (
    <div className={`relative flex min-h-screen w-full flex-col items-center justify-center p-6 bg-grid-sketch transition-all duration-1000 ${isAccepted ? 'opacity-0 scale-110' : 'opacity-100 scale-100'}`}>
      
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[10%] animate-float opacity-10">
            <span className="material-symbols-outlined text-[120px]">draw</span>
        </div>
        <div className="absolute bottom-[10%] right-[10%] animate-float opacity-10" style={{ animationDelay: '2s' }}>
            <span className="material-symbols-outlined text-[120px]">local_florist</span>
        </div>
      </div>

      {/* Frame Container */}
      <div className="relative group max-w-sm w-full mb-8 animate-fade-up">
        <div className="absolute inset-0 border-2 border-sketch-ink/10 hand-drawn rotate-1 -z-10 bg-white/40" />
        
        <div 
          className="w-full aspect-square bg-center bg-no-repeat bg-contain hand-drawn sketch-shadow relative overflow-hidden" 
          style={{ 
            backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBS5_EAq4xBTVm4b0A-fYKpjDPVIuQQvPFYFjuZZ3rxMvwEq_cUd6c0iB3wCHaQ71ZcrDrpWkccJD8paDiERgPY41xIyD3Sj1vl_0RFP_eznclLyyBZji7s6p3mmRJCxCnaS0p48MBr62dYth2akyyGZxmwS9kjkML7lv1WV8-tWVWA6UvkH4auZ9_2EFHQJLDWOypdhLtN31CzKOAhFS8hlim4KnR9Pcc7HhNldQO4QFCbxP7iCTpZsLlClqYCQ1iRWa6RJFr_RU7r")',
            backgroundColor: '#FFE5B4'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent" />
        </div>
        
        <div className="absolute -top-6 -right-6 animate-heartbeat">
          <span className="material-symbols-outlined text-primary text-6xl drop-shadow-lg fill-1">favorite</span>
        </div>
      </div>

      <div className="text-center z-20 space-y-8 max-w-md">
        <div className="space-y-4">
            <h1 className="text-sketch-ink text-4xl md:text-5xl font-hand leading-tight px-4 transition-all duration-500 min-h-[100px] flex items-center justify-center">
              {message}
            </h1>
            <div className="h-0.5 w-16 bg-primary/20 mx-auto rounded-full" />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-10 min-h-[300px] relative">
          <button 
            onClick={handleYes}
            style={{ transform: `scale(${yesScale})` }}
            className="group relative flex min-w-[160px] cursor-pointer items-center justify-center rounded-full h-16 px-10 bg-primary text-white text-xl font-bold transition-all duration-300 shadow-xl z-30 active:scale-95"
          >
            <span className="truncate">¡Sí!</span>
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>

          <div className="relative">
            <button 
              ref={noBtnRef}
              onMouseEnter={moveButton}
              onClick={moveButton}
              style={{ 
                transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
                transition: 'transform 0.4s cubic-bezier(0.2, 1, 0.3, 1)' 
              }}
              className="flex min-w-[120px] cursor-pointer items-center justify-center rounded-full h-14 px-8 bg-white/90 backdrop-blur-md border-2 border-sketch-ink/5 text-sketch-ink/40 text-lg font-hand hover:text-primary transition-colors will-change-transform shadow-sm"
            >
              <span>No</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ValentineScreen;
