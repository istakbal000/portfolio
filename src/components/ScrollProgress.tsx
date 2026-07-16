import { motion, useScroll, useSpring } from "framer-motion"

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      className="fixed left-0 right-0 top-0 z-[10000] h-[2px] origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg, hsl(199,100%,50%), hsl(265,80%,65%))",
        boxShadow: "0 0 10px hsl(199,100%,50%,0.6)",
      }}
    />
  )
}
