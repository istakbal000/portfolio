import { motion } from "framer-motion"
import Section from "@/components/Section"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar, Building2, TrendingUp } from "lucide-react"

const experiences = [
  {
    company:  "BlueStock Fintech",
    logo:     "BF",
    role:     "Software Development Engineer Intern",
    location: "Mumbai, India (Remote)",
    duration: "Aug 2025 – Nov 2025",
    type:     "Internship",
    tagline:  "Fintech startup building innovative financial data management solutions.",
    impact: [
      { stat: "<2s",   label: "dashboard lag" },
      { stat: "99.2%", label: "uptime achieved" },
      { stat: "+30%",  label: "dev speed boost" },
      { stat: "5d→2d", label: "onboarding time" },
    ],
    achievements: [
      "Integrated 3rd-party financial APIs for real-time stock market data feeds, enabling live dashboard updates.",
      "Cut dashboard latency to <2s by optimising API calls and implementing server-side caching strategies.",
      "Achieved 99.2% uptime by automating data sync and maintenance via Node.js cron job scheduling.",
      "Refactored a monolithic frontend into 12 modular React components, boosting development velocity by 30%.",
      "Migrated authentication system to OAuth2/SSO, improving security posture and reducing login friction.",
      "Built a Scikit-learn stock price forecasting tool with ±3.2% mean error for internal analytics.",
      "Standardised REST API documentation with Swagger/OpenAPI, cutting engineer onboarding from 5 days to 2.",
    ],
    tech: ["React", "Node.js", "Python", "Scikit-Learn", "OAuth2", "Swagger", "Cron Jobs", "REST APIs"],
  },
]

export default function Experience() {
  return (
    <Section
      id="experience"
      title="Work Experience"
      subtitle="Professional experience shipping production software at a high-growth fintech."
    >
      <div className="relative mx-auto max-w-4xl">
        {/* Vertical timeline rule */}
        <div className="absolute left-6 top-8 h-[calc(100%-2rem)] w-px bg-gradient-to-b from-primary/60 via-accent/40 to-transparent md:left-8" />

        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65 }}
            className="relative pl-16 md:pl-20"
          >
            {/* Timeline dot */}
            <div className="absolute left-4 top-6 md:left-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-primary bg-background shadow-md shadow-primary/30">
              <div className="h-2 w-2 rounded-full bg-primary" />
            </div>

            {/* Card */}
            <div className="card-gradient-border mb-12 overflow-hidden rounded-2xl border border-primary/15 bg-card/60 backdrop-blur-sm shadow-xl shadow-black/20">
              {/* Top stripe */}
              <div className="h-1 bg-gradient-to-r from-primary via-cyan-400 to-accent" />

              <div className="p-6 md:p-8">
                {/* Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between mb-6">
                  <div className="flex items-start gap-4">
                    {/* Company avatar */}
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-cyan-400 text-background text-sm font-black shadow-lg shadow-primary/30">
                      {exp.logo}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{exp.role}</h3>
                      <div className="mt-1 flex items-center gap-2">
                        <Building2 className="h-3.5 w-3.5 text-primary" />
                        <span className="text-sm font-semibold text-primary">{exp.company}</span>
                      </div>
                    </div>
                  </div>

                  {/* Meta info */}
                  <div className="flex flex-col gap-1.5 text-xs text-muted-foreground sm:items-end">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-primary" />
                      {exp.duration}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-primary" />
                      {exp.location}
                    </div>
                    <Badge variant="secondary" className="w-fit text-[10px] border-primary/20 bg-primary/10 text-primary">
                      {exp.type}
                    </Badge>
                  </div>
                </div>

                {/* Impact row */}
                <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {exp.impact.map(item => (
                    <div
                      key={item.label}
                      className="rounded-lg border border-primary/10 bg-primary/5 p-3 text-center"
                    >
                      <div className="text-base font-extrabold gradient-text">{item.stat}</div>
                      <div className="mt-0.5 text-[10px] text-muted-foreground">{item.label}</div>
                    </div>
                  ))}
                </div>

                <p className="mb-4 text-sm text-muted-foreground italic">{exp.tagline}</p>

                {/* Achievement list */}
                <div className="mb-5 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    <TrendingUp className="h-3.5 w-3.5 text-primary" />
                    Key Contributions
                  </div>
                  <ul className="space-y-2">
                    {exp.achievements.map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.06, duration: 0.35 }}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gradient-to-br from-primary to-accent" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Tech chips */}
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map(t => (
                    <span
                      key={t}
                      className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-2.5 py-0.5 text-xs font-medium text-primary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
