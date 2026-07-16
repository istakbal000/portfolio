import { motion } from "framer-motion"
import Section from "@/components/Section"
import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Code2, Brain, Trophy, Rocket, Cpu } from "lucide-react"

const highlights = [
  {
    icon: Code2,
    title: "Full-Stack Engineer",
    desc: "Production-grade MERN & Python backends with real-time capabilities, secure auth, and clean APIs.",
  },
  {
    icon: Brain,
    title: "AI/ML Builder",
    desc: "RAG pipelines, local LLM deployment (Llama 3), predictive ML models integrated into live products.",
  },
  {
    icon: Rocket,
    title: "Startup Mindset",
    desc: "50+ beta users on Freelance Hub, SDE Intern at BlueStock Fintech, always shipping.",
  },
  {
    icon: Trophy,
    title: "Hackathon Finalist",
    desc: "National finalist/qualifier across ET GenAI, IIT Patna, IIT Madras, ISRO, HP Power Labs, & more.",
  },
]

export default function About() {
  return (
    <Section
      id="about"
      title="About Me"
      subtitle="Final-year B.Tech CS student building full-stack platforms and AI-native products."
    >
      <div className="grid gap-12 lg:grid-cols-2 items-center">

        {/* ── Left card ── */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/15 to-accent/10 rounded-2xl blur-3xl" />
          <div className="relative rounded-2xl border border-primary/15 bg-card/60 backdrop-blur-sm p-8 shadow-xl">
            {/* Avatar placeholder */}
            <div className="mb-6 flex items-center gap-4">
              <div className="relative flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/30">
                <Cpu className="h-8 w-8 text-background" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Istakbal Hussain</h3>
                <p className="text-sm text-primary">Full-Stack &amp; AI/ML Engineer</p>
              </div>
            </div>

            <div className="space-y-4 text-muted-foreground leading-relaxed text-sm">
              <p>
                I'm a final-year <span className="text-foreground font-medium">B.Tech Computer Science</span> student
                at JIS College of Engineering (2023–2027), Kolkata, with a passion for building AI-native,
                production-grade software.
              </p>
              <p>
                My focus areas are <span className="text-primary font-medium">RAG-based GenAI systems</span>,{" "}
                <span className="text-accent font-medium">real-time full-stack platforms</span>, and scalable backend
                architectures. I've shipped projects used by real users — not just demos.
              </p>
              <p>
                Beyond code, I'm a <span className="text-foreground font-medium">national hackathon finalist</span> across
                multiple prestigious competitions — Economic Times GenAI Hack, IIT Patna HackOmatriX,
                ISRO Bhartiya Antariksh, IIT Madras Road Safety, and more.
              </p>
            </div>

            {/* Education quick-stat */}
            <div className="mt-6 flex items-center gap-3 rounded-lg border border-primary/15 bg-primary/5 p-3">
              <GraduationCap className="h-5 w-5 text-primary flex-shrink-0" />
              <div className="text-xs">
                <p className="font-semibold text-foreground">JIS College of Engineering</p>
                <p className="text-muted-foreground">B.Tech CS · 2023–2027 · CGPA 7.25/10</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Right: Highlight grid ── */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="card-gradient-border group h-full border-border/40 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10">
                <CardContent className="p-5 space-y-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-accent/10 text-primary transition-transform group-hover:scale-110">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h4 className="font-semibold text-foreground">{item.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

      </div>
    </Section>
  )
}
