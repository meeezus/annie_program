import React, { useState, useEffect } from 'react';
import { Play, Pause, RefreshCw } from 'lucide-react';

export const Somatic: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes
  const [phase, setPhase] = useState<'IDLE' | 'SCAN' | 'FEEL' | 'RELEASE'>('IDLE');

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
        
        // Phase logic based on time
        if (timeLeft > 90) setPhase('SCAN');
        else if (timeLeft > 30) setPhase('FEEL');
        else setPhase('RELEASE');

      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      setPhase('IDLE');
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(120);
    setPhase('IDLE');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getPrompt = () => {
    switch(phase) {
        case 'IDLE': return "Ready to uncouple narrative from sensation?";
        case 'SCAN': return "Scan the body. Where is the tension?";
        case 'FEEL': return "Observe the sensation physically. Drop the story.";
        case 'RELEASE': return "Breathe into the space. Let it metabolize.";
    }
  };

  return (
    <div className="max-w-xl mx-auto flex flex-col items-center justify-center h-full min-h-[50vh] space-y-12 animate-fade-in">
      
      <div className="text-center space-y-2">
         <h2 className="font-serif text-3xl italic text-charcoal">Somatic Release</h2>
         <p className="text-xs uppercase tracking-widest text-sage">The Valve</p>
      </div>

      {/* Visualizer */}
      <div className="relative w-64 h-64 flex items-center justify-center">
         {/* Outer Pulse */}
         {isActive && (
             <div className="absolute inset-0 bg-terra/20 rounded-full animate-ping opacity-75"></div>
         )}
         {/* Inner Circle */}
         <div className={`
            relative w-48 h-48 bg-surface rounded-full shadow-soft flex items-center justify-center border transition-all duration-1000
            ${isActive ? 'border-terra scale-105' : 'border-charcoal/5'}
         `}>
            <span className="font-serif text-5xl text-charcoal tabular-nums">
                {formatTime(timeLeft)}
            </span>
         </div>
      </div>

      {/* Prompt */}
      <div className="h-16 flex items-center justify-center text-center px-6">
        <p className={`font-serif text-xl italic transition-all duration-500 ${isActive ? 'text-terra' : 'text-sage'}`}>
            {getPrompt()}
        </p>
      </div>

      {/* Controls */}
      <div className="flex gap-6">
        <button 
            onClick={toggleTimer}
            className="w-16 h-16 rounded-full bg-charcoal text-white flex items-center justify-center hover:bg-terra transition-colors shadow-lg"
        >
            {isActive ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
        </button>
        <button 
            onClick={resetTimer}
            className="w-16 h-16 rounded-full bg-surface text-charcoal border border-charcoal/10 flex items-center justify-center hover:border-terra hover:text-terra transition-colors"
        >
            <RefreshCw className="w-6 h-6" />
        </button>
      </div>

    </div>
  );
};