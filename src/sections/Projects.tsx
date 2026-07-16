import { useRef } from "react"
import { motion, useMotionValue, useSpring, useMotionTemplate } from "framer-motion"
import Section from "@/components/Section"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Users, Zap, Brain } from "lucide-react"
import { Github } from "@/components/icons"

const projects = [
  {
    title:       "Freelance Hub",
    subtitle:    "Full-Stack SaaS Platform",
    description: "A production-grade SaaS platform for freelancers to manage contracts, milestones, payments, and real-time client communication. Onboarded 50+ beta users.",
    icon:        Users,
    iconColor:   "from-cyan-500 to-primary",
    gradient:    "from-cyan-500/10 via-primary/5 to-transparent",
    border:      "hover:border-cyan-500/40",
    metrics: [
      { label: "Beta Users",     value: "50+" },
      { label: "Msg Latency",    value: "<150ms" },
      { label: "API Response",   value: "-45%" },
    ],
    highlights: [
      "JWT authentication with full Role-Based Access Control (RBAC)",
      "Real-time messaging via Socket.io — latency under 150ms",
      "MongoDB compound indexing — 45% API response time reduction",
      "Docker + Redis caching for scalable deployment",
    ],
    tech: ["React", "Node.js", "MongoDB", "Redis", "Socket.IO", "Docker", "JWT", "RBAC"],
    github: "https://github.com/istakbalhussain/Freelance-hub",
    live:   "https://freelance-hub-1-u1to.onrender.com",
  },
  {
    title:       "AirIntel-X",
    subtitle:    "AI-Powered Air Quality Platform",
    description: "Real-time AQI monitoring dashboard with a LightGBM ML prediction engine and a local Llama 3 RAG system that generates personalised health advisories.",
    icon:        Brain,
    iconColor:   "from-purple-500 to-accent",
    gradient:    "from-accent/10 via-purple-500/5 to-transparent",
    border:      "hover:border-accent/40",
    metrics: [
      { label: "Model Accuracy", value: "89%" },
      { label: "API Cost",       value: "-60%" },
      { label: "Response Time",  value: "<200ms" },
    ],
    highlights: [
      "React + Tailwind real-time AQI dashboard via WebSockets",
      "FastAPI microservice with LightGBM model (89% accuracy)",
      "Local Llama 3 RAG engine for personalised health advisories",
      "Redis caching — 60% API cost reduction, <200ms response",
    ],
    tech: ["React", "FastAPI", "Python", "LightGBM", "Llama 3", "RAG", "Redis", "WebSockets"],
    github: "https://github.com/istakbalhussain/-AirIntel-X",
    live:   null,
  },
  {
    title:       "ScanLearn",
    subtitle:    "AI Notes → Quiz Generator",
    description: "AI-powered platform that converts handwritten notes to structured quizzes using OCR. Helps students learn faster with auto-generated assessments and PDF export.",
    icon:        Zap,
    iconColor:   "from-yellow-500 to-orange-400",
    gradient:    "from-yellow-500/10 via-orange-400/5 to-transparent",
    border:      "hover:border-yellow-500/40",
    metrics: [
      { label: "Tech Stack",    value: "OCR + AI" },
      { label: "Export",        value: "PDF" },
      { label: "Processing",    value: "Real-time" },
    ],
    highlights: [
      "Tesseract.js OCR for handwritten text extraction",
      "AI-powered quiz generation from extracted content",
      "PDF export for study materials",
      "Real-time processing pipeline",
    ],
    tech: ["React", "Node.js", "Tesseract.js", "AI APIs", "PDF.js"],
    github: "https://github.com/istakbalhussain/scan-learn-smart-quiz",
    live:   "https://scan-learn-smart-quiz.lovable.app",
  },
]

// 3-D tilt card
function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const xs = useSpring(x, { stiffness: 250, damping: 30 })
  const ys = useSpring(y, { stiffness: 250, damping: 30 })
  const transform = useMotionTemplate`perspective(900px) rotateX(${ys}deg) rotateY(${xs}deg)`

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set(((e.clientX - r.left) / r.width - 0.5) * 12)
    y.set(-((e.clientY - r.top)  / r.height - 0.5) * 12)
  }
  const onLeave = () => { x.set(0); y.set(0) }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ transform, transformStyle: "preserve-3d" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Featured Projects"
      subtitle="Production-grade builds showcasing full-stack depth and AI integration."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, idx) => {
          const Icon = p.icon
          return (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
            >
              <TiltCard className="h-full">
                <div
                  className={`card-gradient-border group flex h-full flex-col overflow-hidden rounded-xl border border-border/40 bg-card/60 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10 ${p.border}`}
                >
                  {/* Gradient header strip */}
                  <div className={`relative h-32 bg-gradient-to-br ${p.gradient} overflow-hidden`}>
                    {/* Grid lines */}
                    <div
                      className="absolute inset-0 opacity-20"
                      style={{
                        backgroundImage: "linear-gradient(hsl(199,100%,50%,0.1) 1px, transparent 1px), linear-gradient(90deg, hsl(199,100%,50%,0.1) 1px, transparent 1px)",
                        backgroundSize: "24px 24px",
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${p.iconColor} shadow-xl transition-transform duration-300 group-hover:scale-110`}>
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                    </div>
                    {/* Top gradient border */}
                    <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-5 gap-4">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-primary mb-1">{p.subtitle}</p>
                      <h3 className="text-lg font-bold text-foreground transition-colors group-hover:text-primary">
                        {p.title}
                      </h3>
                      <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{p.description}</p>
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-3 gap-2">
                      {p.metrics.map(m => (
                        <div key={m.label} className="rounded-lg border border-border/40 bg-background/40 p-2 text-center">
                          <div className="text-xs font-bold gradient-text">{m.value}</div>
                          <div className="mt-0.5 text-[9px] text-muted-foreground">{m.label}</div>
                        </div>
                      ))}
                    </div>

                    {/* Features */}
                    <ul className="space-y-1.5">
                      {p.highlights.map(h => (
                        <li key={h} className="flex items-start gap-2 text-xs text-muted-foreground">
                          <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-primary" />
                          {h}
                        </li>
                      ))}
                    </ul>

                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {p.tech.map(t => (
                        <Badge
                          key={t}
                          variant="secondary"
                          className="text-[10px] border-primary/15 bg-primary/5 text-primary/80 hover:bg-primary/10"
                        >
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Footer buttons */}
                  <div className="flex gap-2 border-t border-border/30 p-4">
                    <Button
                      size="sm"
                      variant="outline"
                      className="hover-trigger flex-1 gap-1.5 border-border/60 text-xs hover:border-primary/50 hover:bg-primary/5 hover:text-primary"
                      asChild
                    >
                      <a href={p.github} target="_blank" rel="noopener noreferrer">
                        <Github className="h-3.5 w-3.5" /> Code
                      </a>
                    </Button>
                    {p.live ? (
                      <Button
                        size="sm"
                        className="hover-trigger flex-1 gap-1.5 bg-gradient-to-r from-primary to-cyan-400 text-background text-xs font-semibold shadow-md shadow-primary/20"
                        asChild
                      >
                        <a href={p.live} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-3.5 w-3.5" /> Live
                        </a>
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 gap-1.5 border-border/30 text-xs text-muted-foreground cursor-not-allowed opacity-50"
                        disabled
                      >
                        <ExternalLink className="h-3.5 w-3.5" /> Private
                      </Button>
                    )}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          )
        })}
      </div>
    </Section>
  )
}
