import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import stretchImg from "@/assets/service-stretch.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Physiotherapy in Swakopmund" },
      {
        name: "description",
        content:
          "Sports injury rehab, post-surgery recovery, chronic pain, posture correction. Hands-on physiotherapy in Swakopmund.",
      },
      { property: "og:title", content: "Services — Kuisebmund Physio" },
      { property: "og:description", content: "What we treat, and how we work." },
    ],
  }),
  component: Services,
});

const services = [
  {
    title: "Sports injury rehabilitation",
    body: "Sprains, strains, that ankle you rolled at rugby, the shoulder that hasn’t been the same since that surf wipeout. We assess properly, treat hands-on, and build the strength around it so it doesn’t keep happening.",
    good: ["Runners’ knee", "Rotator cuff injuries", "Ankle sprains", "Tennis & golfer’s elbow"],
  },
  {
    title: "Post-surgery recovery",
    body: "The weeks after an operation are delicate. Too little movement and things stiffen. Too much and you set yourself back. We stay in touch with your surgeon and take it at the right pace — yours.",
    good: ["Knee & hip replacements", "ACL reconstruction", "Shoulder surgery", "Spinal recovery"],
  },
  {
    title: "Chronic & persistent pain",
    body: "If something’s been sore for months — or years — it’s not just in your head. We take time to understand the story of your pain, what makes it flare, what calms it, and build a patient plan that actually moves the needle.",
    good: ["Lower back pain", "Neck & headaches", "Sciatica", "Long-term injury flare-ups"],
  },
  {
    title: "Posture & desk tension",
    body: "Screens, driving, kids on hips — modern life loads us in funny ways. We untangle the tight bits, teach you what to do between sessions, and usually get you feeling lighter within a few weeks.",
    good: ["Tight upper back", "Tension headaches", "Jaw pain", "Forward-head posture"],
  },
];

function Services() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <section className="pt-32 md:pt-40 pb-12">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <p className="text-xs tracking-[0.2em] uppercase text-primary mb-4">Services</p>
          <h1 className="font-serif text-4xl md:text-6xl leading-[1.05]">
            What we treat — and <br />
            <span className="italic text-primary">how we actually work.</span>
          </h1>
          <p className="mt-6 text-muted-foreground max-w-2xl leading-relaxed">
            A first session is usually 60 minutes. We talk, we assess, we get hands-on. Follow-up
            sessions are 45 minutes. Most treatment plans run between three and eight sessions —
            though we’ll always be honest about what we think you need.
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8 grid md:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <article
              key={s.title}
              className="bg-card rounded-3xl p-7 md:p-9 border border-border/60 hover:shadow-soft transition-shadow"
              style={{ marginTop: i % 2 === 1 ? "1.5rem" : 0 }}
            >
              <h2 className="font-serif text-2xl md:text-3xl mb-3">{s.title}</h2>
              <p className="text-muted-foreground leading-relaxed">{s.body}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.good.map((g) => (
                  <li
                    key={g}
                    className="text-xs px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground"
                  >
                    {g}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="py-20 bg-gradient-sand">
        <div className="mx-auto max-w-5xl px-5 md:px-8 grid md:grid-cols-2 gap-10 items-center">
          <img
            src={stretchImg}
            alt="A session in progress"
            loading="lazy"
            width={1024}
            height={1024}
            className="rounded-[2rem] object-cover w-full aspect-[4/3] shadow-soft"
          />
          <div>
            <h2 className="font-serif text-3xl md:text-4xl mb-4">Pricing & medical aid</h2>
            <p className="text-muted-foreground leading-relaxed">
              We’re registered with all major Namibian medical aids. Cash-paying patients are
              always welcome — and we’ll tell you up front what a session costs, no surprises.
            </p>
            <dl className="mt-6 space-y-2 text-sm">
              <div className="flex justify-between border-b border-border/60 py-2">
                <dt>First consultation (60 min)</dt><dd className="text-muted-foreground">N$ 750</dd>
              </div>
              <div className="flex justify-between border-b border-border/60 py-2">
                <dt>Follow-up (45 min)</dt><dd className="text-muted-foreground">N$ 580</dd>
              </div>
              <div className="flex justify-between border-b border-border/60 py-2">
                <dt>Home visit (Swakop area)</dt><dd className="text-muted-foreground">N$ 950</dd>
              </div>
            </dl>
            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-3 text-sm hover:bg-primary transition-colors"
            >
              Book a session
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
