import { Plus, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const prs = [
  { lift: "Bench Press", movement: "BENCH", weight: "85 kg", reps: 5, date: "2026-06-03" },
  { lift: "Back Squat", movement: "SQUAT", weight: "110 kg", reps: 4, date: "2026-06-04" },
  { lift: "Romanian Deadlift", movement: "DEADLIFT", weight: "120 kg", reps: 6, date: "2026-06-01" },
];

export default function PersonalRecordsPage() {
  return (
    <main className="min-h-screen bg-background px-3 pb-24 pt-6 text-foreground">
      <div className="mx-auto max-w-4xl space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Strength</p>
            <h1 className="text-3xl font-black text-[#F0EAD6]">Personal Records</h1>
          </div>
          <Button size="sm">
            <Plus className="h-4 w-4" />
            Manual PR
          </Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-primary" />
              Best Lifts
            </CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Lift</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Weight</TableHead>
                  <TableHead>Reps</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {prs.map((pr) => (
                  <TableRow key={pr.lift}>
                    <TableCell className="font-bold text-[#F0EAD6]">{pr.lift}</TableCell>
                    <TableCell className="text-muted-foreground">{pr.movement}</TableCell>
                    <TableCell className="font-black text-primary">{pr.weight}</TableCell>
                    <TableCell>{pr.reps}</TableCell>
                    <TableCell className="text-muted-foreground">{pr.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
