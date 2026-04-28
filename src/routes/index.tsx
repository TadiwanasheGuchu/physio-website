import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import heroImg from "@/assets/hero-physio.jpg";
import coastImg from "@/assets/swakopmund-coast.jpg";
import stretchImg from "@/assets/service-stretch.jpg";
import { ArrowRight, Waves, HeartHandshake, MapPin } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kuisebmund Physio — Swakopmund Physiotherapy for Recovery & Movement" },
      {
        name: "description",
        content:
          "A quiet, personal physiotherapy practice in Swakopmund. Recovery from pain, injury and surgery — one patient at a time.",
      },
      { property: "og:title", content: "Kuisebmund Physio — Swakopmund" },
      {
        property: "og:description",
        content: "Gentle, hands-on physiotherapy on the Namibian coast.",
      },
    ],
  }),
  component: Home,
});

const services = [
  {
    title: "Sports injury rehab",
    body: "From twisted ankles to stubborn knees — we work through it at the pace your body sets.",
  },
  {
    title: "Post-surgery recovery",
    body: "Gentle, guided movement after an operation, so you rebuild strength without rushing it.",
  },
  {
    title: "Chronic pain",
    body: "When pain has been around for a while, we listen first. Then we build a plan that actually fits your life.",
  },
  {
    title: "Posture & desk tension",
    body: "Shoulders up by your ears? Lower back tight by 3pm? We’ve got you.",
  },
];

const testimonials = [
  {
    quote:
      "I came in barely able to turn my neck. Six weeks later I was swimming at Mole again. Anja didn’t just treat my shoulder — she actually listened.",
    name: "Pieter M.",
    where: "Swakopmund",
  },
  {
    quote:
      "After my knee surgery I was honestly scared to move. The sessions felt more like a conversation than a clinic. I never felt rushed.",
    name: "Lerato K.",
    where: "Walvis Bay",
  },
  {
    quote:
      "My lower back had been a mess for years. It’s not magic — just patient, steady work. I sleep through the night now.",
    name: "Hans B.",
    where: "Henties Bay",
  },
];

function Home() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* Hero */}
      <section className="relative pt-28 md:pt-36 pb-16 md:pb-24 bg-gradient-hero overflow-hidden">
        <div className="mx-auto max-w-6xl px-5 md:px-8 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="animate-slow-rise">
            <p className="text-sm tracking-wide text-muted-foreground mb-5 flex items-center gap-2">
              <Waves size={16} className="text-primary" />
              Physiotherapy · Swakopmund, Namibia
            </p>
            <h1 className="font-serif text-4xl md:text-6xl leading-[1.05] text-foreground">
              Move a little easier.<br />
              <span className="italic text-primary">Day by day.</span>
            </h1>
            <p className="mt-6 text-base md:text-lg text-muted-foreground max-w-lg leading-relaxed">
              A small, unhurried clinic for recovery, pain relief and getting back to the things you
              love — whether that’s surfing at Mile 4 or lifting your grandchild again.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3 text-sm hover:bg-primary transition-colors shadow-soft"
              >
                Start your recovery <ArrowRight size={16} />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-6 py-3 text-sm hover:bg-card transition-colors"
              >
                What we treat
              </Link>
            </div>
          </div>
          <div className="relative animate-gentle-fade delay-200">
            <div className="absolute -top-4 -left-4 w-24 h-24 rounded-full bg-accent/40 blur-2xl" />
            <img
              src={heroImg}
              alt="Physiotherapist guiding a patient through a gentle stretch in a bright, sunlit clinic"
              width={1536}
              height={1152}
              className="relative rounded-[2rem] shadow-soft object-cover w-full aspect-[4/5] md:aspect-[5/6]"
            />
            <div className="absolute -bottom-5 -right-4 md:-right-8 bg-card rounded-2xl shadow-warm px-5 py-4 max-w-[220px] border border-border">
              <p className="text-xs text-muted-foreground">Currently accepting</p>
              <p className="text-sm font-medium">New patients · Mon–Fri</p>
            </div>
          </div>
        </div>
      </section>

      {/* About the physio */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-5 md:px-8 grid md:grid-cols-5 gap-10 md:gap-14 items-center">
          <img
            src={coastImg}
            alt="Swakopmund coastline at soft morning light"
            width={1536}
            height={896}
            loading="lazy"
            className="md:col-span-2 rounded-[2rem] aspect-square object-cover shadow-soft"
          />
          <div className="md:col-span-3">
            <p className="text-xs tracking-[0.2em] uppercase text-primary mb-4">Meet your physio</p>
            <h2 className="font-serif text-3xl md:text-4xl leading-tight">
              Hi, I’m Anja.
            </h2>
            <div className="mt-5 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I grew up in Swakopmund, walking the jetty before school and learning early that the
                body works best when it’s moving. After studying physiotherapy in Stellenbosch and
                working for eight years between Cape Town and Windhoek, I came home to start a
                quieter kind of practice.
              </p>
              <p>
                No rushed sessions. No ten-patients-at-once chaos. Just one room, good light, and
                enough time to actually understand what’s going on with your body before we start
                fixing it.
              </p>
              <p className="text-sm">
                — BSc Physiotherapy (Stellenbosch) · HPCNA registered · 12 years in practice
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 md:py-24 bg-gradient-sand">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs tracking-[0.2em] uppercase text-primary mb-3">What we help with</p>
            <h2 className="font-serif text-3xl md:text-4xl">
              Most people come to us for one of these.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {services.map((s, i) => (
              <div
                key={s.title}
                className="bg-card/80 backdrop-blur rounded-3xl p-7 md:p-8 border border-border/60 hover:shadow-soft transition-shadow"
                style={{ marginTop: i % 2 === 1 ? "1rem" : 0 }}
              >
                <h3 className="font-serif text-xl mb-2">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors"
            >
              Read more about each treatment <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <img
            src={stretchImg}
            alt="Physiotherapist working gently with a patient by a window looking onto the ocean"
            width={1024}
            height={1024}
            loading="lazy"
            className="rounded-[2rem] object-cover w-full aspect-[4/5] shadow-soft"
          />
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-primary mb-3">Why people stay</p>
            <h2 className="font-serif text-3xl md:text-4xl leading-tight mb-6">
              Personal. Patient. Present.
            </h2>
            <ul className="space-y-5">
              {[
                {
                  icon: HeartHandshake,
                  title: "One-on-one, always",
                  body:
                    "Your session is yours. No rotating between rooms, no half-attention — just focused hands-on care.",
                },
                {
                  icon: Waves,
                  title: "A plan that fits your life",
                  body:
                    "Surfer, farmer, teacher, pensioner — your body and your week look different. So your plan should too.",
                },
                {
                  icon: MapPin,
                  title: "Local, and here to stay",
                  body:
                    "We live in Swakop. We know the climate, the kelp paths, the gravel roads your knees have been on.",
                },
              ].map((it) => (
                <li key={it.title} className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary">
                    <it.icon size={18} />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">{it.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mt-1">{it.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-24 bg-secondary/40">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <p className="text-xs tracking-[0.2em] uppercase text-primary mb-3">Kind words</p>
          <h2 className="font-serif text-3xl md:text-4xl mb-12 max-w-xl">
            From people who’ve walked (and hobbled) through the door.
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <blockquote
                key={t.name}
                className="bg-card rounded-3xl p-7 border border-border/60"
                style={{ transform: `rotate(${i === 1 ? "0.4deg" : i === 2 ? "-0.3deg" : "0.2deg"})` }}
              >
                <p className="text-foreground leading-relaxed">“{t.quote}”</p>
                <footer className="mt-5 text-sm text-muted-foreground">
                  — {t.name}, {t.where}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 md:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-5xl leading-tight">
            Ready when you are.
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            Send a quick message with what’s bothering you — a sore shoulder, a niggly knee, a post-op
            check-in — and we’ll find a time that works. Most new patients get in within the week.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground text-background px-7 py-3.5 text-sm hover:bg-primary transition-colors shadow-soft"
          >
            Book a session <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
