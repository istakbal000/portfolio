import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export default function AnimatedCursor() {
  const [pos,       setPos]       = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible,  setIsVisible]  = useState(false)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY })
      if (!isVisible) setIsVisible(true)
    }

    const onOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement
      setIsHovering(
        !!(
          el.closest("a, button, [data-cursor-hover]") ||
          el.classList.contains("hover-trigger")
        )
      )
    }

    window.addEventListener("mousemove", onMove)
    window.addEventListener("mouseover", onOver)
    return () => {
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mouseover", onOver)
    }
  }, [isVisible])

  useEffect(() => {
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: coarse)").matches) {
      document.body.style.cursor = "none"
    }
    return () => { document.body.style.cursor = "auto" }
  }, [])

  if (!isVisible) return null

  return (
    <>
      {/* Inner dot */}
      <motion.div
        className="pointer-events-none fixed z-[9999] rounded-full"
        style={{
          width:  isHovering ? 10 : 6,
          height: isHovering ? 10 : 6,
          background: "hsl(199,100%,60%)",
          boxShadow: "0 0 6px hsl(199,100%,60%,0.8)",
          left: pos.x,
          top:  pos.y,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          x: pos.x - (isHovering ? 5 : 3),
          y: pos.y - (isHovering ? 5 : 3),
          scale: isHovering ? 1.4 : 1,
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.1 }}
      />
      {/* Outer ring */}
      <motion.div
        className="pointer-events-none fixed z-[9998] rounded-full border"
        style={{
          width: 32,
          height: 32,
          borderColor: "hsl(199,100%,50%,0.5)",
        }}
        animate={{
          x: pos.x - 16,
          y: pos.y - 16,
          scale: isHovering ? 1.6 : 1,
          borderColor: isHovering
            ? "hsl(265,80%,65%,0.7)"
            : "hsl(199,100%,50%,0.4)",
        }}
        transition={{ type: "tween", ease: "circOut", duration: 0.25 }}
      />
    </>
  )
}
