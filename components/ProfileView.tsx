
import React from 'react';
import { UserProfile, Badge } from '../types';
import { Award, Flame, Sun, Dumbbell, Zap, RotateCcw } from 'lucide-react';

interface ProfileProps {
  userProfile: UserProfile;
  setUserProfile: (p: UserProfile) => void;
  resetApp?: () => void;
}

export const ProfileView: React.FC<ProfileProps> = ({ userProfile, setUserProfile, resetApp }) => {
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    // Allow empty string to let user clear input
    if (value === '') {
        setUserProfile({ ...userProfile, [name]: 0 }); 
        return;
    }

    // Only allow numbers
    if (!/^\d+$/.test(value)) return;

    // Remove leading zeros by converting to number
    const numValue = Number(value);
    
    setUserProfile({ 
        ...userProfile, 
        [name]: numValue
    });
  };

  const birthdaySquatLoad = userProfile.bodyweight;
  const birthdaySquatReps = userProfile.age;

  // Mock Badges (In a real app, calculate these based on history state)
  const BADGES: Badge[] = [
    { 
        id: 'b1', 
        title: 'Morning Glory', 
        description: '7 Day Streak: Morning Activation', 
        icon: Sun, 
        isUnlocked: true, 
        progress: 100 
    },
    { 
        id: 'b2', 
        title: 'Iron Sovereign', 
        description: 'Complete Phase 1 (4 Weeks)', 
        icon: Award, 
        isUnlocked: false, 
        progress: 25 
    },
    { 
        id: 'b3', 
        title: 'Momentum Builder', 
        description: '3 Perfect Days in a row', 
        icon: Flame, 
        isUnlocked: true, 
        progress: 100 
    },
    { 
        id: 'b4', 
        title: 'Heavy Lifter', 
        description: 'Log a PR in Squat or Deadlift', 
        icon: Dumbbell, 
        isUnlocked: false, 
        progress: 60 
    }
  ];

  return (
    <div className="max-w-xl mx-auto space-y-12 animate-fade-in pb-20">
       
       {/* Header */}
       <div className="text-center space-y-2">
            <h2 className="font-serif text-3xl italic text-charcoal">Identity</h2>
            <p className="text-xs uppercase tracking-widest text-sage">The Vessel & The Deeds</p>
        </div>

      {/* Inputs */}
      <div className="bg-surface rounded-2xl p-8 shadow-soft border border-charcoal/5">
        <div className="grid grid-cols-2 gap-8">
          <div className="flex flex-col">
            <label className="text-xs uppercase tracking-wide text-sage mb-2">Bodyweight</label>
            <div className="relative">
              <input
                type="text"
                inputMode="numeric"
                name="bodyweight"
                value={userProfile.bodyweight === 0 ? '' : userProfile.bodyweight}
                onChange={handleInputChange}
                className="w-full bg-transparent border-b border-sage/30 py-2 text-2xl font-medium text-charcoal focus:outline-none focus:border-terra transition-colors appearance-none"
                placeholder="0"
              />
              <span className="absolute right-0 bottom-3 text-sm text-sage">lbs</span>
            </div>
          </div>
          <div className="flex flex-col">
            <label className="text-xs uppercase tracking-wide text-sage mb-2">Age</label>
            <div className="relative">
              <input
                type="text"
                inputMode="numeric"
                name="age"
                value={userProfile.age === 0 ? '' : userProfile.age}
                onChange={handleInputChange}
                className="w-full bg-transparent border-b border-sage/30 py-2 text-2xl font-medium text-charcoal focus:outline-none focus:border-terra transition-colors appearance-none"
                placeholder="0"
              />
              <span className="absolute right-0 bottom-3 text-sm text-sage">yrs</span>
            </div>
          </div>
        </div>
      </div>

      {/* Standards */}
      <div className="bg-surface rounded-2xl p-8 shadow-soft border border-charcoal/5 space-y-6">
        <h3 className="font-serif text-xl italic text-charcoal">Performance Standards</h3>
        
        <div className="flex items-center justify-between border-b border-sage/10 pb-4">
            <span className="text-sm uppercase text-sage tracking-wide">Static Goal</span>
            <span className="font-medium text-charcoal">1 Strict Bodyweight Pull-Up</span>
        </div>
        
        <div className="flex items-center justify-between pt-2">
            <span className="text-sm uppercase text-sage tracking-wide">Birthday Squats</span>
            <div className="text-right">
                <span className="font-serif italic text-xl text-charcoal block">{birthdaySquatLoad} lbs</span>
                <span className="text-xs text-terra font-bold">x {birthdaySquatReps} Reps</span>
            </div>
        </div>
      </div>

      {/* Gamification / Milestones */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
            <h3 className="font-serif text-2xl italic text-charcoal">Sovereign Milestones</h3>
            <span className="text-xs uppercase tracking-widest text-sage">Archetypes</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BADGES.map((badge) => (
                <div 
                    key={badge.id}
                    className={`
                        relative p-4 rounded-xl border flex items-center gap-4 transition-all overflow-hidden
                        ${badge.isUnlocked 
                            ? 'bg-white border-terra/30 shadow-sm' 
                            : 'bg-sand/40 border-transparent opacity-70 grayscale'}
                    `}
                >
                    {/* Progress Bar Background for In-Progress */}
                    {!badge.isUnlocked && badge.progress > 0 && (
                        <div 
                            className="absolute bottom-0 left-0 h-1 bg-terra/20" 
                            style={{ width: `${badge.progress}%` }}
                        />
                    )}

                    <div className={`
                        w-12 h-12 rounded-full flex items-center justify-center shrink-0
                        ${badge.isUnlocked ? 'bg-terra text-white shadow-md' : 'bg-sage/20 text-sage'}
                    `}>
                        <badge.icon className="w-6 h-6" />
                    </div>
                    
                    <div>
                        <h4 className={`font-serif text-lg leading-tight ${badge.isUnlocked ? 'text-charcoal' : 'text-sage'}`}>
                            {badge.title}
                        </h4>
                        <p className="text-[10px] uppercase tracking-wide text-sage mt-1">
                            {badge.description}
                        </p>
                    </div>

                    {badge.isUnlocked && (
                        <div className="absolute top-2 right-2">
                            <Zap className="w-3 h-3 text-terra fill-terra" />
                        </div>
                    )}
                </div>
            ))}
        </div>
      </div>

      {/* DANGER ZONE */}
      {resetApp && (
          <div className="pt-12 mt-12 border-t border-sage/10 text-center">
              <p className="text-[10px] uppercase tracking-widest text-red-400 mb-4">Danger Zone</p>
              <button 
                  onClick={() => {
                      if(window.confirm("This will wipe all progress and return to Week 1. Are you sure?")) {
                          resetApp();
                      }
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 transition-colors text-sm font-medium"
              >
                  <RotateCcw className="w-4 h-4" />
                  Reset Protocol
              </button>
          </div>
      )}

    </div>
  );
};
