
import React from 'react';
import { SurpriseMessage, AppState } from '../types';

interface SurpriseScreenProps {
  content: SurpriseMessage | null;
  onNavigate: (state: AppState) => void;
}

const SurpriseScreen: React.FC<SurpriseScreenProps> = ({ content, onNavigate }) => {
  // Texto exacto solicitado por el usuario
  const displayContent = {
    title: "¡Mi corazón late por ti!",
    body: "Me siento muy afortunado de haberte conocido eres lo mejor que me paso y te amo demasiado. Quiero pasar este día a tu lado y hagamos que este san valentín sea inolvidable.",
    signature: "Tintín"
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Nuestra Historia - Majose & Tintín',
          text: '¡Mira nuestra invitación especial para San Valentín!',
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('¡Enlace copiado al portapapeles!');
    }
  };

  const handleTintinse = () => {
    window.open("https://www.canva.com/design/DAHA5KtE3IQ/FiXMHnqGqyqcVAYtV1bhUQ/edit?utm_content=DAHA5KtE3IQ&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton", "_blank");
  };

  return (
    <div className="flex flex-col items-center justify-center w-full min-h-screen animate-in fade-in duration-1000 bg-[#fff9f9] p-6 pb-28">
      
      {/* Barra de Navegación Superior */}
      <div className="fixed top-0 w-full max-w-md flex items-center justify-between p-4 z-20">
        <button 
          onClick={() => onNavigate(AppState.VALENTINE)}
          className="text-primary flex size-12 shrink-0 items-center justify-center cursor-pointer hover:bg-primary/5 rounded-full transition-colors active:scale-90"
        >
          <span className="material-symbols-outlined text-3xl">arrow_back</span>
        </button>
        <button 
          onClick={handleShare}
          className="flex items-center justify-center rounded-full h-10 w-10 bg-primary/10 text-primary hover:bg-primary/20 transition-all active:scale-90"
        >
          <span className="material-symbols-outlined text-xl">share</span>
        </button>
      </div>

      {/* Contenedor de Contenido Principal - SE MANTIENE TODO IGUAL */}
      <main className="flex-1 w-full max-w-md flex flex-col items-center justify-center animate-fade-up">
        <div className="paper-texture w-full rounded-[2.5rem] elegant-border shadow-2xl p-8 relative overflow-hidden flex flex-col items-center text-center bg-white border border-primary/5">
          
          <div className="relative w-52 h-52 mb-6">
            <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
            <img 
              alt="Snoopy con corazones" 
              className="w-full h-full object-contain relative z-10" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvsJ2_v37ulrmhHdtm-BFmEIsbnlwe_zw2UxVRGUD6Dnb1mSVAR1JoRmb-NRpFq-2M2feOgDFrZRKI9y9e_1O-xc3sLtkWfBTvFl38-jtpqWiSUukYVl8ENzLKIlf3aSd9MaKsrxLciJT1Zuud-sAKhWU1Ha7ZT13o_KguG7QrYHeSU2wNokR8tstib9xwpwqowJLb59U6qdbX41jRIWUYJkp5WO_TZwKQnu7rFK9PAqU5bpLK2Y4gjNo8alJhljprdjX8lxPI2BHc"
            />
            <span className="material-symbols-outlined absolute -top-1 -right-1 text-primary text-4xl animate-pulse fill-1">favorite</span>
          </div>

          <h1 className="text-primary tracking-tight text-4xl font-bold leading-tight mb-2">¡Es una Cita!</h1>
          
          <div className="flex items-center gap-3 mb-6 opacity-30">
            <div className="h-[1.5px] w-10 bg-primary"></div>
            <span className="material-symbols-outlined text-primary text-lg fill-1">favorite</span>
            <div className="h-[1.5px] w-10 bg-primary"></div>
          </div>

          <div className="space-y-4 mb-8">
            <p className="text-stone-800 text-2xl font-bold leading-tight">{displayContent.title}</p>
            <p className="text-stone-600 text-lg italic leading-relaxed font-serif font-medium px-2">
              "{displayContent.body}"
            </p>
          </div>

          <div className="w-full p-5 border-2 border-dashed border-primary/20 rounded-3xl flex flex-col items-center bg-[#fffafa]">
            <span className="text-primary font-bold text-[10px] uppercase tracking-[0.3em] mb-1">SAVE THE DATE</span>
            <p className="text-stone-800 font-bold text-2xl">14 de Febrero, 2024</p>
            <p className="text-stone-600 font-medium text-lg mt-1">Estación Solanda</p>
            <p className="text-stone-500 text-sm">11:00 AM</p>
          </div>

          <div className="mt-8 flex flex-col items-center">
            <div className="h-10 w-[1.5px] bg-gradient-to-b from-primary/30 to-transparent mb-3"></div>
            <p className="italic text-stone-500 text-sm font-serif">Por siempre tuyo,</p>
            <p className="text-primary font-bold text-2xl mt-1 italic font-hand">{displayContent.signature}</p>
          </div>
        </div>

        {/* Botón Tintinse <3 - SE MANTIENE IGUAL, pero ahora abre el vínculo */}
        <button 
          onClick={handleTintinse}
          className="mt-8 mb-12 flex w-full max-w-[320px] cursor-pointer items-center justify-center rounded-full h-16 bg-primary text-white shadow-xl shadow-primary/30 hover:bg-primary-dark transition-all gap-3 text-lg font-bold active:scale-95"
        >
          <span className="material-symbols-outlined text-2xl fill-1">favorite</span>
          <span>Tintinse &lt;3</span>
        </button>
      </main>

      {/* Navegación Inferior - Solo el corazón de inicio */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 flex justify-center border-t-2 border-primary/5 bg-white/95 backdrop-blur-md pb-8 pt-3 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
        <button 
          onClick={() => onNavigate(AppState.REVEAL)}
          className="flex flex-col items-center justify-center text-primary transition-all active:scale-90 px-12"
        >
          <span className="material-symbols-outlined text-4xl fill-1">favorite</span>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] mt-1">Inicio</span>
        </button>
      </nav>
    </div>
  );
};

export default SurpriseScreen;
