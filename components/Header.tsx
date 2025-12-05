
import React from 'react';
import { AppView } from '../types';
import { ArrowLeft } from 'lucide-react';

interface HeaderProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  currentWeek?: number; // Added optional prop for dynamic week display
}

export const Header: React.FC<HeaderProps> = ({ currentView, onNavigate, currentWeek = 1 }) => {
  const isHub = currentView === 'HUB';

  return (
    <header className="relative w-full h-40 md:h-56 overflow-hidden flex flex-row items-center justify-between pb-6 px-6 md:px-12 rounded-b-3xl shadow-soft z-10 bg-sand transition-all duration-500">
      
      {/* Layer 1: Background Image */}
      <div className="absolute inset-0 z-0">
         {/* Fallback color if image fails to load slowly */}
         <div className="absolute inset-0 bg-stone-300"></div>
         <img 
            src="https://www.mattpaynephotography.com/images/xl/Jon-Norris_02.webp" 
            alt="Joshua Tree Landscape"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-100"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.style.display = 'none'; 
            }}
          />
      </div>
      
      {/* Layer 2: Gradient Overlays (z-10) */}
      {/* Gradient 1: Bottom fade to blend with app background */}
      <div className="absolute inset-0 bg-gradient-to-t from-sand via-sand/40 to-transparent z-10 pointer-events-none"></div>
      
      {/* Layer 3: Content (z-20) */}
      <div className="relative z-20 flex flex-row justify-between items-center w-full h-full pt-10">
        
        {/* Left: Brand or Back */}
        <div className="flex items-center gap-4">
          {!isHub && (
            <button 
              onClick={() => onNavigate('HUB')}
              className="w-10 h-10 rounded-full bg-white/50 backdrop-blur-md flex items-center justify-center text-charcoal hover:bg-white hover:text-terra transition-all shadow-sm"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          
          {/* Avatar / Profile Button */}
          <button 
            onClick={() => onNavigate('PROFILE')}
            className={`w-14 h-14 rounded-full bg-terra text-white flex items-center justify-center font-serif text-2xl italic shadow-lg ring-4 ring-white/50 hover:ring-terra/30 transition-all duration-500 shrink-0 ${!isHub ? 'scale-0 w-0 h-0 opacity-0 overflow-hidden' : 'scale-100 opacity-100'}`}
          >
            A
          </button>
          
          <div className="flex flex-col justify-center h-full pt-1">
            <h1 className="font-serif text-3xl md:text-4xl italic text-charcoal tracking-tight drop-shadow-sm leading-none">Annie</h1>
            <span className="font-sans text-[10px] md:text-xs tracking-[0.2em] uppercase text-charcoal/80 font-semibold mix-blend-multiply mt-1">Desert Sovereign</span>
          </div>
        </div>

        {/* Right: Context or Phase */}
        <div className="flex flex-col items-end text-right">
          {isHub ? (
             <div className="hidden md:block">
                 <span className="text-[10px] uppercase tracking-widest text-charcoal/60">Week {currentWeek}</span>
             </div>
          ) : (
            <span className="font-serif italic text-lg text-charcoal/80">{currentView.replace(/_/g, " ")}</span>
          )}
        </div>
      </div>
    </header>
  );
};
