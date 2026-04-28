import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="bg-gradient-sand border-t border-border/60 mt-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-block w-6 h-6 rounded-full bg-primary/90" />
            <span className="font-serif text-lg">Kuisebmund Physio</span>
          </div>
          <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
            A small, quiet clinic on the Swakopmund coast — helping people move a little easier,
            one session at a time.
          </p>
        </div>
        <div>
          <h4 className="font-serif text-base mb-3">Visit</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            14 Sam Nujoma Avenue<br />
            Swakopmund, Namibia
          </p>
        </div>
        <div>
          <h4 className="font-serif text-base mb-3">Find us</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-foreground">About</Link></li>
            <li><Link to="/services" className="hover:text-foreground">Services</Link></li>
            <li><Link to="/blog" className="hover:text-foreground">Journal</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">Book a session</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto max-w-6xl px-5 md:px-8 py-5 text-xs text-muted-foreground flex flex-col md:flex-row justify-between gap-2">
          <p>© {new Date().getFullYear()} Kuisebmund Physiotherapy. Made with care in Swakopmund.</p>
          <p>Registered with the Health Professions Council of Namibia.</p>
        </div>
      </div>
    </footer>
  );
}
