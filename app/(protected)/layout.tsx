import Link from "next/link";
import { Activity, BarChart3, ClipboardList, Dumbbell, Trophy } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Plan", icon: Dumbbell },
  { href: "/stats", label: "Stats", icon: BarChart3 },
  { href: "/pr", label: "PRs", icon: Trophy },
  { href: "/logs", label: "Logs", icon: ClipboardList },
];

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      {children}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-[#0d0d0d]/95 px-3 py-2 backdrop-blur">
        <div className="mx-auto grid max-w-md grid-cols-4 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex h-12 flex-col items-center justify-center gap-1 rounded-md text-[10px] font-black uppercase tracking-wide text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
      <div className="fixed right-3 top-3 z-30 hidden items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-xs text-muted-foreground sm:flex">
        <Activity className="h-4 w-4 text-primary" />
        Guest mode
      </div>
    </div>
  );
}
