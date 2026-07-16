import { motion } from "framer-motion"
import Section from "@/components/Section"
import { Trophy, Award, Star, Zap, Globe, Cpu, Rocket } from "lucide-react"

const achievements = [
  {
    tier:  "National Finalist",
    label: "Economic Times GenAI Hackathon",
    icon:  Trophy,
    color: "from-yellow-500 to-orange-400",
    text:  "text-yellow-400",
    desc:  "National-level finalist in India's premier GenAI hackathon hosted by Economic Times.",
    badge: "🏆 National Finalist",
  },
  {
    tier:  "Finalist",
    label: "India Innovates 2026",
    icon:  Award,
    color: "from-cyan-500 to-primary",
    text:  "text-cyan-400",
    desc:  "Selected as a national finalist among hundreds of innovation-driven teams.",
    badge: "🥈 Finalist",
  },
  {
    tier:  "Finalist",
    label: "IIT Patna — HackOmatriX",
    icon:  Star,
    color: "from-primary to-blue-500",
    text:  "text-primary",
    desc:  "Finalist at the prestigious hackathon hosted by IIT Patna.",
    badge: "🥈 Finalist",
  },
  {
    tier:  "National Qualifier",
    label: "ISRO Bhartiya Antariksh Hackathon 2025",
    icon:  Rocket,
    color: "from-orange-400 to-red-500",
    text:  "text-orange-400",
    desc:  "Qualified at national level for ISRO's flagship space-tech hackathon.",
    badge: "✅ Qualifier",
  },
  {
    tier:  "National Qualifier",
    label: "IIT Madras — Road Safety Hackathon 2025",
    icon:  Globe,
    color: "from-green-400 to-teal-500",
    text:  "text-green-400",
    desc:  "Nationally qualified for the road-safety innovation challenge by IIT Madras.",
    badge: "✅ Qualifier",
  },
  {
    tier:  "National Qualifier",
    label: "HP Power Labs 2025",
    icon:  Zap,
    color: "from-accent to-purple-500",
    text:  "text-accent",
    desc:  "Qualified nationally for HP's Power Labs innovation & engineering challenge.",
    badge: "✅ Qualifier",
  },
]

const stats = [
  { value: "6+",    label: "Hackathons", icon: Trophy },
  { value: "50+",   label: "Beta Users",  icon: Award },
  { value: "99.2%", label: "Uptime",      icon: Zap },
  { value: "+30%",  label: "Dev Speed",   icon: Cpu },
]

export default function Achievements() {
  return (
    <Section
      id="achievements"
      title="Achievements"
      subtitle="National-level recognition across India's top hackathons — IIT, ISRO, IIT Madras, and beyond."
    >
      {/* Stats strip */}
      <div className="mb-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.45 }}
            className="rounded-xl border border-primary/15 bg-card/50 p-5 text-center backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10"
          >
            <s.icon className="mx-auto mb-2 h-5 w-5 text-primary" />
            <div className="text-3xl font-extrabold gradient-text">{s.value}</div>
            <div className="mt-1 text-xs text-muted-foreground font-medium">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Hackathon cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((a, i) => {
          const Icon = a.icon
          return (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="card-gradient-border group relative overflow-hidden rounded-xl border border-border/40 bg-card/50 backdrop-blur-sm p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
            >
              {/* Background gradient blob */}
              <div className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${a.color} opacity-10 blur-2xl transition-opacity group-hover:opacity-20`} />

              {/* Icon + badge */}
              <div className="mb-4 flex items-start justify-between">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${a.color} shadow-md`}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <span className={`rounded-full border border-current px-2.5 py-0.5 text-[10px] font-bold ${a.text} opacity-80`}>
                  {a.badge}
                </span>
              </div>

              {/* Text */}
              <p className={`mb-1 text-[10px] font-bold uppercase tracking-widest ${a.text}`}>
                {a.tier}
              </p>
              <h4 className="text-sm font-bold text-foreground leading-snug mb-2">{a.label}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">{a.desc}</p>
            </motion.div>
          )
        })}
      </div>
    </Section>
  )
}
