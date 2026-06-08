export const GOALS = { kcal: 2150, protein: 150, carbs: 220, fat: 65 };

export type ExerciseTemplate = {
  name: string;
  sets: string;
  reps: string;
  rest: string;
  note?: string;
  movementType?: "BENCH" | "SQUAT" | "DEADLIFT" | "OVERHEAD_PRESS" | "ROW" | "PULL_UP" | "LEG_PRESS" | "CURL" | "OTHER";
};

export type DayTemplate = {
  day: string;
  label: string;
  tag: "Train" | "Rest";
  color: string;
  muscles: string;
  dayType: string;
  weekend?: boolean;
  exercises: ExerciseTemplate[];
};

export const gymDays: DayTemplate[] = [
  {
    day: "Monday",
    label: "PUSH",
    tag: "Train",
    color: "#FF4D00",
    muscles: "Chest - Shoulders - Triceps",
    dayType: "PUSH",
    exercises: [
      { name: "Barbell Bench Press", sets: "4", reps: "6-8", rest: "90s", note: "Main strength lift", movementType: "BENCH" },
      { name: "Incline Dumbbell Press", sets: "3", reps: "10-12", rest: "60s", note: "Upper chest", movementType: "BENCH" },
      { name: "Cable Fly / Pec Deck", sets: "3", reps: "12-15", rest: "45s", note: "Chest isolation" },
      { name: "Overhead Press", sets: "4", reps: "8-10", rest: "75s", note: "Shoulder strength", movementType: "OVERHEAD_PRESS" },
      { name: "Lateral Raises", sets: "3", reps: "15-20", rest: "30s", note: "Side delts width" },
      { name: "Tricep Pushdown", sets: "3", reps: "12-15", rest: "45s" },
      { name: "Overhead Tricep Extension", sets: "2", reps: "12-15", rest: "45s", note: "Long head" },
    ],
  },
  {
    day: "Tuesday",
    label: "PULL",
    tag: "Train",
    color: "#0066FF",
    muscles: "Back - Biceps - Rear Delts",
    dayType: "PULL",
    exercises: [
      { name: "Deadlift or Romanian DL", sets: "4", reps: "5-6", rest: "120s", note: "King of back exercises", movementType: "DEADLIFT" },
      { name: "Pull-ups / Lat Pulldown", sets: "4", reps: "8-10", rest: "75s", note: "V-taper builder", movementType: "PULL_UP" },
      { name: "Barbell or DB Row", sets: "3", reps: "10-12", rest: "60s", note: "Thickness", movementType: "ROW" },
      { name: "Seated Cable Row", sets: "3", reps: "12-15", rest: "60s", movementType: "ROW" },
      { name: "Face Pulls", sets: "3", reps: "15-20", rest: "30s" },
      { name: "Barbell or DB Curl", sets: "3", reps: "10-12", rest: "45s", movementType: "CURL" },
      { name: "Hammer Curl", sets: "2", reps: "12-15", rest: "45s", note: "Brachialis", movementType: "CURL" },
    ],
  },
  {
    day: "Wednesday",
    label: "LEGS",
    tag: "Train",
    color: "#FF00AA",
    muscles: "Quads - Hamstrings - Glutes - Calves",
    dayType: "LEGS",
    exercises: [
      { name: "Back Squat", sets: "4", reps: "6-8", rest: "120s", note: "Foundation lift", movementType: "SQUAT" },
      { name: "Leg Press", sets: "3", reps: "10-12", rest: "75s", note: "Volume builder", movementType: "LEG_PRESS" },
      { name: "Romanian Deadlift", sets: "3", reps: "10-12", rest: "75s", note: "Hamstring stretch", movementType: "DEADLIFT" },
      { name: "Leg Curl", sets: "3", reps: "12-15", rest: "45s" },
      { name: "Walking Lunges", sets: "3", reps: "12/leg", rest: "60s" },
      { name: "Standing Calf Raise", sets: "4", reps: "15-20", rest: "30s" },
    ],
  },
  {
    day: "Thursday",
    label: "PUSH+ABS",
    tag: "Train",
    color: "#FF4D00",
    muscles: "Chest - Shoulders - Triceps - Core",
    dayType: "PUSH_ABS",
    exercises: [
      { name: "Incline Barbell or DB Press", sets: "4", reps: "8-10", rest: "75s", note: "Slight angle variation", movementType: "BENCH" },
      { name: "Cable Crossover Low-to-High", sets: "3", reps: "12-15", rest: "45s" },
      { name: "Arnold Press", sets: "3", reps: "10-12", rest: "60s", note: "Full shoulder activation", movementType: "OVERHEAD_PRESS" },
      { name: "Cable Lateral Raise", sets: "3", reps: "15-20", rest: "30s" },
      { name: "Tricep Dip", sets: "3", reps: "10-12", rest: "60s" },
      { name: "Plank", sets: "3", reps: "45-60s", rest: "30s", note: "Core stability" },
      { name: "Hanging Leg Raise", sets: "3", reps: "15-20", rest: "45s", note: "Lower abs" },
      { name: "Cable Crunch", sets: "3", reps: "15-20", rest: "45s", note: "Upper abs" },
    ],
  },
  { day: "Friday", label: "FAMILY", tag: "Rest", color: "#22C55E", muscles: "No training - social day", dayType: "REST", weekend: true, exercises: [] },
  { day: "Saturday", label: "FAMILY", tag: "Rest", color: "#22C55E", muscles: "No training - social day", dayType: "REST", weekend: true, exercises: [] },
  { day: "Sunday", label: "FAMILY", tag: "Rest", color: "#22C55E", muscles: "No training - social day", dayType: "REST", weekend: true, exercises: [] },
];

export const homeWorkouts = [
  { id: "upper", label: "UPPER BODY", color: "#FF4D00", duration: "35-40 min", level: "No equipment", description: "Chest, shoulders, triceps, biceps", exercises: ["Push-ups", "Wide Push-ups", "Diamond Push-ups", "Pike Push-ups", "Doorframe Rows", "Plank", "Superman Hold"] },
  { id: "lower", label: "LOWER BODY", color: "#FF00AA", duration: "30-35 min", level: "No equipment", description: "Quads, glutes, hamstrings, calves", exercises: ["Bodyweight Squat", "Jump Squat", "Bulgarian Split Squat", "Glute Bridge", "Reverse Lunge", "Calf Raise", "Wall Sit"] },
  { id: "fullbody", label: "FULL BODY BURN", color: "#FF8800", duration: "25-30 min", level: "HIIT", description: "High intensity circuit", exercises: ["Burpees", "Mountain Climbers", "Jump Squats", "Push-ups", "High Knees", "Plank to Push-up"] },
  { id: "abs", label: "ABS FOCUS", color: "#0066FF", duration: "20 min", level: "Add-on", description: "Targeted core work", exercises: ["Crunches", "Reverse Crunch", "Bicycle Crunch", "Leg Raises", "Plank", "Russian Twist", "Dead Bug"] },
];

export const mealSlots = [
  { key: "breakfast", label: "Breakfast", time: "Morning" },
  { key: "snack1", label: "Snack", time: "Mid-morning" },
  { key: "lunch", label: "Lunch", time: "Midday" },
  { key: "preworkout", label: "Pre-Workout", time: "Afternoon" },
  { key: "dinner", label: "Dinner", time: "Evening" },
  { key: "snack2", label: "Evening Snack", time: "Night" },
] as const;

export const tunisianGuide = [
  { dish: "Couscous", verdict: "GOOD", color: "#22C55E", note: "Great post-workout carb when the portion stays controlled.", tips: ["One medium plate", "Half plate vegetables", "Palm-sized meat portion", "Skip the second serving"] },
  { dish: "Chakchouka", verdict: "EXCELLENT", color: "#22C55E", note: "High protein, high fiber, low calorie when oil is controlled.", tips: ["Eggs plus vegetables are ideal", "Use one slice of bread max", "Watch added olive oil"] },
  { dish: "Lablabi", verdict: "MODERATE", color: "#F59E0B", note: "Nutritious, but bread and oil can push calories up quickly.", tips: ["Keep chickpeas", "Reduce bread", "Go easy on oil"] },
  { dish: "Brik", verdict: "LIMIT", color: "#F59E0B", note: "Fine occasionally; the fried pastry is the main calorie load.", tips: ["One brik max", "Do not make it the main meal", "Balance with lighter food later"] },
  { dish: "Grilled Meat/Fish", verdict: "EXCELLENT", color: "#22C55E", note: "Lean grilled protein is perfect for recomp days.", tips: ["Choose grilled over fried", "Add salad or vegetables", "Keep sauces moderate"] },
  { dish: "Assida / Sweets", verdict: "MINIMIZE", color: "#EF4444", note: "Use the 80/20 rule; small taste, no guilt spiral.", tips: ["Small portion", "Skip extra rice or bread at that meal", "Move on at the next meal"] },
];
