"use client";

import { useMemo, useState } from "react";
import type { ElementType } from "react";
import { Activity, Beef, CalendarDays, ChevronRight, Dumbbell, Flame, Home, Salad, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { KcalRing, MacroBar } from "@/components/fitness/macro-progress";
import { WorkoutLogDialog } from "@/components/fitness/workout-log-dialog";
import { GOALS, gymDays, homeWorkouts, mealSlots, tunisianGuide } from "@/lib/fitness/plan";
import { cn } from "@/lib/utils";

type Tab = "workout" | "home" | "tracker" | "nutrition" | "weekend";
type MealDraft = { food?: string; weight?: string; protein?: string; carbs?: string; fat?: string };

const tabs: { id: Tab; label: string; icon: ElementType }[] = [
  { id: "workout", label: "Workout", icon: Dumbbell },
  { id: "home", label: "Home", icon: Home },
  { id: "tracker", label: "Tracker", icon: Activity },
  { id: "nutrition", label: "Meals", icon: Salad },
  { id: "weekend", label: "Weekend", icon: Beef },
];

const plannedMeals = [
  { time: "7:30 AM", name: "Breakfast", items: ["4 whole eggs", "2 slices whole grain bread", "Black coffee or green tea"], p: 30, c: 30, f: 16, kcal: 380 },
  { time: "10:30 AM", name: "Snack", items: ["200g Greek yogurt", "30g oats", "Berries or banana"], p: 20, c: 40, f: 3, kcal: 267 },
  { time: "1:00 PM", name: "Lunch", items: ["150g chicken or tuna", "200g rice or quinoa", "Big salad", "1 fruit"], p: 45, c: 70, f: 12, kcal: 572 },
  { time: "4:30 PM", name: "Pre-Workout", items: ["Banana", "1 tbsp peanut butter", "Optional black coffee"], p: 5, c: 32, f: 8, kcal: 220 },
  { time: "8:00 PM", name: "Dinner", items: ["150g lean protein", "Sweet potato or pasta", "Vegetables"], p: 42, c: 58, f: 12, kcal: 508 },
  { time: "10:00 PM", name: "Evening", items: ["Cottage cheese or yogurt", "10-12 almonds"], p: 25, c: 8, f: 10, kcal: 218 },
];

export function FitnessDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>("workout");
  const [activeDay, setActiveDay] = useState(new Date().getDay() === 0 ? 6 : new Date().getDay() - 1);
  const [logOpen, setLogOpen] = useState(false);
  const [trackerDate, setTrackerDate] = useState(new Date().toISOString().slice(0, 10));
  const [expandedMeal, setExpandedMeal] = useState<string | null>("breakfast");
  const [expandedDish, setExpandedDish] = useState<string | null>(null);
  const [entries, setEntries] = useState<Record<string, Record<string, MealDraft>>>({});

  const selectedDay = gymDays[activeDay];
  const dayEntries = entries[trackerDate] ?? {};

  const totals = useMemo(
    () =>
      mealSlots.reduce(
        (acc, slot) => {
          const entry = dayEntries[slot.key] ?? {};
          const protein = Number(entry.protein) || 0;
          const carbs = Number(entry.carbs) || 0;
          const fat = Number(entry.fat) || 0;
          acc.protein += protein;
          acc.carbs += carbs;
          acc.fat += fat;
          acc.kcal += protein * 4 + carbs * 4 + fat * 9;
          return acc;
        },
        { protein: 0, carbs: 0, fat: 0, kcal: 0 },
      ),
    [dayEntries],
  );

  function updateMeal(slot: string, field: keyof MealDraft, value: string) {
    setEntries((current) => ({
      ...current,
      [trackerDate]: {
        ...(current[trackerDate] ?? {}),
        [slot]: { ...(current[trackerDate]?.[slot] ?? {}), [field]: value },
      },
    }));
  }

  return (
    <main className="fitness-shell min-h-screen pb-24 text-foreground">
      <header className="border-b border-border px-4 py-5 text-center">
        <div className="mx-auto h-0.5 w-72 bg-gradient-to-r from-transparent via-primary to-transparent" />
        <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.32em] text-primary">Mon-Thu train - Fri-Sun family + home</p>
        <h1 className="mt-1 text-3xl font-black tracking-tight text-[#F0EAD6] sm:text-4xl">
          Recomp Plan <span className="text-primary">v3</span>
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-xs text-muted-foreground">Gym split, meal tracker, Tunisian food rules, PRs, and stats in one mobile-first dashboard.</p>
      </header>

      <div className="mx-auto max-w-5xl px-3 py-4">
        <nav className="sticky top-0 z-20 -mx-3 mb-4 grid grid-cols-5 gap-1 border-b border-border bg-background/92 px-3 py-2 backdrop-blur">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex h-12 flex-col items-center justify-center gap-1 rounded-md text-[10px] font-black uppercase tracking-wide text-muted-foreground",
                  activeTab === tab.id && "bg-primary text-black shadow-glow",
                )}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </nav>

        {activeTab === "workout" && (
          <section className="space-y-4">
            <div className="grid grid-cols-7 gap-1.5">
              {gymDays.map((day, index) => (
                <button
                  key={day.day}
                  onClick={() => setActiveDay(index)}
                  className={cn("h-16 rounded-md border border-border bg-card p-1 text-center", activeDay === index && "border-primary bg-primary/10")}
                >
                  <div className="text-[9px] font-bold uppercase text-muted-foreground">{day.day.slice(0, 3)}</div>
                  <div className="mt-1 truncate text-[10px] font-black" style={{ color: day.color }}>
                    {day.label}
                  </div>
                </button>
              ))}
            </div>

            <Card className="overflow-hidden border-primary/25 bg-gradient-to-br from-primary/10 to-card">
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.18em]" style={{ color: selectedDay.color }}>
                      {selectedDay.day} - {selectedDay.tag}
                    </p>
                    <CardTitle className="text-2xl">{selectedDay.label}</CardTitle>
                    <p className="mt-1 text-sm text-muted-foreground">{selectedDay.muscles}</p>
                  </div>
                  <CalendarDays className="h-7 w-7 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                {selectedDay.exercises.length > 0 ? (
                  <>
                    <div className="space-y-2">
                      {selectedDay.exercises.map((exercise, index) => (
                        <div key={exercise.name} className="grid grid-cols-[2rem_1fr_auto] items-center gap-3 rounded-lg border border-border bg-[#0d0d0d] p-3">
                          <span className="text-sm font-black" style={{ color: selectedDay.color }}>
                            {index + 1}
                          </span>
                          <div>
                            <div className="font-bold text-[#F0EAD6]">{exercise.name}</div>
                            <div className="text-xs text-muted-foreground">{exercise.note || "Controlled reps, clean form"}</div>
                          </div>
                          <div className="text-right text-xs">
                            <div className="font-black text-foreground">{exercise.sets} x {exercise.reps}</div>
                            <div className="text-muted-foreground">{exercise.rest}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button className="mt-4 w-full" onClick={() => setLogOpen(true)}>
                      <Flame className="h-4 w-4" />
                      Log Workout
                    </Button>
                  </>
                ) : (
                  <div className="rounded-lg border border-greenfit/25 bg-greenfit/10 p-4 text-sm text-greenfit">
                    Family day. Keep protein high, hydrate, and optionally pick a home session.
                  </div>
                )}
              </CardContent>
            </Card>
          </section>
        )}

        {activeTab === "home" && (
          <section className="grid gap-3 sm:grid-cols-2">
            {homeWorkouts.map((workout) => (
              <Card key={workout.id} className="border-border bg-card">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.18em]" style={{ color: workout.color }}>{workout.duration} - {workout.level}</p>
                      <CardTitle>{workout.label}</CardTitle>
                    </div>
                    <Home className="h-5 w-5" style={{ color: workout.color }} />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="mb-3 text-sm text-muted-foreground">{workout.description}</p>
                  <div className="space-y-2">
                    {workout.exercises.map((exercise) => (
                      <div key={exercise} className="flex items-center gap-2 rounded-md bg-[#0d0d0d] px-3 py-2 text-sm">
                        <ChevronRight className="h-4 w-4" style={{ color: workout.color }} />
                        {exercise}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </section>
        )}

        {activeTab === "tracker" && (
          <section className="space-y-4">
            <Input type="date" value={trackerDate} onChange={(event) => setTrackerDate(event.target.value)} className="text-center" />
            <Card className="border-primary/25 bg-gradient-to-br from-primary/10 to-card">
              <CardHeader>
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-primary">Today's progress</p>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <KcalRing current={Math.round(totals.kcal)} />
                  <div className="flex-1 space-y-3">
                    <MacroBar label="Protein" current={Math.round(totals.protein)} goal={GOALS.protein} color="#FF8800" />
                    <MacroBar label="Carbs" current={Math.round(totals.carbs)} goal={GOALS.carbs} color="#0066FF" />
                    <MacroBar label="Fat" current={Math.round(totals.fat)} goal={GOALS.fat} color="#22C55E" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-2">
              {mealSlots.map((slot) => {
                const entry = dayEntries[slot.key] ?? {};
                const kcal = Math.round((Number(entry.protein) || 0) * 4 + (Number(entry.carbs) || 0) * 4 + (Number(entry.fat) || 0) * 9);
                const isOpen = expandedMeal === slot.key;
                return (
                  <Card key={slot.key} className={cn("overflow-hidden", isOpen && "border-primary/40")}>
                    <button className="flex w-full items-center justify-between p-4 text-left" onClick={() => setExpandedMeal(isOpen ? null : slot.key)}>
                      <div>
                        <div className="font-bold text-[#F0EAD6]">{slot.label}</div>
                        <div className="text-xs text-muted-foreground">{entry.food || slot.time}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-black text-primary">{kcal} kcal</div>
                        <ChevronRight className={cn("ml-auto h-4 w-4 text-muted-foreground transition-transform", isOpen && "rotate-90")} />
                      </div>
                    </button>
                    {isOpen && (
                      <CardContent className="space-y-3 border-t border-border pt-4">
                        <Input placeholder="e.g. 3 eggs + couscous + salad" value={entry.food ?? ""} onChange={(event) => updateMeal(slot.key, "food", event.target.value)} />
                        <Input inputMode="numeric" placeholder="Total weight in grams" value={entry.weight ?? ""} onChange={(event) => updateMeal(slot.key, "weight", event.target.value)} />
                        <div className="grid grid-cols-3 gap-2">
                          <Input inputMode="numeric" placeholder="Protein" value={entry.protein ?? ""} onChange={(event) => updateMeal(slot.key, "protein", event.target.value)} />
                          <Input inputMode="numeric" placeholder="Carbs" value={entry.carbs ?? ""} onChange={(event) => updateMeal(slot.key, "carbs", event.target.value)} />
                          <Input inputMode="numeric" placeholder="Fat" value={entry.fat ?? ""} onChange={(event) => updateMeal(slot.key, "fat", event.target.value)} />
                        </div>
                      </CardContent>
                    )}
                  </Card>
                );
              })}
            </div>
          </section>
        )}

        {activeTab === "nutrition" && (
          <section className="space-y-3">
            <div className="grid grid-cols-4 gap-2 rounded-lg border border-primary/25 bg-primary/10 p-3 text-center">
              {[
                ["Calories", "2150", "#FF4D00"],
                ["Protein", "150g", "#FF8800"],
                ["Carbs", "220g", "#0066FF"],
                ["Fat", "65g", "#22C55E"],
              ].map(([label, value, color]) => (
                <div key={label}>
                  <div className="text-lg font-black" style={{ color }}>{value}</div>
                  <div className="text-[9px] uppercase tracking-[0.12em] text-muted-foreground">{label}</div>
                </div>
              ))}
            </div>
            {plannedMeals.map((meal) => (
              <Card key={meal.time}>
                <CardHeader className="flex-row items-center justify-between border-b border-border bg-secondary/50 py-3">
                  <div>
                    <p className="text-[10px] font-bold text-primary">{meal.time}</p>
                    <CardTitle>{meal.name}</CardTitle>
                  </div>
                  <div className="text-sm font-black text-primary">{meal.kcal} kcal</div>
                </CardHeader>
                <CardContent className="pt-3">
                  <ul className="list-disc space-y-1 pl-4 text-sm text-muted-foreground">
                    {meal.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <div className="mt-3 flex gap-4 border-t border-border pt-3 text-xs">
                    <span className="text-accent">Protein: {meal.p}g</span>
                    <span className="text-bluefit">Carbs: {meal.c}g</span>
                    <span className="text-greenfit">Fat: {meal.f}g</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </section>
        )}

        {activeTab === "weekend" && (
          <section className="space-y-3">
            <Card className="border-greenfit/25 bg-greenfit/10">
              <CardContent className="pt-4 text-sm text-greenfit">
                Fri-Sun are smart days: control plate size, keep protein high, and stay social without letting one meal become the whole weekend.
              </CardContent>
            </Card>
            {tunisianGuide.map((dish) => {
              const isOpen = expandedDish === dish.dish;
              return (
                <Card key={dish.dish} className={cn(isOpen && "border-primary/40")}>
                  <button className="flex w-full items-center justify-between p-4 text-left" onClick={() => setExpandedDish(isOpen ? null : dish.dish)}>
                    <div>
                      <div className="font-black text-[#F0EAD6]">{dish.dish}</div>
                      <div className="mt-1 inline-flex rounded border px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.16em]" style={{ color: dish.color, borderColor: `${dish.color}55`, background: `${dish.color}15` }}>
                        {dish.verdict}
                      </div>
                    </div>
                    <ChevronRight className={cn("h-4 w-4 text-muted-foreground transition-transform", isOpen && "rotate-90")} />
                  </button>
                  {isOpen && (
                    <CardContent className="border-t border-border pt-3">
                      <p className="mb-3 text-sm text-muted-foreground">{dish.note}</p>
                      <div className="space-y-2">
                        {dish.tips.map((tip) => (
                          <div key={tip} className="flex gap-2 text-sm text-muted-foreground">
                            <Trophy className="h-4 w-4 shrink-0" style={{ color: dish.color }} />
                            {tip}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  )}
                </Card>
              );
            })}
          </section>
        )}
      </div>

      <WorkoutLogDialog open={logOpen} onOpenChange={setLogOpen} day={selectedDay} />
    </main>
  );
}
