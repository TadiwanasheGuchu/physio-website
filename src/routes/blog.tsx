import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import coastImg from "@/assets/swakopmund-coast.jpg";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Journal — Kuisebmund Physio" },
      {
        name: "description",
        content:
          "Honest notes on injury, movement and everyday wellness — written from a small physiotherapy practice in Swakopmund.",
      },
      { property: "og:title", content: "Journal — Kuisebmund Physio" },
      {
        property: "og:description",
        content: "Short, practical reads on pain, posture and recovery.",
      },
    ],
  }),
  component: Blog,
});

const posts = [
  {
    title: "The three things I tell every runner with knee pain",
    date: "March 12, 2026",
    read: "4 min read",
    excerpt:
      "Most runners don’t have a knee problem. They have a hip problem the knee is paying for. Here’s what to actually check first.",
  },
  {
    title: "Why your lower back hurts more in winter",
    date: "February 2, 2026",
    read: "3 min read",
    excerpt:
      "The Swakop wind picks up, the heater comes on, and suddenly you can’t bend to tie your shoes. It’s not in your head — here’s the mechanical reason.",
  },
  {
    title: "After surgery: the first two weeks matter most",
    date: "January 15, 2026",
    read: "5 min read",
    excerpt:
      "A gentle guide to what to do (and what to leave alone) in the fortnight after an operation. Small habits, big payoff.",
  },
  {
    title: "Desk, phone, repeat: a two-minute neck reset",
    date: "December 3, 2025",
    read: "2 min read",
    excerpt:
      "No yoga mat, no equipment. Three movements you can do at your desk that genuinely move the needle on neck tension.",
  },
  {
    title: "Sand walking: an underrated recovery tool",
    date: "November 8, 2025",
    read: "3 min read",
    excerpt:
      "We’re lucky enough to live near one of the best rehab surfaces in the world. Here’s how to use it without overdoing it.",
  },
  {
    title: "When to rest, when to move",
    date: "October 20, 2025",
    read: "4 min read",
    excerpt:
      "The most common question I get. The honest answer isn’t a formula — but there are four signs worth learning to read.",
  },
];

function Blog() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <section className="pt-32 md:pt-40 pb-10">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <p className="text-xs tracking-[0.2em] uppercase text-primary mb-4">Journal</p>
          <h1 className="font-serif text-4xl md:text-6xl leading-[1.05]">
            Notes on bodies, <br />
            <span className="italic text-primary">and how they heal.</span>
          </h1>
          <p className="mt-6 text-muted-foreground max-w-2xl leading-relaxed">
            Short, plain-spoken pieces on injury, posture, recovery and the everyday stuff — written
            between patients, usually with a mug of something warm.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <article className="grid md:grid-cols-2 gap-8 md:gap-12 mb-16 items-center">
            <img
              src={coastImg}
              alt="Swakopmund coast"
              loading="lazy"
              width={1536}
              height={896}
              className="rounded-[2rem] object-cover w-full aspect-[4/3] shadow-soft"
            />
            <div>
              <p className="text-xs text-muted-foreground mb-3">{posts[0].date} · {posts[0].read}</p>
              <h2 className="font-serif text-3xl md:text-4xl leading-tight mb-4">
                {posts[0].title}
              </h2>
              <p className="text-muted-foreground leading-relaxed">{posts[0].excerpt}</p>
              <Link
                to="/blog"
                className="mt-5 inline-flex items-center gap-2 text-sm text-foreground hover:text-primary"
              >
                Read the piece →
              </Link>
            </div>
          </article>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.slice(1).map((p) => (
              <article
                key={p.title}
                className="bg-card rounded-3xl p-6 border border-border/60 hover:shadow-soft transition-shadow"
              >
                <p className="text-xs text-muted-foreground mb-3">{p.date} · {p.read}</p>
                <h3 className="font-serif text-xl leading-snug mb-3">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
