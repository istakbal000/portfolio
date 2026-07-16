import { motion } from "framer-motion"
import Section from "@/components/Section"

const skillGroups = [
  {
    category: "Languages",
    color: "from-cyan-500/20 to-primary/10",
    accent: "text-cyan-400",
    skills: [
      { name: "JavaScript (ES6+)", level: 92 },
      { name: "TypeScript",        level: 88 },
      { name: "Python",            level: 85 },
      { name: "C++",               level: 72 },
      { name: "HTML5 / CSS3",      level: 95 },
    ],
  },
  {
    category: "Frameworks & Libraries",
    color: "from-primary/20 to-blue-500/10",
    accent: "text-primary",
    skills: [
      { name: "React.js",    level: 93 },
      { name: "Next.js",     level: 80 },
      { name: "Node.js",     level: 88 },
      { name: "Express.js",  level: 87 },
      { name: "FastAPI",     level: 82 },
      { name: "Django",      level: 70 },
      { name: "Tailwind CSS",level: 95 },
    ],
  },
  {
    category: "Databases",
    color: "from-green-500/20 to-teal-500/10",
    accent: "text-green-400",
    skills: [
      { name: "MongoDB",    level: 90 },
      { name: "PostgreSQL", level: 78 },
      { name: "SQL",        level: 76 },
      { name: "Redis",      level: 80 },
    ],
  },
  {
    category: "Tools & Cloud",
    color: "from-accent/20 to-purple-500/10",
    accent: "text-accent",
    skills: [
      { name: "Git & GitHub",      level: 92 },
      { name: "Docker",            level: 78 },
      { name: "GitHub Actions",    level: 72 },
      { name: "Vercel",            level: 88 },
      { name: "AWS / GCP",         level: 65 },
      { name: "Postman / Swagger", level: 85 },
    ],
  },
  {
    category: "AI / ML",
    color: "from-purple-500/20 to-pink-500/10",
    accent: "text-purple-400",
    skills: [
      { name: "Scikit-Learn",   level: 80 },
      { name: "LightGBM",       level: 75 },
      { name: "RAG Systems",    level: 82 },
      { name: "Llama 3 (local)",level: 72 },
      { name: "Prompt Engineering", level: 85 },
    ],
  },
  {
    category: "Concepts",
    color: "from-orange-500/20 to-yellow-500/10",
    accent: "text-orange-400",
    skills: [
      { name: "System Design",  level: 80 },
      { name: "DSA",            level: 78 },
      { name: "JWT / OAuth 2.0",level: 88 },
      { name: "OOP",            level: 90 },
      { name: "REST / WebSocket",level: 90 },
    ],
  },
]

function SkillBar({ name, level, accent, delay }: { name: string; level: number; accent: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className="space-y-1.5"
    >
      <div className="flex justify-between text-xs font-medium">
        <span className="text-muted-foreground">{name}</span>
        <span className={accent}>{level}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-border/60">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: delay + 0.1, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
        />
      </div>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <Section
      id="skills"
      title="Technical Arsenal"
      subtitle="Languages, frameworks, databases, and AI tools I use to ship production-grade software."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, gi) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: gi * 0.08 }}
            className="card-gradient-border group rounded-xl border border-border/40 bg-card/50 backdrop-blur-sm p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5"
          >
            {/* Header */}
            <div className={`mb-5 inline-flex items-center rounded-lg bg-gradient-to-br ${group.color} px-3 py-1`}>
              <h3 className={`text-sm font-bold ${group.accent}`}>{group.category}</h3>
            </div>

            {/* Skill bars */}
            <div className="space-y-3">
              {group.skills.map((skill, si) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  accent={group.accent}
                  delay={gi * 0.08 + si * 0.05}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
