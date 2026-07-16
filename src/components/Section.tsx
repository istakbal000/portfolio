import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface SectionProps {
  id: string
  title?: string
  subtitle?: string
  children: ReactNode
  className?: string
}

export default function Section({ id, title, subtitle, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`relative py-24 md:py-32 overflow-hidden ${className}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-16 text-center"
          >
            {title && (
              <h2 className="relative mb-4 inline-block text-3xl font-bold tracking-tight md:text-5xl">
                {title}
                <span className="absolute -bottom-2 left-0 h-px w-full bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
              </h2>
            )}
            {subtitle && (
              <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground md:text-lg">
                {subtitle}
              </p>
            )}
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  )
}
