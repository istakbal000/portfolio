import { useState } from "react"
import { motion } from "framer-motion"
import Section from "@/components/Section"
import { Button } from "@/components/ui/button"
import { Send, MapPin, Mail, Phone, MessageSquare, CheckCircle2 } from "lucide-react"
import { Github, Linkedin } from "@/components/icons"

const contactInfo = [
  {
    icon:  Mail,
    label: "Email",
    value: "istakbalhussainistakbalhussain@gmail.com",
    href:  "mailto:istakbalhussainistakbalhussain@gmail.com",
    color: "from-cyan-500/20 to-primary/10",
    text:  "text-cyan-400",
  },
  {
    icon:  Phone,
    label: "Phone",
    value: "+91 (available on request)",
    href:  null,
    color: "from-green-500/20 to-teal-500/10",
    text:  "text-green-400",
  },
  {
    icon:  MapPin,
    label: "Location",
    value: "Kolkata, West Bengal, India",
    href:  null,
    color: "from-accent/20 to-purple-500/10",
    text:  "text-accent",
  },
]

const socials = [
  {
    icon:  Github,
    label: "GitHub",
    href:  "https://github.com/istakbalhussain",
    username: "@istakbalhussain",
    color: "hover:border-white/30 hover:bg-white/5 hover:text-white",
  },
  {
    icon:  Linkedin,
    label: "LinkedIn",
    href:  "https://linkedin.com/in/istakbal-hussain-b06966282",
    username: "istakbal-hussain",
    color: "hover:border-blue-400/40 hover:bg-blue-400/5 hover:text-blue-400",
  },
  {
    icon:  Mail,
    label: "Email",
    href:  "mailto:istakbalhussainistakbalhussain@gmail.com",
    username: "Direct mail",
    color: "hover:border-primary/40 hover:bg-primary/5 hover:text-primary",
  },
]

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    const form = e.currentTarget
    const data = new FormData(form)

    try {
      const response = await fetch("https://formspree.io/f/xjkvndae", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      })
      if (response.ok) {
        setSent(true)
        form.reset()
      }
    } catch (_) {
      // fallback: open mailto
      const name    = data.get("name")    as string
      const email   = data.get("email")   as string
      const message = data.get("message") as string
      window.location.href = `mailto:istakbalhussainistakbalhussain@gmail.com?subject=Portfolio Contact from ${name}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`
    } finally {
      setLoading(false)
    }
  }

  return (
    <Section
      id="contact"
      title="Get in Touch"
      subtitle="Open for new opportunities, collaborations, and interesting conversations."
    >
      <div className="grid gap-10 lg:grid-cols-[380px_1fr]">

        {/* ── Left: info panel ── */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          {/* Availability banner */}
          <div className="rounded-xl border border-primary/25 bg-gradient-to-br from-primary/10 to-cyan-500/5 p-5 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
              </span>
              <span className="text-sm font-semibold text-green-400">Available for opportunities</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Currently open to SDE roles, AI/ML engineer positions, freelance collaborations, and hackathon teams.
            </p>
          </div>

          {/* Contact details */}
          <div className="space-y-3">
            {contactInfo.map(info => {
              const Icon = info.icon
              const inner = (
                <div className={`group flex items-center gap-4 rounded-xl border border-border/40 bg-gradient-to-br ${info.color} p-4 backdrop-blur-sm transition-all hover:border-primary/30 hover:-translate-y-0.5`}>
                  <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-background/40 ${info.text}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{info.label}</p>
                    <p className={`text-sm font-medium ${info.href ? "hover:underline" : ""} break-all`}>{info.value}</p>
                  </div>
                </div>
              )
              return info.href
                ? <a key={info.label} href={info.href}>{inner}</a>
                : <div key={info.label}>{inner}</div>
            })}
          </div>

          {/* Social links */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Find me on</p>
            <div className="space-y-2">
              {socials.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className={`hover-trigger flex items-center gap-3 rounded-lg border border-border/40 bg-secondary/30 px-4 py-3 text-sm text-muted-foreground transition-all ${s.color}`}
                >
                  <s.icon className="h-4 w-4 flex-shrink-0" />
                  <div>
                    <span className="font-medium">{s.label}</span>
                    <span className="ml-2 text-xs opacity-60">{s.username}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Right: Contact form ── */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div className="card-gradient-border relative rounded-2xl border border-primary/15 bg-card/60 backdrop-blur-sm p-6 md:p-8 shadow-xl">
            {/* Top stripe */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent rounded-t-2xl" />

            <div className="mb-6 flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-bold">Send a Message</h3>
            </div>

            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center gap-4 py-12 text-center"
              >
                <CheckCircle2 className="h-14 w-14 text-green-400" />
                <h4 className="text-xl font-bold">Message Sent!</h4>
                <p className="text-sm text-muted-foreground max-w-xs">
                  Thanks for reaching out. I'll get back to you as soon as possible.
                </p>
                <Button
                  variant="outline"
                  className="mt-2 border-primary/30 hover:bg-primary/5"
                  onClick={() => setSent(false)}
                >
                  Send another
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full rounded-lg border border-border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-primary/60 focus:outline-none focus:ring-1 focus:ring-primary/30"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-primary/60 focus:outline-none focus:ring-1 focus:ring-primary/30"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="What's this about?"
                    className="w-full rounded-lg border border-border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-primary/60 focus:outline-none focus:ring-1 focus:ring-primary/30"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about your project, opportunity, or just say hi..."
                    className="w-full resize-none rounded-lg border border-border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-primary/60 focus:outline-none focus:ring-1 focus:ring-primary/30"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  size="lg"
                  className="hover-trigger w-full gap-2 bg-gradient-to-r from-primary to-cyan-400 text-background font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all disabled:opacity-70 disabled:cursor-wait"
                >
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-background/30 border-t-background" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </Button>

                <p className="text-center text-[10px] text-muted-foreground">
                  Powered by Formspree · No spam, ever.
                </p>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </Section>
  )
}
