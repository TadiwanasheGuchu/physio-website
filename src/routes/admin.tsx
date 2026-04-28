import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { toast } from "sonner";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — Kuisebmund Physio" }] }),
  component: Admin,
});

type Booking = {
  id: string;
  starts_at: string;
  ends_at: string;
  status: string;
  patient_name: string;
  patient_email: string;
  patient_phone: string;
  notes: string | null;
  services: { name: string } | null;
};

function Admin() {
  const { user, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filter, setFilter] = useState<"upcoming" | "all">("upcoming");

  useEffect(() => {
    if (loading) return;
    if (!user) navigate({ to: "/auth" });
    else if (!isAdmin) navigate({ to: "/my-bookings" });
  }, [user, isAdmin, loading, navigate]);

  const load = async () => {
    let q = supabase.from("bookings")
      .select("id, starts_at, ends_at, status, patient_name, patient_email, patient_phone, notes, services(name)")
      .order("starts_at", { ascending: true });
    if (filter === "upcoming") q = q.gte("starts_at", new Date().toISOString());
    const { data } = await q;
    setBookings((data ?? []) as unknown as Booking[]);
  };

  useEffect(() => { if (isAdmin) load(); }, [isAdmin, filter]); // eslint-disable-line

  const setStatus = async (id: string, status: "pending" | "confirmed" | "cancelled" | "completed") => {
    const { error } = await supabase.from("bookings").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success(`Marked ${status}.`);
    load();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this booking?")) return;
    const { error } = await supabase.from("bookings").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted.");
    load();
  };

  if (!isAdmin) return null;

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <section className="pt-32 md:pt-40 pb-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <p className="text-xs tracking-[0.2em] uppercase text-primary mb-2">Admin</p>
          <h1 className="font-serif text-4xl md:text-5xl mb-6">Bookings</h1>

          <div className="flex gap-2 mb-6 text-sm">
            <button onClick={() => setFilter("upcoming")}
              className={`px-4 py-2 rounded-full ${filter === "upcoming" ? "bg-foreground text-background" : "bg-secondary"}`}>
              Upcoming
            </button>
            <button onClick={() => setFilter("all")}
              className={`px-4 py-2 rounded-full ${filter === "all" ? "bg-foreground text-background" : "bg-secondary"}`}>
              All
            </button>
          </div>

          <div className="space-y-3">
            {bookings.length === 0 && <p className="text-muted-foreground">No bookings.</p>}
            {bookings.map((b) => (
              <div key={b.id} className="bg-card border border-border/60 rounded-2xl p-5">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div className="min-w-0">
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="font-serif text-lg">{b.patient_name}</h3>
                      <span className={`text-xs px-3 py-1 rounded-full ${
                        b.status === "confirmed" ? "bg-primary/15 text-primary"
                        : b.status === "cancelled" ? "bg-muted text-muted-foreground"
                        : b.status === "completed" ? "bg-secondary text-foreground"
                        : "bg-accent/20 text-foreground"
                      }`}>{b.status}</span>
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {b.services?.name} · {new Date(b.starts_at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {b.patient_email} · {b.patient_phone}
                    </div>
                    {b.notes && <p className="text-sm mt-2 italic">"{b.notes}"</p>}
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs">
                    {b.status !== "confirmed" && <button onClick={() => setStatus(b.id, "confirmed")} className="px-3 py-1.5 rounded-full bg-primary text-primary-foreground">Confirm</button>}
                    {b.status !== "completed" && <button onClick={() => setStatus(b.id, "completed")} className="px-3 py-1.5 rounded-full bg-secondary">Complete</button>}
                    {b.status !== "cancelled" && <button onClick={() => setStatus(b.id, "cancelled")} className="px-3 py-1.5 rounded-full bg-muted">Cancel</button>}
                    <button onClick={() => remove(b.id)} className="px-3 py-1.5 rounded-full text-destructive hover:bg-destructive/10">Delete</button>
                  </div>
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
