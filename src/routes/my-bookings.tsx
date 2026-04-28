import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { toast } from "sonner";

export const Route = createFileRoute("/my-bookings")({
  head: () => ({ meta: [{ title: "My bookings — Kuisebmund Physio" }] }),
  component: MyBookings,
});

type Booking = {
  id: string;
  starts_at: string;
  status: string;
  patient_name: string;
  services: { name: string } | null;
};

function MyBookings() {
  const { user, loading, signOut, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/auth" });
  }, [user, loading, navigate]);

  const load = () => {
    if (!user) return;
    supabase.from("bookings")
      .select("id, starts_at, status, patient_name, services(name)")
      .eq("user_id", user.id)
      .order("starts_at", { ascending: false })
      .then(({ data }) => setBookings((data ?? []) as unknown as Booking[]));
  };

  useEffect(() => { load(); }, [user]); // eslint-disable-line

  const cancel = async (id: string) => {
    const { error } = await supabase.from("bookings").update({ status: "cancelled" }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Booking cancelled.");
    load();
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <section className="pt-32 md:pt-40 pb-20">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-primary mb-2">Your sessions</p>
              <h1 className="font-serif text-4xl md:text-5xl">My bookings</h1>
            </div>
            <div className="flex gap-3 text-sm">
              {isAdmin && <Link to="/admin" className="underline underline-offset-4">Admin</Link>}
              <button onClick={signOut} className="text-muted-foreground hover:text-foreground">Sign out</button>
            </div>
          </div>

          <Link to="/book" className="inline-block rounded-full bg-foreground text-background px-5 py-2.5 text-sm mb-8">
            Book a new session
          </Link>

          {bookings.length === 0 && (
            <p className="text-muted-foreground">No bookings yet.</p>
          )}

          <div className="space-y-3">
            {bookings.map((b) => (
              <div key={b.id} className="bg-card border border-border/60 rounded-2xl p-5 flex items-center justify-between gap-4">
                <div>
                  <div className="font-serif text-lg">{b.services?.name ?? "Session"}</div>
                  <div className="text-sm text-muted-foreground">
                    {new Date(b.starts_at).toLocaleString("en-GB", { dateStyle: "full", timeStyle: "short" })}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-3 py-1 rounded-full ${
                    b.status === "confirmed" ? "bg-primary/15 text-primary"
                    : b.status === "cancelled" ? "bg-muted text-muted-foreground"
                    : b.status === "completed" ? "bg-secondary text-foreground"
                    : "bg-accent/20 text-foreground"
                  }`}>{b.status}</span>
                  {(b.status === "pending" || b.status === "confirmed") && (
                    <button onClick={() => cancel(b.id)} className="text-xs text-muted-foreground hover:text-destructive">
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
