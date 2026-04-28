import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { toast } from "sonner";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in — Kuisebmund Physio" },
      { name: "description", content: "Sign in or create an account to manage your bookings." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (user) navigate({ to: "/my-bookings" });
  }, [user, navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/my-bookings`,
            data: { full_name: fullName, phone },
          },
        });
        if (error) throw error;
        toast.success("Account created — check your email to confirm.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Welcome back.");
      }
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <section className="pt-32 md:pt-40 pb-20">
        <div className="mx-auto max-w-md px-5 md:px-8">
          <p className="text-xs tracking-[0.2em] uppercase text-primary mb-4">
            {mode === "signin" ? "Welcome back" : "Create account"}
          </p>
          <h1 className="font-serif text-4xl md:text-5xl leading-[1.05] mb-8">
            {mode === "signin" ? "Sign in" : "Join us"}
          </h1>

          <form onSubmit={submit} className="bg-card rounded-3xl p-7 border border-border/60 space-y-4">
            {mode === "signup" && (
              <>
                <label className="block">
                  <span className="text-sm">Full name</span>
                  <input required value={fullName} onChange={(e) => setFullName(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3" />
                </label>
                <label className="block">
                  <span className="text-sm">Phone</span>
                  <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3" />
                </label>
              </>
            )}
            <label className="block">
              <span className="text-sm">Email</span>
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3" />
            </label>
            <label className="block">
              <span className="text-sm">Password</span>
              <input required type="password" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3" />
            </label>
            <button type="submit" disabled={busy}
              className="w-full rounded-full bg-foreground text-background py-3.5 text-sm hover:bg-primary transition-colors disabled:opacity-60">
              {busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}
            </button>
          </form>

          <p className="text-sm text-muted-foreground mt-6 text-center">
            {mode === "signin" ? "New here?" : "Already have an account?"}{" "}
            <button onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
              className="text-foreground underline underline-offset-4">
              {mode === "signin" ? "Create an account" : "Sign in"}
            </button>
          </p>
          <p className="text-xs text-muted-foreground mt-4 text-center">
            Or{" "}
            <Link to="/book" className="underline underline-offset-4">book as a guest</Link>
            {" "}— no account needed.
          </p>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
