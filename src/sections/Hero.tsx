import { useEffect, useState, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, Download, Mail, ChevronDown } from "lucide-react"
import { Github, Linkedin } from "@/components/icons"
import { Button } from "@/components/ui/button"

// Typing effect words
const TYPED_WORDS = [
  "Full-Stack Software Engineer",
  "AI/ML Builder",
  "RAG Systems Architect",
  "GenAI Developer",
]

function useTypingEffect(words: string[], speed = 60, pause = 1800) {
  const [display,   setDisplay]   = useState("")
  const [wordIdx,   setWordIdx]   = useState(0)
  const [charIdx,   setCharIdx]   = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIdx]
    let timeout: ReturnType<typeof setTimeout>

    if (!isDeleting && charIdx <= current.length) {
      timeout = setTimeout(() => setCharIdx(c => c + 1), speed)
    } else if (!isDeleting && charIdx > current.length) {
      timeout = setTimeout(() => setIsDeleting(true), pause)
    } else if (isDeleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx(c => c - 1), speed / 2)
    } else {
      setIsDeleting(false)
      setWordIdx(w => (w + 1) % words.length)
    }

    setDisplay(current.slice(0, charIdx))
    return () => clearTimeout(timeout)
  }, [charIdx, isDeleting, wordIdx, words, speed, pause])

  return display
}

// Floating particles background
function Particles() {
  const count = 28
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width:  Math.random() * 3 + 1,
            height: Math.random() * 3 + 1,
            left:   `${Math.random() * 100}%`,
            top:    `${Math.random() * 100}%`,
            background: i % 3 === 0
              ? "hsl(199,100%,60%)"
              : i % 3 === 1
              ? "hsl(265,80%,65%)"
              : "hsl(175,80%,55%)",
            opacity: Math.random() * 0.5 + 0.1,
          }}
          animate={{
            y:       [0, -(Math.random() * 60 + 20), 0],
            opacity: [0.1, 0.5, 0.1],
          }}
          transition={{
            duration:   Math.random() * 5 + 4,
            repeat:     Infinity,
            delay:      Math.random() * 4,
            ease:       "easeInOut",
          }}
        />
      ))}
    </div>
  )
}

export default function Hero() {
  const typed = useTypingEffect(TYPED_WORDS)
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] })
  const yBg  = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen overflow-hidden flex items-center pt-20"
    >
      {/* Parallax background blobs */}
      <motion.div style={{ y: yBg }} className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -top-[20%] -left-[10%] h-[60%] w-[60%] rounded-full bg-primary/10 blur-[140px]" />
        <div className="absolute top-[10%] -right-[15%] h-[55%] w-[55%] rounded-full bg-accent/10 blur-[140px]" />
        <div className="absolute bottom-[5%] left-[30%] h-[40%] w-[40%] rounded-full bg-primary/8 blur-[120px]" />
      </motion.div>

      <Particles />

      {/* Content */}
      <motion.div
        style={{ opacity: fade }}
        className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid gap-12 lg:grid-cols-[1fr_420px] items-center">

          {/* ── Left: Text ── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Available for new opportunities
            </motion.div>

            {/* Name */}
            <div className="space-y-2">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-base font-medium text-muted-foreground tracking-widest uppercase"
              >
                Hi, I'm
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35, duration: 0.7 }}
                className="text-5xl font-bold tracking-tight sm:text-6xl xl:text-7xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                <span className="gradient-text">Istakbal</span>{" "}
                <span className="text-foreground">Hussain</span>
              </motion.h1>
            </div>

            {/* Typed role */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-2 text-xl font-semibold text-muted-foreground sm:text-2xl min-h-[36px]"
            >
              <span className="text-primary">&gt;</span>
              <span>{typed}</span>
              <span className="ml-0.5 inline-block h-6 w-0.5 animate-[blink_1s_step-end_infinite] bg-primary align-middle" />
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.6 }}
              className="max-w-xl text-base text-muted-foreground leading-relaxed sm:text-lg"
            >
              Building{" "}
              <span className="text-primary font-medium">RAG-based GenAI systems</span> and{" "}
              <span className="text-accent font-medium">real-time full-stack platforms</span> that
              ship to production. National hackathon finalist across IIT Patna, IIT Madras, ISRO &amp; more.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="flex flex-wrap gap-3 pt-2"
            >
              <Button
                size="lg"
                className="hover-trigger group gap-2 bg-gradient-to-r from-primary to-cyan-400 text-background font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all"
                asChild
              >
                <a href="#projects">
                  View Projects
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="hover-trigger gap-2 border-primary/30 hover:border-primary hover:bg-primary/5 hover:-translate-y-0.5 transition-all"
                asChild
              >
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="h-4 w-4" />
                  Resume
                </a>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="hover-trigger gap-2 border-accent/30 text-accent hover:border-accent hover:bg-accent/5 hover:-translate-y-0.5 transition-all"
                asChild
              >
                <a href="#contact">
                  <Mail className="h-4 w-4" />
                  Contact Me
                </a>
              </Button>
            </motion.div>

            {/* Social icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="flex items-center gap-3 pt-2"
            >
              {[
                { href: "https://github.com/istakbalhussain", icon: Github, label: "GitHub" },
                { href: "https://linkedin.com/in/istakbal-hussain-b06966282", icon: Linkedin, label: "LinkedIn" },
                { href: "mailto:istakbalhussainistakbalhussain@gmail.com", icon: Mail, label: "Email" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="hover-trigger flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary/50 text-muted-foreground transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary hover:shadow-md hover:shadow-primary/20"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right: Terminal window ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Glow behind terminal */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-accent/10 rounded-2xl blur-2xl" />

              {/* Terminal */}
              <div className="relative rounded-xl border border-primary/20 bg-[hsl(222,47%,6%)] shadow-2xl shadow-black/60 overflow-hidden">
                {/* Title bar */}
                <div className="flex items-center gap-2 border-b border-border/40 bg-[hsl(222,40%,8%)] px-4 py-3">
                  <div className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                  <div className="h-3 w-3 rounded-full bg-[#febc2e]" />
                  <div className="h-3 w-3 rounded-full bg-[#28c840]" />
                  <span className="ml-3 flex-1 text-center text-xs text-muted-foreground font-mono">
                    istakbal@dev: ~/portfolio
                  </span>
                </div>

                {/* Terminal body */}
                <div className="p-5 font-mono text-sm space-y-3 text-muted-foreground leading-relaxed">
                  <TerminalLine prompt="$" command="whoami" delay={0.6} />
                  <TerminalOutput delay={0.9}>
                    <span className="text-green-400">Istakbal Hussain</span> — Full-Stack &amp; AI/ML Engineer
                  </TerminalOutput>

                  <TerminalLine prompt="$" command="cat stack.json" delay={1.2} />
                  <TerminalOutput delay={1.5}>
                    <span className="text-yellow-400">{"{"}</span><br />
                    &nbsp;&nbsp;<span className="text-primary">"frontend"</span>:{" "}
                    <span className="text-green-400">["React", "Next.js", "Tailwind"]</span>,<br />
                    &nbsp;&nbsp;<span className="text-primary">"backend"</span>:{" "}
                    <span className="text-green-400">["Node.js", "FastAPI", "Python"]</span>,<br />
                    &nbsp;&nbsp;<span className="text-primary">"ai_ml"</span>:{" "}
                    <span className="text-green-400">["RAG", "LightGBM", "Llama 3"]</span>,<br />
                    &nbsp;&nbsp;<span className="text-primary">"databases"</span>:{" "}
                    <span className="text-green-400">["MongoDB", "PostgreSQL", "Redis"]</span><br />
                    <span className="text-yellow-400">{"}"}</span>
                  </TerminalOutput>

                  <TerminalLine prompt="$" command="git log --oneline -3" delay={2.0} />
                  <TerminalOutput delay={2.3}>
                    <span className="text-accent">a1b2c3d</span> feat: RAG engine with Llama 3<br />
                    <span className="text-accent">e4f5g6h</span> feat: LightGBM air quality model<br />
                    <span className="text-accent">i7j8k9l</span> feat: Socket.io real-time chat
                  </TerminalOutput>

                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="inline-block text-primary"
                  >
                    █
                  </motion.span>
                </div>
              </div>
            </div>

            {/* Floating badges */}
            {[
              { label: "React",    pos: "-top-4 -right-4",  color: "from-cyan-500/20 to-primary/20"  },
              { label: "FastAPI",  pos: "-bottom-4 -left-4",color: "from-green-500/20 to-teal-500/20" },
              { label: "RAG + LLM",pos: "-bottom-6 right-10",color: "from-accent/20 to-purple-500/20" },
            ].map((b, i) => (
              <motion.div
                key={b.label}
                className={`absolute ${b.pos} rounded-full border border-primary/20 bg-gradient-to-br ${b.color} px-3 py-1 text-xs font-semibold text-foreground backdrop-blur-md`}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2.5 + i * 0.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
              >
                {b.label}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-xs text-muted-foreground"
        >
          <span>scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="h-4 w-4 text-primary" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

// ── Helpers ──

function TerminalLine({ prompt, command, delay }: { prompt: string; command: string; delay: number }) {
  return (
    <motion.p
      initial={{ opacity: 0, x: -4 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.3 }}
      className="flex gap-2"
    >
      <span className="text-primary select-none">{prompt}</span>
      <span className="text-foreground">{command}</span>
    </motion.p>
  )
}

function TerminalOutput({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay, duration: 0.4 }}
      className="pl-4 text-muted-foreground text-xs leading-5"
    >
      {children}
    </motion.div>
  )
}
