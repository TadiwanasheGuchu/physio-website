import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Book a session — Kuisebmund Physio, Swakopmund" },
      {
        name: "description",
        content:
          "Book a physiotherapy session in Swakopmund. Send a short message and we’ll get back within a working day.",
      },
      { property: "og:title", content: "Book — Kuisebmund Physio" },
      { property: "og:description", content: "Get in touch to book a session." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <section className="pt-32 md:pt-40 pb-16">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <p className="text-xs tracking-[0.2em] uppercase text-primary mb-4">Get in touch</p>
          <h1 className="font-serif text-4xl md:text-6xl leading-[1.05]">
            Tell us what's <br />
            <span className="italic text-primary">going on.</span>
          </h1>
          <p className="mt-6 text-muted-foreground max-w-2xl leading-relaxed">
            Ready to book? <a href="/book" className="text-foreground underline underline-offset-4">Pick a time here</a>.
            Or send a message below and we'll get back within a working day.
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8 grid md:grid-cols-5 gap-10">
          <div className="md:col-span-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="bg-card rounded-3xl p-7 md:p-9 border border-border/60 space-y-5"
            >
              {sent ? (
                <div className="py-8 text-center">
                  <h3 className="font-serif text-2xl mb-2">Got it — thank you.</h3>
                  <p className="text-muted-foreground">
                    We’ll reply within a working day. If it’s urgent, please call the clinic directly.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid md:grid-cols-2 gap-4">
                    <label className="block">
                      <span className="text-sm text-foreground">Your name</span>
                      <input
                        required
                        type="text"
                        className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </label>
                    <label className="block">
                      <span className="text-sm text-foreground">Phone</span>
                      <input
                        required
                        type="tel"
                        className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </label>
                  </div>
                  <label className="block">
                    <span className="text-sm text-foreground">Email</span>
                    <input
                      type="email"
                      className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </label>
                  <label className="block">
                    <span className="text-sm text-foreground">
                      What’s bothering you? (a sentence or two is fine)
                    </span>
                    <textarea
                      required
                      rows={5}
                      placeholder="E.g. ‘Lower back’s been sore for about three weeks, worse in the mornings.’"
                      className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </label>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-foreground text-background py-3.5 text-sm hover:bg-primary transition-colors"
                  >
                    Send message
                  </button>
                </>
              )}
            </form>
          </div>

          <div className="md:col-span-2 space-y-6">
            <div className="bg-secondary/50 rounded-3xl p-6 border border-border/60 space-y-4">
              <div className="flex gap-3">
                <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="text-foreground font-medium">The practice</p>
                  <p className="text-muted-foreground">
                    14 Sam Nujoma Avenue<br />
                    Swakopmund, Namibia
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone size={18} className="text-primary shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="text-foreground font-medium">Phone</p>
                  <p className="text-muted-foreground">+264 64 123 4567</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Mail size={18} className="text-primary shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="text-foreground font-medium">Email</p>
                  <p className="text-muted-foreground">hello@kuisebmundphysio.na</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock size={18} className="text-primary shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="text-foreground font-medium">Hours</p>
                  <p className="text-muted-foreground">
                    Mon – Fri · 08:00 – 17:00<br />
                    Sat · by appointment
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="rounded-[2rem] overflow-hidden border border-border/60 shadow-soft">
            <iframe
              title="Kuisebmund Physio on the map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=14.5100%2C-22.6900%2C14.5500%2C-22.6600&layer=mapnik&marker=-22.6780%2C14.5260"
              className="w-full h-[360px] md:h-[420px]"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
