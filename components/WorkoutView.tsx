
import React from 'react';
import { DayOfWeek, Exercise, GroceryList } from '../types';
import { DAYS, getIcon, PROGRAM } from '../constants';
import { Check, TrendingUp, Lock, ShoppingBag, AlertTriangle, ArrowRight, Flame, Wind } from 'lucide-react';

interface WorkoutViewProps {
  currentDay: DayOfWeek;
  setCurrentDay: (d: DayOfWeek) => void;
  exerciseStatus: Record<string, boolean>;
  toggleExercise: (id: string) => void;
  selectedPhase: number;
  currentWeek: number;
  advanceWeek: () => void;
  resetApp?: () => void;
}

export const WorkoutView: React.FC<WorkoutViewProps> = ({ 
  currentDay, 
  setCurrentDay, 
  exerciseStatus,
  toggleExercise,
  selectedPhase,
  currentWeek,
  advanceWeek
}) => {
  
  const schedule = PROGRAM[selectedPhase] || PROGRAM[1];
  const workout = schedule[currentDay];
  
  const phaseNames = ["", "Foundation", "Expansion", "Realization"];
  const phaseTitle = phaseNames[selectedPhase] || "Unknown";
  
  // Phase Ranges: Phase 1 = Weeks 1-4, Phase 2 = Weeks 5-8, Phase 3 = Weeks 9-12
  const phaseRanges: Record<number, {start: number, end: number}> = {
      1: { start: 1, end: 4 },
      2: { start: 5, end: 8 },
      3: { start: 9, end: 12 }
  };
  
  const currentPhaseRange = phaseRanges[selectedPhase];
  const isPastPhase = currentWeek > currentPhaseRange.end;
  const isPreview = selectedPhase > 1 && currentWeek < currentPhaseRange.start;

  const getOverloadDelta = (current?: string, previous?: string) => {
    if (!current || !previous) return null;
    const currNum = parseFloat(current.replace(/[^0-9.]/g, ''));
    const prevNum = parseFloat(previous.replace(/[^0-9.]/g, ''));
    if (isNaN(currNum) || isNaN(prevNum)) return null;
    const delta = currNum - prevNum;
    return delta > 0 ? delta : null;
  };

  // --- Progress Calculation ---
  const totalWarmup = workout?.warmup ? workout.warmup.length : 0;
  const totalExercises = workout ? workout.exercises.length : 0;
  const totalCooldown = workout?.cooldown ? workout.cooldown.length : 0;
  const totalItems = totalWarmup + totalExercises + totalCooldown;

  // Use Namespace W{Week}
  const weekPrefix = `W${currentWeek}`;

  const countCompleted = (exercises: Exercise[] | undefined) => {
      if (!exercises) return 0;
      return exercises.filter(e => exerciseStatus[`ex-${weekPrefix}-${currentDay}-${e.id}`]).length;
  };

  const completedWarmup = countCompleted(workout?.warmup);
  const completedMain = countCompleted(workout?.exercises);
  const completedCooldown = countCompleted(workout?.cooldown);
  const totalCompleted = completedWarmup + completedMain + completedCooldown;

  const progressPercentage = totalItems > 0 
    ? Math.round((totalCompleted / totalItems) * 100) 
    : 0;

  // Reusable Exercise List Component
  const ExerciseSection = ({ title, items, icon: Icon, type }: { title: string, items: Exercise[], icon: any, type: 'warmup' | 'main' | 'cooldown' }) => (
    <div className={`
        mb-8 last:mb-0 
        ${type !== 'main' ? 'bg-white/50 border border-charcoal/5 rounded-xl p-6' : ''}
    `}>
        {type !== 'main' && (
            <div className="flex items-center gap-2 mb-4">
                <Icon className={`w-4 h-4 ${type === 'warmup' ? 'text-amber-500' : 'text-indigo-400'}`} />
                <h4 className="text-xs font-bold uppercase tracking-widest text-charcoal/70">{title}</h4>
            </div>
        )}

        <div className={`space-y-4 ${type === 'main' ? '' : ''}`}>
            {items.map((exercise) => {
                const overload = getOverloadDelta(exercise.weight, exercise.previousWeight);
                const isChecked = exerciseStatus[`ex-${weekPrefix}-${currentDay}-${exercise.id}`] || false;
                
                return (
                <div 
                    key={exercise.id} 
                    onClick={() => !isPastPhase && !isPreview && toggleExercise(exercise.id)}
                    className={`
                    group transition-all duration-500 cursor-pointer
                    ${type === 'main' ? 'border-b border-sage/10 pb-6 last:border-0' : 'p-3 rounded-lg border border-transparent hover:border-charcoal/5 hover:bg-white hover:shadow-sm'}
                    ${overload && type === 'main' ? 'bg-gradient-to-r from-terra/5 to-transparent -mx-6 px-6 py-4 rounded-lg my-[-1rem]' : ''}
                    ${isChecked ? 'opacity-60' : 'opacity-100'}
                    `}
                >
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex flex-col">
                            <span className={`font-medium transition-colors duration-300 ${isChecked ? 'text-charcoal/50 line-through decoration-terra/30' : 'text-charcoal group-hover:text-terra'} ${type === 'main' ? 'text-lg' : 'text-sm'}`}>
                                {exercise.name}
                            </span>
                            {type === 'main' && <span className="text-xs text-sage uppercase tracking-wide">Target: {exercise.target}</span>}
                        </div>
                        
                        <div className={`
                            w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-300 ml-4 shrink-0
                            ${isChecked 
                                ? 'bg-terra border-terra text-white scale-105 shadow-sm' 
                                : 'bg-transparent border-sage/20 group-hover:border-terra/50'}
                        `}>
                             {isChecked && <Check className="w-3.5 h-3.5" />}
                        </div>
                    </div>

                    <div className="flex items-center justify-between mt-1">
                        <div className="flex items-center gap-3">
                            {exercise.weight && (
                                <div className={`font-bold flex items-center gap-2 ${isChecked ? 'text-terra/60' : 'text-terra'} ${type === 'main' ? 'text-lg' : 'text-xs'}`}>
                                    {exercise.weight}
                                    {overload && (
                                        <div className="flex items-center gap-1 bg-terra/10 px-2 py-0.5 rounded-full border border-terra/20">
                                            <TrendingUp className="w-3 h-3 text-terra" />
                                            <span className="text-[10px] font-bold text-terra">+{overload}</span>
                                        </div>
                                    )}
                                </div>
                            )}
                            
                            {exercise.note && (
                                <span className="text-[10px] text-sage font-medium uppercase tracking-wide bg-sand px-2 py-0.5 rounded-md">{exercise.note}</span>
                            )}
                        </div>

                         <div className="flex gap-2">
                            <span className="bg-sand text-charcoal/80 px-2 py-0.5 rounded-full text-[10px] font-semibold">{exercise.sets} Sets</span>
                            <span className="bg-sand text-charcoal/80 px-2 py-0.5 rounded-full text-[10px] font-semibold">{exercise.reps} Reps</span>
                        </div>
                    </div>
                </div>
                );
            })}
        </div>
    </div>
  );

  // Grocery List Component
  const NourishmentArchitecture = ({ list }: { list: GroceryList }) => (
    <div className="mt-8 bg-surface rounded-2xl overflow-hidden shadow-soft border border-charcoal/5">
        <div className="p-6 bg-sand/30 border-b border-sage/10 flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-terra" />
            <h3 className="font-serif text-xl italic text-charcoal">Nourishment Architecture</h3>
        </div>
        
        <div className="p-6 grid md:grid-cols-2 gap-8">
            {/* Allowed */}
            <div>
                <h4 className="text-xs uppercase tracking-widest text-terra font-bold mb-4">Sovereign Staples</h4>
                <div className="space-y-4">
                    {Object.entries(list.allowed).map(([category, items]) => (
                        <div key={category}>
                            <span className="text-[10px] uppercase text-sage block mb-1">{category}</span>
                            <div className="flex flex-wrap gap-2">
                                {items.map((item, idx) => (
                                    <span key={idx} className="text-sm font-medium text-charcoal border border-charcoal/10 px-2 py-1 rounded-md bg-white">
                                        {item.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Avoid */}
            <div>
                 <div className="flex items-center gap-2 mb-4">
                    <AlertTriangle className="w-4 h-4 text-sage" />
                    <h4 className="text-xs uppercase tracking-widest text-sage font-bold">Biological Toxin Avoidance</h4>
                 </div>
                 <div className="bg-sand/50 p-4 rounded-xl border border-sage/10">
                    <ul className="space-y-1">
                        {list.avoid.map((item, idx) => (
                            <li key={idx} className="text-sm text-charcoal/70 flex items-center gap-2">
                                <span className="w-1 h-1 rounded-full bg-terra/50"></span>
                                {item}
                            </li>
                        ))}
                    </ul>
                 </div>
            </div>
        </div>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in pb-20">
      
      {/* Top Controls */}
      <div className="flex flex-col gap-6 mb-6">
        <div className="flex justify-between items-start">
            <div className="text-center md:text-left">
               <div className="flex items-center gap-2 mb-1">
                   {isPastPhase ? (
                       <h3 className="font-serif text-2xl italic text-sage line-through decoration-terra/50">Phase Complete</h3>
                   ) : (
                       <h3 className="font-serif text-2xl italic text-charcoal">Phase {selectedPhase}: {phaseTitle}</h3>
                   )}
                   {isPreview && (
                       <span className="bg-sand text-sage text-[10px] uppercase font-bold px-2 py-0.5 rounded-full flex items-center gap-1 border border-sage/20">
                           <Lock className="w-3 h-3" /> Preview
                       </span>
                   )}
               </div>
               <div className="flex items-center gap-3">
                   {isPastPhase ? (
                       <span className="text-xs uppercase tracking-widest text-sage font-bold">Architecture Archived</span>
                   ) : (
                       <span className="text-xs uppercase tracking-widest text-terra font-bold">Week {currentWeek}</span>
                   )}
                   <span className="w-1 h-1 rounded-full bg-sage/30"></span>
                   <p className="text-xs uppercase tracking-widest text-sage">Movement Practice</p>
               </div>
            </div>
        </div>
        
        {/* Progress Bar */}
        {!isPastPhase && !isPreview && (
            <div className="w-full">
                <div className="flex justify-between text-[10px] uppercase tracking-wider text-sage mb-2">
                    <span>Daily Volume</span>
                    <span className="text-terra font-bold">{progressPercentage}%</span>
                </div>
                <div className="h-2 bg-charcoal/5 rounded-full overflow-hidden">
                    <div 
                        className="h-full bg-terra rounded-full transition-all duration-700 ease-out" 
                        style={{ width: `${progressPercentage}%` }}
                    ></div>
                </div>
            </div>
        )}

        {/* Day Selector Chips */}
        <div className="flex justify-center md:justify-start gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {DAYS.map((day) => (
            <button
              key={day}
              onClick={() => setCurrentDay(day)}
              className={`
                min-w-[3rem] h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300
                ${currentDay === day 
                  ? 'bg-terra text-white shadow-md transform scale-105' 
                  : 'bg-white text-sage hover:bg-white/80'}
              `}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Container - Opacity for Past Phases */}
      <div className={`space-y-6 ${isPastPhase ? 'pointer-events-none opacity-75 grayscale-[0.5]' : ''}`}>
      
        {/* Workout Card */}
        {workout ? (
        <div className="bg-surface rounded-2xl overflow-hidden shadow-soft border border-charcoal/5 min-h-[400px] flex flex-col relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-sand rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3 z-0 pointer-events-none"></div>

            <div className="p-8 pb-4 relative z-10">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <h2 className="font-serif text-3xl italic text-charcoal mb-1">{workout.title}</h2>
                        <p className="font-sans text-sm text-sage uppercase tracking-wider">{workout.subtitle}</p>
                    </div>
                    <div className="p-3 bg-sand rounded-full text-terra">
                        {getIcon(workout.iconType)}
                    </div>
                </div>
            </div>

            <div className="flex-1 p-8 pt-2 relative z-10">
                
                {/* 1. WARM UP (Priming) */}
                {workout.warmup && workout.warmup.length > 0 && (
                    <ExerciseSection title="Priming Sequence" items={workout.warmup} type="warmup" icon={Flame} />
                )}

                {/* 2. MAIN WORK (Exercises) */}
                <ExerciseSection title="The Work" items={workout.exercises} type="main" icon={null} />

                {/* 3. COOL DOWN (Downregulation) */}
                {workout.cooldown && workout.cooldown.length > 0 && (
                    <ExerciseSection title="System Downregulation" items={workout.cooldown} type="cooldown" icon={Wind} />
                )}
                
            </div>
        </div>
        ) : (
            <div className="text-center py-20 text-sage italic">Rest Day or No Data</div>
        )}

        {/* --- GROCERY LIST (Only if present) --- */}
        {workout?.groceryList && (
            <NourishmentArchitecture list={workout.groceryList} />
        )}
      
      </div>
      
      {/* --- CEREMONIAL FOOTER: COMPLETE WEEK --- */}
      {!isPastPhase && !isPreview && (
          <div className="pt-8 pb-12 border-t border-sage/10 text-center">
              <p className="text-sage text-xs uppercase tracking-widest mb-4">Architecture of the Sovereign</p>
              <button 
                onClick={advanceWeek}
                className="group relative inline-flex items-center gap-3 px-8 py-4 bg-charcoal text-white rounded-full font-serif italic text-lg hover:bg-terra transition-all duration-500 shadow-soft hover:shadow-lg overflow-hidden"
              >
                  <span className="relative z-10">Complete Week {currentWeek}</span>
                  <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                  <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              </button>
          </div>
      )}

    </div>
  );
};
