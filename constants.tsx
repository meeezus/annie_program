
import { WeeklySchedule, DayOfWeek, RitualItem, Program } from './types';
import { Dumbbell, Heart, Mountain, Activity, BatteryCharging, Wind } from 'lucide-react';
import React from 'react';

export const DAYS: DayOfWeek[] = ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'];

export const DEFAULT_MORNING_RITUALS: RitualItem[] = [
  { id: 'm1', label: 'Hydration Elixir', sub: 'Water + Salt + Lemon', completed: false },
  { id: 'm2', label: 'Somatic Check-in', sub: 'Brief Body Scan', completed: false },
  { id: 'm3', label: 'Protein Anchor', sub: '30g Before Caffeine', completed: false },
];

export const DEFAULT_EVENING_RITUALS: RitualItem[] = [
  { id: 'e1', label: 'Digital Sunset', sub: 'No Screens 1h pre-sleep', completed: false },
  { id: 'e2', label: 'Brain Dump', sub: 'Close Open Loops', completed: false },
  { id: 'e3', label: 'Magnesium/Glycine', sub: 'Parasympathetic Support', completed: false },
];

const PHASE_1_SCHEDULE: WeeklySchedule = {
  'Day 1': {
    title: "Anabolic Prime",
    subtitle: "Focus: Violent concentric speed",
    iconType: 'strength',
    warmup: [
        { id: 'w_p1_d1_1', name: "Box Breathing", target: "CNS", sets: "2", reps: "Mins", weight: "N/A", note: "Regulate" },
        { id: 'w_p1_d1_2', name: "90/90 Hip Switch", target: "Hips", sets: "1", reps: "10", weight: "BW" },
        { id: 'w_p1_d1_3', name: "Empty Bar Squats", target: "Pattern", sets: "2", reps: "10", weight: "45 lbs", note: "Slow tempo" },
    ],
    exercises: [
      { id: 'p1_m1', name: "Back Squat", target: "Legs", sets: "5", reps: "5", weight: "95 lbs", previousWeight: "90 lbs", note: "+5lbs/week (Linear)" },
      { id: 'p1_m2', name: "Rack Pulls or Deadlift", target: "Posterior Chain", sets: "3", reps: "5", weight: "135 lbs", note: "Focus on hinge mechanics" },
      { id: 'p1_m3', name: "Pull-Up Eccentrics", target: "Lats/Neural", sets: "4", reps: "3", weight: "BW", note: "Jump up, lower 5-8s" },
    ],
    cooldown: [
        { id: 'c_p1_d1_1', name: "Dead Hang", target: "Spine", sets: "1", reps: "60s", weight: "BW" },
        { id: 'c_p1_d1_2', name: "Couch Stretch", target: "Quads/Hip Flexor", sets: "1", reps: "2 min/side", weight: "BW" },
    ]
  },
  'Day 2': {
    title: "Gas Tank",
    subtitle: "Zone 2 Cardio",
    iconType: 'cardio',
    warmup: [
        { id: 'w_p1_d2_1', name: "Leg Swings", target: "Hips", sets: "1", reps: "20", weight: "BW" },
    ],
    exercises: [
      { id: 'p1_t1', name: "Peloton Ride", target: "Aerobic Base", sets: "45", reps: "Mins", weight: "60-70% HR", note: "Conversational pace" },
    ],
    cooldown: [
        { id: 'c_p1_d2_1', name: "Foam Roll", target: "Legs", sets: "1", reps: "5 mins", weight: "N/A" },
    ]
  },
  'Day 3': {
    title: "Active Recovery",
    subtitle: "Pilates & Mobility",
    iconType: 'mobility',
    exercises: [
      { id: 'p1_w1', name: "Pilates Session", target: "Core/Hips", sets: "45", reps: "Mins", weight: "N/A", note: "Movement, not stress" },
    ]
  },
  'Day 4': {
    title: "Anabolic Secondary",
    subtitle: "Upper Structure",
    iconType: 'strength',
    warmup: [
        { id: 'w_p1_d4_1', name: "Band Pull Aparts", target: "Shoulders", sets: "2", reps: "15", weight: "Band" },
        { id: 'w_p1_d4_2', name: "Scapular Pushups", target: "Shoulders", sets: "2", reps: "10", weight: "BW" },
    ],
    exercises: [
      { id: 'p1_th1', name: "Overhead Press", target: "Shoulders", sets: "3", reps: "8", weight: "45 lbs", previousWeight: "40 lbs" },
      { id: 'p1_th2', name: "Inverted Rows", target: "Mid-Back", sets: "3", reps: "12", weight: "BW", note: "Horizontal pull balance" },
      { id: 'p1_th3', name: "Deadhangs", target: "Grip/Lats", sets: "3", reps: "Max Time", weight: "BW", note: "Target: 60s" },
    ],
    cooldown: [
        { id: 'c_p1_d4_1', name: "Thoracic Extension", target: "Spine", sets: "1", reps: "2 mins", weight: "Roller" },
    ]
  },
  'Day 5': {
    title: "Accessory / Skill",
    subtitle: "Home Protocol",
    iconType: 'skill',
    warmup: [
        { id: 'w_p1_d5_1', name: "Wrist Prep", target: "Joints", sets: "1", reps: "2 mins", weight: "BW" },
    ],
    exercises: [
      { id: 'p1_f1', name: "Banded Pull-Ups", target: "Pull Pattern", sets: "5", reps: "5", weight: "Heavy Band", note: "Perfect mechanics" },
      { id: 'p1_f2', name: "Air Squat Volume", target: "Rhythm", sets: "3", reps: "30", weight: "BW", note: "Focus on breathing" },
    ]
  },
  'Day 6': {
    title: "A-Tier Recovery",
    subtitle: "Nature Exposure",
    iconType: 'nature',
    exercises: [
      { id: 'p1_s1', name: "Outdoor Hike", target: "Mind/Soul", sets: "60+", reps: "Mins", weight: "N/A", note: "Get sunlight" },
    ]
  },
  'Day 7': {
    title: "S+ Tier Recovery",
    subtitle: "Total Rest",
    iconType: 'rest',
    exercises: [
      { id: 'p1_su1', name: "Meal Prep", target: "Nutrition", sets: "1", reps: "Session", weight: "N/A", note: "Prepare for the week" },
    ],
    groceryList: {
        allowed: {
            "Proteins": [
                { name: "grass‑fed beef" }, { name: "lamb" }, { name: "eggs" }, { name: "wild salmon" }, { name: "sardines" }
            ],
            "Seafood": [
                { name: "oysters" }, { name: "mussels" }, { name: "mackerel", note: "DHA/copper" }
            ],
            "Organs": [
                 { name: "beef liver", note: "2x/week" }
            ],
            "Carbs": [
                { name: "rice / noodles" }, { name: "sweet potato" }, { name: "squash" }, { name: "fruit" }, { name: "raw honey" }
            ],
            "Fats": [
                { name: "ghee" }, { name: "olive oil" }, { name: "coconut oil" }
            ],
            "Vegetables": [
                { name: "carrot" }, { name: "beets" }, { name: "arugula" }, { name: "dandelion" }, { name: "crucifers" }, { name: "white button mushrooms" }
            ],
            "Herbs": [
                 { name: "turmeric" }, { name: "rosemary" }, { name: "ginger" }, { name: "nettle" }, { name: "saffron" }, { name: "chamomile" }
            ]
        },
        avoid: [
            "seed oils", "plastics", "processed grains", "excess caffeine",
            "Monopotassium glutamate", "Wheat gluten", "Maltodextrin", "Modified food starch", "Corn starch/syrup",
            "Barley malt", "Calcium caseinate", "Rice syrup", "Xanthan gum", "Pectin", "Carrageenan", "Bouillon", "Citric acid"
        ]
    }
  }
};

const PHASE_2_SCHEDULE: WeeklySchedule = {
  'Day 1': {
    title: "Volume Density",
    subtitle: "Metabolic Capacity",
    iconType: 'strength',
    warmup: [
        { id: 'w_p2_d1_1', name: "Dynamic Squat Stretch", target: "Legs", sets: "1", reps: "10", weight: "BW" },
        { id: 'w_p2_d1_2', name: "Ramp Up Sets", target: "CNS", sets: "3", reps: "5", weight: "Bar -> 95lbs" },
    ],
    exercises: [
      { id: 'p2_m1', name: "Back Squat (Cluster Sets)", target: "Legs", sets: "5-8", reps: "Mins", weight: "135 lbs", note: "3 reps, rest 20s, repeat. Aim for 30+ total." },
      { id: 'p2_m2', name: "Pull-Ups (Assisted Speed)", target: "Power", sets: "6", reps: "2", weight: "Band", note: "Violent concentric speed" },
    ],
    cooldown: [
         { id: 'c_p2_d1_1', name: "Deep Squat Hold", target: "Hips", sets: "1", reps: "2 mins", weight: "BW" }
    ]
  },
  'Day 2': {
    title: "VO2 Maxxing",
    subtitle: "High Intensity Intervals",
    iconType: 'cardio',
    exercises: [
      { id: 'p2_t1', name: "Peloton Intervals", target: "VO2 Max", sets: "3", reps: "Rounds", weight: "N/A", note: "3m Hard / 3m Easy. 20m Total." },
    ]
  },
  'Day 3': {
    title: "Strength Support",
    subtitle: "Heavy Basics",
    iconType: 'strength',
    exercises: [
      { id: 'p2_w1', name: "Deadlift", target: "Posterior Chain", sets: "3", reps: "3", weight: "Heavy", note: "Maintain form" },
      { id: 'p2_w2', name: "Lat Pulldowns", target: "Lats", sets: "4", reps: "8", weight: "Heavy", note: "Hypertrophy focus" },
    ]
  },
  'Day 4': {
    title: "Active Recovery",
    subtitle: "Mobility",
    iconType: 'mobility',
    exercises: [
      { id: 'p2_th1', name: "Pilates / Yoga", target: "Recovery", sets: "45", reps: "Mins", weight: "N/A" },
    ]
  },
  'Day 5': {
    title: "The Grind",
    subtitle: "Hybrid Conditioning",
    iconType: 'skill',
    exercises: [
      { id: 'p2_f1', name: "Goblet Squats", target: "Mental/Legs", sets: "2", reps: "20-25", weight: "Moderate", note: "High rep conditioning" },
      { id: 'p2_f2', name: "Flexed Arm Hang", target: "Static Strength", sets: "3", reps: "Max Time", weight: "BW", note: "Chin over bar" },
    ]
  },
  'Day 6': {
    title: "B-Tier Recovery",
    subtitle: "Social / Nature",
    iconType: 'nature',
    exercises: [
      { id: 'p2_s1', name: "Active Fun", target: "Soul", sets: "1", reps: "Event", weight: "N/A" },
    ]
  },
  'Day 7': {
    title: "S+ Tier Recovery",
    subtitle: "Deep Rest",
    iconType: 'rest',
    exercises: [
      { id: 'p2_su1', name: "Sleep Focus", target: "Recovery", sets: "9+", reps: "Hours", weight: "N/A" },
    ]
  }
};

const PHASE_3_SCHEDULE: WeeklySchedule = {
  'Day 1': {
    title: "Simulation",
    subtitle: "Specificity Practice",
    iconType: 'strength',
    warmup: [
         { id: 'w_p3_d1_1', name: "Visualisation", target: "Mind", sets: "1", reps: "5 mins", weight: "N/A" },
         { id: 'w_p3_d1_2', name: "General Warmup", target: "Body", sets: "1", reps: "10 mins", weight: "N/A" },
    ],
    exercises: [
      { id: 'p3_m1', name: "Birthday Squat Practice", target: "Specific Endurance", sets: "1", reps: "30-40", weight: "95-105 lbs", note: "Learn to rest standing" },
      { id: 'p3_m2', name: "Pull-Up Test", target: "Max Strength", sets: "1", reps: "1", weight: "Light Band", note: "Test mechanics" },
    ]
  },
  'Day 2': {
    title: "Taper Cardio",
    subtitle: "Maintenance",
    iconType: 'cardio',
    exercises: [
      { id: 'p3_t1', name: "Light Spin", target: "Blood Flow", sets: "30", reps: "Mins", weight: "Easy", note: "Flush legs" },
    ]
  },
  'Day 3': {
    title: "Mobility",
    subtitle: "Joint Prep",
    iconType: 'mobility',
    exercises: [
      { id: 'p3_w1', name: "Deep Stretch", target: "Hips/Shoulders", sets: "30", reps: "Mins", weight: "N/A" },
    ]
  },
  'Day 4': {
    title: "Priming",
    subtitle: "CNS Activation",
    iconType: 'skill',
    exercises: [
      { id: 'p3_th1', name: "Jump Squats", target: "Power", sets: "3", reps: "3", weight: "BW", note: "Explosive" },
      { id: 'p3_th2', name: "Band Pull Aparts", target: "Activation", sets: "3", reps: "15", weight: "Light" },
    ]
  },
  'Day 5': {
    title: "Rest",
    subtitle: "Load Management",
    iconType: 'rest',
    exercises: [
      { id: 'p3_f1', name: "Nothing", target: "CNS", sets: "0", reps: "0", weight: "N/A", note: "Visualise success" },
    ]
  },
  'Day 6': {
    title: "Rest",
    subtitle: "Load Management",
    iconType: 'rest',
    exercises: [
      { id: 'p3_s1', name: "Walking", target: "Flow", sets: "20", reps: "Mins", weight: "N/A", note: "Keep moving lightly" },
    ]
  },
  'Day 7': {
    title: "THE TEST",
    subtitle: "Realization Day",
    iconType: 'strength',
    warmup: [
        { id: 'w_p3_d7_1', name: "Full Ritual", target: "State", sets: "1", reps: "20 mins", weight: "N/A" }
    ],
    exercises: [
      { id: 'p3_su1', name: "Strict Pull-Up", target: "Goal 1", sets: "1", reps: "1", weight: "BW", note: "Fresh CNS" },
      { id: 'p3_su2', name: "Birthday Squats", target: "Goal 2", sets: "1", reps: "Age", weight: "BW", note: "Give everything" },
    ]
  }
};

export const PROGRAM: Program = {
  1: PHASE_1_SCHEDULE,
  2: PHASE_2_SCHEDULE,
  3: PHASE_3_SCHEDULE
};

export const getIcon = (type: string, className?: string) => {
  const props = { className: className || "w-6 h-6" };
  switch (type) {
    case 'strength': return <Dumbbell {...props} />;
    case 'cardio': return <Heart {...props} />;
    case 'mobility': return <Wind {...props} />;
    case 'skill': return <Activity {...props} />;
    case 'nature': return <Mountain {...props} />;
    case 'rest': return <BatteryCharging {...props} />;
    default: return <Activity {...props} />;
  }
};
