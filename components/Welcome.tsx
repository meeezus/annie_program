
import React from 'react';
import { WelcomeProps } from '../types';
import { Lock, Check } from 'lucide-react';

export const Welcome: React.FC<WelcomeProps> = ({ 
  onNavigate, 
  zhi, 
  setSelectedPhase,
  phase1Progress,
  phase2Progress,
  phase3Progress,
  resetApp
}) => {
  
  // --- Sub-Components ---

  const PhaseCard = ({ 
    phase, 
    name, 
    weeks, 
    status, 
    progress = 0 
  }: { phase: number, name: string, weeks: string, status: 'completed' | 'active' | 'locked', progress?: number }) => {
    
    const isActive = status === 'active';
    const isLocked = status === 'locked';
    const isCompleted = status === 'completed';

    const handleClick = () => {
      setSelectedPhase(phase);
      onNavigate('WORKOUT');
    };

    return (
        <button 
          onClick={handleClick}
          disabled={false} // Allow clicking locked phases as 'preview'
          className={`relative p-6 rounded-xl border transition-all duration-500 flex flex-col justify-between min-h-[140px] w-full text-left
            ${isActive ? 'bg-white border-terra/30 shadow-md ring-1 ring-terra/10 hover:shadow-lg' : ''}
            ${isCompleted ? 'bg-sand border-sage/20 opacity-80' : ''}
            ${isLocked ? 'bg-sand/30 border-transparent opacity-60 grayscale-[0.5] hover:opacity-80 hover:grayscale-0' : ''}
        `}>
            {/* Header */}
            <div className="flex justify-between items-start mb-4 w-full">
                <div>
                    <span className={`text-[10px] font-bold uppercase tracking-widest mb-1 block ${isActive ? 'text-terra' : 'text-sage'}`}>
                        Phase 0{phase}
                    </span>
                    <h4 className="font-serif text-lg text-charcoal">{name}</h4>
                </div>
                {isLocked && <Lock className="w-4 h-4 text-sage/50" />}
                {isCompleted && <div className="p-1 rounded-full bg-sage/20 text-sage"><Check className="w-4 h-4" /></div>}
            </div>

            {/* Footer / Progress */}
            <div className="w-full">
                <div className="flex justify-between text-[10px] uppercase tracking-wide text-sage mb-2 w-full">
                    <span>Weeks {weeks}</span>
                    {isActive && <span className="text-terra font-bold">{progress}%</span>}
                    {isCompleted && <span className="text-sage font-bold">COMPLETE</span>}
                </div>
                
                {/* Bar */}
                <div className="h-1.5 w-full bg-charcoal/5 rounded-full overflow-hidden">
                    {isActive ? (
                        <div className="h-full bg-terra rounded-full transition-all duration-1000 ease-out" style={{ width: `${progress}%` }}></div>
                    ) : isCompleted ? (
                        <div className="h-full bg-sage/50 rounded-full w-full"></div>
                    ) : (
                        <div className="h-full w-0"></div>
                    )}
                </div>
            </div>
        </button>
    );
  };

  // Determine status based on active phase logic from parent (passed via props implicitly through progress/phase logic)
  const getStatus = (phase: number) => {
      if (phase === 1) {
          if (phase1Progress >= 100) return 'completed';
          return 'active'; 
      }
      if (phase === 2) {
          if (phase1Progress < 100) return 'locked';
          if (phase2Progress >= 100) return 'completed';
          return 'active';
      }
      if (phase === 3) {
          if (phase2Progress < 100) return 'locked';
          if (phase3Progress >= 100) return 'completed';
          return 'active';
      }
      return 'locked';
  };

  return (
    <div className="space-y-10 animate-fade-in pb-12 max-w-5xl mx-auto">
      
      {/* 1. Macrocycle Architecture */}
      <div className="space-y-6">
         <div className="flex items-end justify-between px-2">
            <div>
                <h2 className="font-serif text-3xl italic text-charcoal">The Ascent</h2>
                <p className="text-xs uppercase tracking-widest text-sage mt-1">12-Week Protocol</p>
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <PhaseCard 
                phase={1} 
                name="Foundation" 
                weeks="1-4" 
                status={getStatus(1)} 
                progress={phase1Progress} 
             />
             <PhaseCard 
                phase={2} 
                name="Expansion" 
                weeks="5-8" 
                status={getStatus(2)} 
                progress={phase2Progress}
             />
             <PhaseCard 
                phase={3} 
                name="Realization" 
                weeks="9-12" 
                status={getStatus(3)} 
                progress={phase3Progress}
             />
         </div>
      </div>

    </div>
  );
};
