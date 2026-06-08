"use client";

import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const weeklyVolume = [
  { day: "Mon", volume: 8400, kcal: 2120 },
  { day: "Tue", volume: 9100, kcal: 2180 },
  { day: "Wed", volume: 11200, kcal: 2050 },
  { day: "Thu", volume: 7600, kcal: 2140 },
  { day: "Fri", volume: 0, kcal: 2300 },
  { day: "Sat", volume: 1800, kcal: 2260 },
  { day: "Sun", volume: 1200, kcal: 2090 },
];

export default function StatsPage() {
  return (
    <main className="min-h-screen bg-background px-3 pb-24 pt-6 text-foreground">
      <div className="mx-auto max-w-5xl space-y-4">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Analytics</p>
          <h1 className="text-3xl font-black text-[#F0EAD6]">Stats Dashboard</h1>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ["Streak", "4 days", "#FF4D00"],
            ["Weekly volume", "30,500 kg", "#0066FF"],
            ["Macro adherence", "91%", "#22C55E"],
          ].map(([label, value, color]) => (
            <Card key={label}>
              <CardContent className="pt-4">
                <div className="text-[10px] font-black uppercase tracking-[0.16em] text-muted-foreground">{label}</div>
                <div className="mt-1 text-2xl font-black" style={{ color }}>{value}</div>
              </CardContent>
            </Card>
          ))}
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Weekly Volume</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyVolume}>
                <CartesianGrid stroke="#242424" />
                <XAxis dataKey="day" stroke="#777" />
                <YAxis stroke="#777" />
                <Tooltip contentStyle={{ background: "#111", border: "1px solid #242424", color: "#E8E0D0" }} />
                <Bar dataKey="volume" fill="#0066FF" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Calories vs Goal</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyVolume}>
                <CartesianGrid stroke="#242424" />
                <XAxis dataKey="day" stroke="#777" />
                <YAxis stroke="#777" />
                <Tooltip contentStyle={{ background: "#111", border: "1px solid #242424", color: "#E8E0D0" }} />
                <Line type="monotone" dataKey="kcal" stroke="#FF4D00" strokeWidth={3} dot={{ fill: "#FF4D00" }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
