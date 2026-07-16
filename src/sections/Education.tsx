import { motion } from "framer-motion"
import Section from "@/components/Section"
import { GraduationCap, BookOpen, Star, Calendar } from "lucide-react"

const education = [
  {
    degree:      "Bachelor of Technology — Computer Science & Engineering",
    institution: "JIS College of Engineering",
    university:  "Maulana Abul Kalam Azad University of Technology (MAKAUT)",
    location:    "Kalyani, West Bengal, Kolkata, India",
    duration:    "2023 – 2027",
    cgpa:        "7.25 / 10",
    status:      "Final Year (Ongoing)",
    highlights: [
      "Specialising in full-stack development, AI/ML, and distributed systems.",
      "Engaged in national hackathons, open-source projects, and industry internships.",
      "Coursework: Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, Machine Learning.",
    ],
    courses: ["DSA", "DBMS", "OS", "Networks", "Machine Learning", "OOP", "System Design"],
  },
]

export default function Education() {
  return (
    <Section
      id="education"
      title="Education"
      subtitle="Academic foundation underpinning everything I build."
    >
      <div className="mx-auto max-w-3xl">
        {education.map((edu, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="relative"
          >
            {/* Main card */}
            <div className="card-gradient-border relative overflow-hidden rounded-2xl border border-primary/20 bg-card/60 backdrop-blur-sm shadow-xl">
              {/* Top colour bar */}
              <div className="h-1 bg-gradient-to-r from-primary via-cyan-400 to-accent" />

              <div className="p-6 md:p-8">
                {/* Header */}
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  {/* Icon */}
                  <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-cyan-400 shadow-lg shadow-primary/30">
                    <GraduationCap className="h-8 w-8 text-background" />
                  </div>

                  <div className="flex-1 space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-primary">
                      {edu.status}
                    </p>
                    <h3 className="text-xl font-bold text-foreground leading-snug">{edu.degree}</h3>
                    <p className="text-sm font-semibold text-foreground/80">{edu.institution}</p>
                    <p className="text-xs text-muted-foreground">{edu.university}</p>
                  </div>

                  {/* CGPA badge */}
                  <div className="flex-shrink-0 rounded-xl border border-primary/25 bg-primary/5 p-4 text-center">
                    <div className="text-2xl font-extrabold gradient-text">{edu.cgpa}</div>
                    <div className="mt-0.5 text-[10px] text-muted-foreground font-medium">CGPA</div>
                  </div>
                </div>

                {/* Metadata row */}
                <div className="mt-5 flex flex-wrap gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-primary" />
                    {edu.duration}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Star className="h-3.5 w-3.5 text-primary" />
                    {edu.location}
                  </div>
                </div>

                {/* Divider */}
                <div className="my-5 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

                {/* Highlights */}
                <div className="mb-5 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    <BookOpen className="h-3.5 w-3.5 text-primary" />
                    Academic Focus
                  </div>
                  <ul className="space-y-2">
                    {edu.highlights.map((h, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -6 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.07 }}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gradient-to-br from-primary to-accent" />
                        {h}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Coursework chips */}
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Key Coursework</p>
                  <div className="flex flex-wrap gap-2">
                    {edu.courses.map(c => (
                      <span
                        key={c}
                        className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
