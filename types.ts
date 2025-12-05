
export type DayOfWeek = 'Day 1' | 'Day 2' | 'Day 3' | 'Day 4' | 'Day 5' | 'Day 6' | 'Day 7';
export type AppView = 'HUB' | 'WORKOUT' | 'RITUALS' | 'PROFILE' | 'SOMATIC';

export interface Exercise {
  id: string;
  name: string;
  sets: string;
  reps: string;
  target: string;
  weight?: string;
  previousWeight?: string; // New field for Progressive Overload comparison
  note?: string;
}

export interface GroceryItem {
    name: string;
    note?: string;
}
  
export interface GroceryList {
    allowed: Record<string, GroceryItem[]>; // e.g., "Proteins": [...]
    avoid: string[];
}

export interface Workout {
  title: string;
  subtitle: string;
  iconType: 'strength' | 'cardio' | 'mobility' | 'skill' | 'nature' | 'rest';
  warmup?: Exercise[];
  exercises: Exercise[];
  cooldown?: Exercise[];
  groceryList?: GroceryList;
}

export interface WeeklySchedule {
  [key: string]: Workout;
}

export interface Program {
  [phaseId: number]: WeeklySchedule;
}

export interface UserProfile {
  bodyweight: number;
  age: number;
}

// New Ritual Types
export interface RitualItem {
  id: string;
  label: string;
  sub: string;
  completed: boolean;
}

export interface DailyRituals {
  date: string;
  morning: RitualItem[];
  evening: RitualItem[];
}

// Global State wrapper for Zhi (Willpower/Energy)
export interface ZhiState {
  level: number; // 0 to 100
  lastUpdated: string;
}

export interface OpenLoop {
  id: string;
  text: string;
  createdAt: number;
  completed: boolean;
}

export interface VisionEntry {
  text: string;
  lastUpdated: string;
}

// Gamification / Badges
export interface Badge {
    id: string;
    title: string;
    description: string;
    icon: any; 
    isUnlocked: boolean;
    progress: number; // 0-100
}

export interface WorkoutViewProps {
  currentDay: DayOfWeek;
  setCurrentDay: (d: DayOfWeek) => void;
  exerciseStatus: Record<string, boolean>;
  toggleExercise: (id: string) => void;
  selectedPhase: number;
  currentWeek: number;
  advanceWeek: () => void;
  resetApp?: () => void;
}

export interface WelcomeProps {
  onNavigate: (view: AppView) => void;
  zhi: ZhiState;
  setSelectedPhase: (phase: number) => void;
  phase1Progress: number;
  phase2Progress: number;
  phase3Progress: number;
  resetApp?: () => void;
}

export interface ProfileProps {
  userProfile: UserProfile;
  setUserProfile: (p: UserProfile) => void;
  resetApp?: () => void;
  currentWeek?: number;
}
