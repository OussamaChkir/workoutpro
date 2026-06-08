import { redirect } from "next/navigation";
import { LoginForm } from "@/components/auth/login-form";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function LoginPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="fitness-shell flex min-h-screen items-center justify-center px-4 py-10 text-foreground">
      <div className="w-full max-w-md rounded-lg border border-primary/25 bg-card p-5 shadow-glow">
        <p className="text-[10px] font-black uppercase tracking-[0.24em] text-primary">Workout Pro</p>
        <h1 className="mt-2 text-3xl font-black text-[#F0EAD6]">Sign in</h1>
        <p className="mt-2 text-sm text-muted-foreground">Use email and password or Google to open your protected fitness dashboard.</p>
        <LoginForm />
      </div>
    </main>
  );
}
