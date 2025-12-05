
import React, { useEffect } from 'react';
import { Header } from './components/Header';
import { Welcome } from './components/Welcome';
import { WorkoutView } from './components/WorkoutView';
import { Rituals } from './components/Rituals';
import { ProfileView } from './components/ProfileView';

import { useLocalStorage } from './hooks/useLocalStorage';
import { 
  UserProfile, 
  DayOfWeek, 
  AppView, 
  DailyRituals, 
  ZhiState 
} from './types';
import { DEFAULT_MORNING_RITUALS, DEFAULT_EVENING_RITUALS } from './constants';

const App: React.FC = () => {
  // --- State Management ---
  const [currentView, setCurrentView] = React.useState<AppView>('HUB');
  
  // Temporal State (The Engine)
  const [currentWeek, setCurrentWeek] = useLocalStorage<number>('annie_current_week_v2', 1);

  // Phase Management
  // Phase is derived from Week, but can be overridden for "Previewing"
  const [selectedPhase, setSelectedPhase] = React.useState<number>(1);
  
  // Auto-Update Phase based on Current Week
  useEffect(() => {
    if (currentWeek >= 1 && currentWeek <= 4) setSelectedPhase(1);
    else if (currentWeek >= 5 && currentWeek <= 8) setSelectedPhase(2);
    else if (currentWeek >= 9) setSelectedPhase(3);
  }, [currentWeek]);

  // Profile
  const [userProfile, setUserProfile] = useLocalStorage<UserProfile>('annie_profile', {
    bodyweight: 135,
    age: 42
  });

  // Workout Data
  const [currentDay, setCurrentDay] = React.useState<DayOfWeek>('Day 1');
  
  // Exercise Status: Key = `ex-W{Week}-{Day}-{ExerciseID}`
  const [exerciseStatus, setExerciseStatus] = useLocalStorage<Record<string, boolean>>('annie_exercise_status_v3', {});

  // Ritual Status: Key = `rit-W{Week}-{Day}-{RitualID}`
  const [ritualStatus, setRitualStatus] = useLocalStorage<Record<string, boolean>>('annie_ritual_status_v3', {});

  // Ritual Definitions (Structure only)
  const [rituals, setRituals] = useLocalStorage<DailyRituals>('annie_rituals_def', {
    date: 'DEFINITIONS', 
    morning: DEFAULT_MORNING_RITUALS,
    evening: DEFAULT_EVENING_RITUALS
  });

  // Zhi (Calculated)
  const [zhi, setZhi] = React.useState<ZhiState>({ level: 0, lastUpdated: '' });

  // --- Effects ---

  // Automatic Zhi Calculation
  useEffect(() => {
    // We only care about the CURRENT week's adherence for the "Zhi" Score
    const currentWeekPrefix = `W${currentWeek}`;
    const totalExercisesChecked = Object.keys(exerciseStatus).filter(k => k.includes(currentWeekPrefix) && exerciseStatus[k]).length;
    
    // Simplified score logic for the visual (approx 30 items per week)
    // We'll normalize this a bit so it's not always 100% instantly
    const estimatedTotalItems = 20; // Reduced heuristic since rituals are removed from calculation
    const rawScore = Math.min(100, Math.round(((totalExercisesChecked) / estimatedTotalItems) * 100));

    setZhi({
        level: rawScore,
        lastUpdated: new Date().toISOString()
    });

  }, [exerciseStatus, ritualStatus, currentWeek]);

  // Calculate Progress % for Phase Cards
  const calculatePhaseProgress = (phaseStartWeek: number, durationWeeks: number) => {
    // Logic: If we are PAST this phase, it's 100%. If we are BEFORE, it's 0%.
    if (currentWeek > (phaseStartWeek + durationWeeks - 1)) return 100;
    if (currentWeek < phaseStartWeek) return 0;

    // If we are IN this phase, calculate how far through the weeks we are
    const weeksCompletedInPhase = currentWeek - phaseStartWeek;
    
    // Granular Progress: Add the % of the CURRENT week
    // We use 'zhi.level' as a proxy for the current week's completion percentage
    // Each week is worth (100 / durationWeeks)% of the phase
    const weekWeight = 100 / durationWeeks;
    const currentWeekContribution = (zhi.level / 100) * weekWeight;
    const pastWeeksContribution = (weeksCompletedInPhase / durationWeeks) * 100;

    return Math.min(100, Math.round(pastWeeksContribution + currentWeekContribution));
  };


  const toggleExercise = (exerciseId: string) => {
    // Namespaced by Week to allow history
    const key = `ex-W${currentWeek}-${currentDay}-${exerciseId}`;
    setExerciseStatus((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const advanceWeek = () => {
    if (currentWeek < 12) {
      setCurrentWeek(prev => prev + 1);
      window.scrollTo(0, 0);
    } else {
      alert("Program Complete. You are a Sovereign.");
    }
  };

  const resetApp = () => {
      // Forcefully reset all state to ensure UI updates immediately
      // without relying on window.location.reload()
      
      // 1. Clear State Hooks
      setCurrentWeek(1);
      setExerciseStatus({});
      setRitualStatus({});
      setUserProfile({ bodyweight: 135, age: 42 });
      setSelectedPhase(1);
      
      // 2. Clear Storage
      localStorage.clear();

      // 3. UI Cleanup
      window.scrollTo(0, 0);
  };

  // --- Render View ---
  const renderView = () => {
    switch (currentView) {
        case 'HUB':
            return (
              <Welcome 
                onNavigate={setCurrentView} 
                zhi={zhi} 
                setSelectedPhase={setSelectedPhase}
                phase1Progress={calculatePhaseProgress(1, 4)}
                phase2Progress={calculatePhaseProgress(5, 4)}
                phase3Progress={calculatePhaseProgress(9, 4)}
                resetApp={resetApp}
              />
            );
        case 'WORKOUT':
            return (
                <WorkoutView 
                    currentDay={currentDay}
                    setCurrentDay={setCurrentDay}
                    exerciseStatus={exerciseStatus}
                    toggleExercise={toggleExercise}
                    selectedPhase={selectedPhase}
                    currentWeek={currentWeek}
                    advanceWeek={advanceWeek}
                    resetApp={resetApp}
                />
            );
        case 'RITUALS':
            return <Rituals data={rituals} setData={setRituals} />;
        case 'PROFILE':
            return <ProfileView userProfile={userProfile} setUserProfile={setUserProfile} resetApp={resetApp} />;
        default:
            return (
                <Welcome 
                    onNavigate={setCurrentView} 
                    zhi={zhi} 
                    setSelectedPhase={setSelectedPhase}
                    phase1Progress={calculatePhaseProgress(1, 4)}
                    phase2Progress={calculatePhaseProgress(5, 4)}
                    phase3Progress={calculatePhaseProgress(9, 4)}
                    resetApp={resetApp}
                />
            );
    }
  };

  return (
    <div className="min-h-screen w-full bg-sand font-sans text-charcoal pb-12 selection:bg-terra/20">
      
      {/* 1. Header (Navigation Aware) */}
      <Header currentView={currentView} onNavigate={setCurrentView} currentWeek={currentWeek} />

      {/* 2. Main Layout */}
      <main className="max-w-[1400px] mx-auto px-6 mt-8 transition-all duration-300 ease-in-out">
        {renderView()}
      </main>

    </div>
  );
};

export default App;
