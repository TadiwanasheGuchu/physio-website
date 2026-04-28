import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { toast } from "sonner";
import { ChevronLeft, ChevronRight, Clock } from "lucide-react";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "Book a session — Kuisebmund Physio" },
      { name: "description", content: "Pick a service and time that suits you. Swakopmund physiotherapy bookings." },
    ],
  }),
  component: BookPage,
});

type Service = {
  id: string;
  name: string;
  description: string | null;
  duration_minutes: number;
  price_nad: number | null;
};

type Hours = {
  day_of_week: number;
  opens_at: string | null;
  closes_at: string | null;
  slot_minutes: number;
  active: boolean;
};

function fmtDateKey(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function BookPage() {
  const { user } = useAuth();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [services, setServices] = useState<Service[]>([]);
  const [hours, setHours] = useState<Hours[]>([]);
  const [service, setService] = useState<Service | null>(null);
  const [date, setDate] = useState<Date | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [taken, setTaken] = useState<{ starts_at: string; ends_at: string }[]>([]);
  const [monthCursor, setMonthCursor] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });

  const [form, setForm] = useState({ name: "", email: "", phone: "", notes: "" });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    supabase.from("services").select("*").eq("active", true).order("sort_order").then(({ data }) => {
      if (data) setServices(data as Service[]);
    });
    supabase.from("business_hours").select("*").then(({ data }) => {
      if (data) setHours(data as Hours[]);
    });
  }, []);

  // Prefill from profile if signed in
  useEffect(() => {
    if (!user) return;
    setForm((f) => ({ ...f, email: user.email ?? f.email }));
    supabase.from("profiles").select("full_name, phone").eq("id", user.id).maybeSingle().then(({ data }) => {
      if (data) setForm((f) => ({ ...f, name: data.full_name ?? f.name, phone: data.phone ?? f.phone }));
    });
  }, [user]);

  // Load taken slots when date changes
  useEffect(() => {
    if (!date) return;
    supabase.rpc("get_taken_slots", { _date: fmtDateKey(date) }).then(({ data }) => {
      setTaken((data as { starts_at: string; ends_at: string }[]) ?? []);
    });
  }, [date]);

  const availableSlots = useMemo(() => {
    if (!date || !service) return [] as string[];
    const dow = date.getDay();
    const h = hours.find((x) => x.day_of_week === dow);
    if (!h || !h.active || !h.opens_at || !h.closes_at) return [];

    const slots: string[] = [];
    const [oh, om] = h.opens_at.split(":").map(Number);
    const [ch, cm] = h.closes_at.split(":").map(Number);
    const duration = service.duration_minutes;

    const cursor = new Date(date);
    cursor.setHours(oh, om, 0, 0);
    const close = new Date(date);
    close.setHours(ch, cm, 0, 0);

    const now = new Date();

    while (cursor.getTime() + duration * 60000 <= close.getTime()) {
      const start = new Date(cursor);
      const end = new Date(cursor.getTime() + duration * 60000);

      const overlaps = taken.some((t) => {
        const ts = new Date(t.starts_at).getTime();
        const te = new Date(t.ends_at).getTime();
        return start.getTime() < te && end.getTime() > ts;
      });

      if (!overlaps && start.getTime() > now.getTime()) {
        slots.push(start.toISOString());
      }
      cursor.setMinutes(cursor.getMinutes() + h.slot_minutes);
    }
    return slots;
  }, [date, service, hours, taken]);

  // Build calendar grid
  const calendar = useMemo(() => {
    const first = new Date(monthCursor);
    const startDow = first.getDay();
    const daysInMonth = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    const cells: (Date | null)[] = [];
    for (let i = 0; i < startDow; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(first.getFullYear(), first.getMonth(), d));
    return cells;
  }, [monthCursor]);

  const isDayBookable = (d: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (d.getTime() < today.getTime()) return false;
    const h = hours.find((x) => x.day_of_week === d.getDay());
    return !!h?.active;
  };

  const submit = async () => {
    if (!service || !slot) return;
    setBusy(true);
    try {
      const starts = new Date(slot);
      const ends = new Date(starts.getTime() + service.duration_minutes * 60000);
      const { error } = await supabase.from("bookings").insert({
        user_id: user?.id ?? null,
        service_id: service.id,
        patient_name: form.name.trim(),
        patient_email: form.email.trim(),
        patient_phone: form.phone.trim(),
        notes: form.notes.trim() || null,
        starts_at: starts.toISOString(),
        ends_at: ends.toISOString(),
      });
      if (error) throw error;

      // Fire-and-forget email
      supabase.functions.invoke("send-booking-email", {
        body: {
          patient_name: form.name,
          patient_email: form.email,
          patient_phone: form.phone,
          service_name: service.name,
          starts_at: starts.toISOString(),
          notes: form.notes,
        },
      }).catch(() => {});

      setDone(true);
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <section className="pt-32 md:pt-40 pb-24">
          <div className="mx-auto max-w-xl px-5 md:px-8 text-center">
            <p className="text-xs tracking-[0.2em] uppercase text-primary mb-4">Booked</p>
            <h1 className="font-serif text-4xl md:text-5xl leading-[1.05]">
              Thanks — we'll see you <span className="italic text-primary">soon.</span>
            </h1>
            <p className="text-muted-foreground mt-6 leading-relaxed">
              Your request for <strong>{service?.name}</strong> on{" "}
              <strong>
                {slot && new Date(slot).toLocaleString("en-GB", { dateStyle: "full", timeStyle: "short" })}
              </strong>{" "}
              is in. We'll send a confirmation to your email shortly. If anything changes, just reply and we'll sort it.
            </p>
          </div>
        </section>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <section className="pt-32 md:pt-40 pb-12">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <p className="text-xs tracking-[0.2em] uppercase text-primary mb-4">Book a session</p>
          <h1 className="font-serif text-4xl md:text-5xl leading-[1.05]">
            Let's find a time that <span className="italic text-primary">works.</span>
          </h1>
          <div className="flex gap-2 mt-8 text-xs text-muted-foreground">
            <span className={step >= 1 ? "text-foreground" : ""}>1. Service</span>
            <span>·</span>
            <span className={step >= 2 ? "text-foreground" : ""}>2. Time</span>
            <span>·</span>
            <span className={step >= 3 ? "text-foreground" : ""}>3. Your details</span>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          {step === 1 && (
            <div className="grid sm:grid-cols-2 gap-4">
              {services.map((s) => (
                <button
                  key={s.id}
                  onClick={() => { setService(s); setStep(2); }}
                  className={`text-left bg-card border rounded-3xl p-6 transition-all hover:shadow-soft ${
                    service?.id === s.id ? "border-primary" : "border-border/60"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-serif text-xl">{s.name}</h3>
                    {s.price_nad && <span className="text-sm text-muted-foreground">N$ {s.price_nad}</span>}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
                  <div className="flex items-center gap-1.5 mt-3 text-xs text-muted-foreground">
                    <Clock size={14} /> {s.duration_minutes} min
                  </div>
                </button>
              ))}
            </div>
          )}

          {step === 2 && service && (
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-card rounded-3xl p-6 border border-border/60">
                <div className="flex items-center justify-between mb-4">
                  <button onClick={() => setMonthCursor(new Date(monthCursor.getFullYear(), monthCursor.getMonth() - 1, 1))}
                    className="p-2 hover:bg-secondary rounded-full"><ChevronLeft size={18} /></button>
                  <h3 className="font-serif text-lg">
                    {monthCursor.toLocaleString("en-GB", { month: "long", year: "numeric" })}
                  </h3>
                  <button onClick={() => setMonthCursor(new Date(monthCursor.getFullYear(), monthCursor.getMonth() + 1, 1))}
                    className="p-2 hover:bg-secondary rounded-full"><ChevronRight size={18} /></button>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-xs text-muted-foreground mb-2">
                  {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <div key={i}>{d}</div>)}
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {calendar.map((d, i) => {
                    if (!d) return <div key={i} />;
                    const ok = isDayBookable(d);
                    const selected = date && fmtDateKey(date) === fmtDateKey(d);
                    return (
                      <button key={i} disabled={!ok}
                        onClick={() => { setDate(d); setSlot(null); }}
                        className={`aspect-square rounded-lg text-sm transition-colors ${
                          selected ? "bg-foreground text-background"
                          : ok ? "hover:bg-secondary text-foreground"
                          : "text-muted-foreground/30 cursor-not-allowed"
                        }`}>
                        {d.getDate()}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <h3 className="font-serif text-lg mb-4">
                  {date ? date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }) : "Pick a date"}
                </h3>
                {date && (
                  <div className="grid grid-cols-3 gap-2">
                    {availableSlots.length === 0 && (
                      <p className="col-span-3 text-sm text-muted-foreground">No times available that day.</p>
                    )}
                    {availableSlots.map((s) => (
                      <button key={s} onClick={() => setSlot(s)}
                        className={`py-2.5 rounded-xl text-sm border transition-colors ${
                          slot === s ? "bg-foreground text-background border-foreground"
                          : "border-border hover:bg-secondary"
                        }`}>
                        {new Date(s).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}
                      </button>
                    ))}
                  </div>
                )}
                <div className="flex gap-3 mt-8">
                  <button onClick={() => setStep(1)} className="text-sm text-muted-foreground hover:text-foreground">← Back</button>
                  <button disabled={!slot} onClick={() => setStep(3)}
                    className="ml-auto rounded-full bg-foreground text-background px-6 py-2.5 text-sm disabled:opacity-40">
                    Continue
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 3 && service && slot && (
            <div className="bg-card rounded-3xl p-7 md:p-9 border border-border/60 space-y-5">
              <div className="text-sm text-muted-foreground">
                <strong className="text-foreground">{service.name}</strong> · {new Date(slot).toLocaleString("en-GB", { dateStyle: "full", timeStyle: "short" })}
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-sm">Your name</span>
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3" />
                </label>
                <label className="block">
                  <span className="text-sm">Phone</span>
                  <input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3" />
                </label>
              </div>
              <label className="block">
                <span className="text-sm">Email</span>
                <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3" />
              </label>
              <label className="block">
                <span className="text-sm">Anything we should know? (optional)</span>
                <textarea rows={4} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3" />
              </label>
              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="text-sm text-muted-foreground hover:text-foreground">← Back</button>
                <button disabled={busy || !form.name || !form.email || !form.phone} onClick={submit}
                  className="ml-auto rounded-full bg-foreground text-background px-7 py-3 text-sm hover:bg-primary transition-colors disabled:opacity-50">
                  {busy ? "Booking…" : "Confirm booking"}
                </button>
              </div>
              {!user && (
                <p className="text-xs text-muted-foreground pt-2 border-t border-border/60">
                  Booking as a guest. Want to track your sessions?{" "}
                  <a href="/auth" className="underline underline-offset-4">Create an account</a>.
                </p>
              )}
            </div>
          )}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
