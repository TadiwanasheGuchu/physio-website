import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import portrait from "@/assets/therapist-portrait.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Kuisebmund Physio, Swakopmund" },
      {
        name: "description",
        content:
          "Meet Anja — a Swakopmund-born physiotherapist running a small, unhurried practice on the Namibian coast.",
      },
      { property: "og:title", content: "About — Kuisebmund Physio" },
      {
        property: "og:description",
        content: "A quiet practice, rooted in Swakopmund.",
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <section className="pt-32 md:pt-40 pb-16 md:pb-20">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <p className="text-xs tracking-[0.2em] uppercase text-primary mb-4 animate-gentle-fade">
            About
          </p>
          <h1 className="font-serif text-4xl md:text-6xl leading-[1.05] animate-slow-rise">
            A small practice, <br />
            <span className="italic text-primary">rooted on the coast.</span>
          </h1>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-5xl px-5 md:px-8 grid md:grid-cols-5 gap-10 md:gap-14">
          <div className="md:col-span-2">
            <img
              src={portrait}
              alt="Anja, physiotherapist at Kuisebmund Physio"
              width={1024}
              height={1280}
              loading="lazy"
              className="rounded-[2rem] object-cover w-full aspect-[4/5] shadow-soft"
            />
            <p className="mt-4 text-xs text-muted-foreground italic">
              Anja, in the practice room — somewhere between the second and third cup of rooibos.
            </p>
          </div>
          <div className="md:col-span-3 space-y-6 text-muted-foreground leading-relaxed">
            <p className="text-xl text-foreground font-serif leading-snug">
              I didn’t come to physiotherapy through a textbook. I came to it because my grandfather
              had a stroke when I was fourteen, and I watched the right kind of hands help him
              stand again.
            </p>
            <p>
              I studied at Stellenbosch, and then spent years working in bigger practices — the
              kind where you see six people in an hour and barely remember a name. That wasn’t the
              work I wanted to do. So in 2019 I came home to Swakopmund and opened one room, with
              one table, and a door that opens onto the garden.
            </p>
            <p>
              Most days it’s quiet. A patient, a kettle, the sound of the wind. That quiet is the
              point. It’s what lets us notice the small things — the way you hold your shoulder
              when you think no one’s looking, the catch in your breath before you lift. That’s
              usually where the real fix begins.
            </p>
            <p>
              Outside the clinic you’ll probably find me walking the beach with my two dogs, or
              trying (badly) to learn to surf at Vineta. I believe in slow progress, honest
              conversations, and bodies that know more than we give them credit for.
            </p>
            <div className="pt-6 border-t border-border/60 text-sm">
              <p><strong className="text-foreground">Qualifications</strong></p>
              <ul className="mt-2 space-y-1">
                <li>BSc Physiotherapy — Stellenbosch University</li>
                <li>Registered with the Health Professions Council of Namibia</li>
                <li>Post-graduate training in manual therapy & dry needling</li>
                <li>12 years in clinical practice</li>
              </ul>
            </div>
            <div className="pt-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3 text-sm hover:bg-primary transition-colors"
              >
                Book a first session
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
