import { Mail, ArrowUp, MapPin } from "lucide-react"
import { Github, Linkedin } from "@/components/icons"

const navLinks = [
  { name: "About",        href: "#about" },
  { name: "Skills",       href: "#skills" },
  { name: "Experience",   href: "#experience" },
  { name: "Projects",     href: "#projects" },
  { name: "Achievements", href: "#achievements" },
  { name: "Education",    href: "#education" },
  { name: "Contact",      href: "#contact" },
]

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/istakbalhussain",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/istakbal-hussain-b06966282",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:istakbalhussainistakbalhussain@gmail.com",
    icon: Mail,
  },
]

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

  return (
    <footer className="relative border-t border-primary/10 bg-background/80 backdrop-blur-sm">
      {/* Top glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-3/4 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-4">
            <a href="#" onClick={e => { e.preventDefault(); scrollToTop() }} className="inline-flex items-center gap-2 text-xl font-bold">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent text-background text-sm font-black">
                IH
              </span>
              <span>Istakbal<span className="gradient-text">.dev</span></span>
            </a>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              Full-Stack Software Engineer &amp; AI/ML Builder crafting production-grade GenAI systems and real-time platforms.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              Kolkata, India
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground uppercase tracking-widest">Navigation</h4>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
              {navLinks.map(link => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground uppercase tracking-widest">Connect</h4>
            <div className="flex gap-3">
              {socials.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="hover-trigger flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary/50 text-muted-foreground transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary hover:shadow-md hover:shadow-primary/20"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Istakbal Hussain. Built with React, Tailwind &amp; Framer Motion.
          </p>
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="hover-trigger flex h-9 w-9 items-center justify-center rounded-full border border-border bg-secondary/50 text-muted-foreground transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary hover:-translate-y-1"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}
