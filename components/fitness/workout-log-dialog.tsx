"use client";

import { useMemo, useState } from "react";
import confetti from "canvas-confetti";
import { Save, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { DayTemplate } from "@/lib/fitness/plan";

type SetDraft = {
  reps: string;
  weight: string;
  rpe: string;
};

type ExerciseDraft = {
  name: string;
  sets: SetDraft[];
};

function parseSets(value: string) {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 3;
}

export function WorkoutLogDialog({
  open,
  onOpenChange,
  day,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  day: DayTemplate;
}) {
  const initialDraft = useMemo<ExerciseDraft[]>(
    () =>
      day.exercises.map((exercise) => ({
        name: exercise.name,
        sets: Array.from({ length: parseSets(exercise.sets) }, () => ({ reps: "", weight: "", rpe: "" })),
      })),
    [day],
  );

  const [draft, setDraft] = useState(initialDraft);

  function updateSet(exerciseIndex: number, setIndex: number, field: keyof SetDraft, value: string) {
    setDraft((current) =>
      current.map((exercise, i) =>
        i === exerciseIndex
          ? {
              ...exercise,
              sets: exercise.sets.map((set, j) => (j === setIndex ? { ...set, [field]: value } : set)),
            }
          : exercise,
      ),
    );
  }

  function completeWorkout() {
    const bestSet = draft
      .flatMap((exercise) => exercise.sets.map((set) => ({ exercise: exercise.name, weight: Number(set.weight), reps: Number(set.reps) })))
      .filter((set) => set.weight > 0 && set.reps > 0)
      .sort((a, b) => b.weight * (1 + b.reps / 30) - a.weight * (1 + a.reps / 30))[0];

    if (bestSet) {
      localStorage.setItem(`workout-log:${new Date().toISOString().slice(0, 10)}:${day.dayType}`, JSON.stringify(draft));
      confetti({ particleCount: 140, spread: 72, origin: { y: 0.72 }, colors: ["#FF4D00", "#22C55E", "#0066FF", "#F0EAD6"] });
    }

    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Log {day.label}</DialogTitle>
          <DialogDescription>
            Exercises are pre-filled from the plan. This draft saves locally now and is ready for the WorkoutLog API.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {draft.map((exercise, exerciseIndex) => (
            <div key={exercise.name} className="rounded-lg border border-border bg-[#111] p-3">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div className="font-extrabold text-[#F0EAD6]">{exercise.name}</div>
                <div className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">{exercise.sets.length} sets</div>
              </div>
              <div className="grid gap-2">
                {exercise.sets.map((set, setIndex) => (
                  <div key={setIndex} className="grid grid-cols-[2rem_1fr_1fr_1fr] items-end gap-2">
                    <div className="pb-2 text-xs font-black text-primary">#{setIndex + 1}</div>
                    <div>
                      <Label>Reps</Label>
                      <Input inputMode="numeric" value={set.reps} onChange={(event) => updateSet(exerciseIndex, setIndex, "reps", event.target.value)} />
                    </div>
                    <div>
                      <Label>Kg</Label>
                      <Input inputMode="decimal" value={set.weight} onChange={(event) => updateSet(exerciseIndex, setIndex, "weight", event.target.value)} />
                    </div>
                    <div>
                      <Label>RPE</Label>
                      <Input inputMode="decimal" value={set.rpe} onChange={(event) => updateSet(exerciseIndex, setIndex, "rpe", event.target.value)} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="sticky bottom-0 -mx-4 -mb-4 flex gap-2 border-t border-border bg-[#0d0d0d] p-4">
          <Button className="flex-1" onClick={completeWorkout}>
            <Trophy className="h-4 w-4" />
            Mark Completed
          </Button>
          <Button variant="secondary" onClick={() => localStorage.setItem(`workout-draft:${day.dayType}`, JSON.stringify(draft))}>
            <Save className="h-4 w-4" />
            Draft
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
