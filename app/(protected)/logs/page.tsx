import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LogsPage() {
  return (
    <main className="min-h-screen bg-background px-3 pb-24 pt-6 text-foreground">
      <div className="mx-auto max-w-4xl space-y-4">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">History</p>
          <h1 className="text-3xl font-black text-[#F0EAD6]">Workout & Meal Logs</h1>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Next Step</CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-6 text-muted-foreground">
            This route is ready for persisted Supabase log history, filters, and CSV/JSON export. The dashboard already captures local drafts for offline fallback.
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
