import { motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

/**
 * SectionTransition
 * Wraps top-level website sections / divs to create high-end Framer/Nomina-style
 * curtain stacking transitions between major sections as the user scrolls.
 *
 * Each successive section slides over the previous one with depth scaling,
 * elevation shadow, and smooth Lenis-driven inertial gliding.
 */
export default function SectionTransition({
  children,
  zIndex = 1,
  className = '',
  id,
  style = {},
  isSticky = false,
  enableExitDepth = true,
  bg = '#050505',
}) {
  const containerRef = useRef(null)
  const [disableEffects, setDisableEffects] = useState(
    () => (typeof window !== 'undefined' ? window.innerWidth <= 960 || window.innerHeight < 700 : false)
  )

  useEffect(() => {
    const checkViewport = () => {
      const tooShort = containerRef.current
        ? containerRef.current.offsetHeight > window.innerHeight + 24
        : false
      setDisableEffects(window.innerWidth <= 960 || window.innerHeight < 700 || (isSticky && tooShort))
    }
    checkViewport()
    window.addEventListener('resize', checkViewport)
    return () => window.removeEventListener('resize', checkViewport)
  }, [isSticky])

  // Track scroll from when the section is at top of viewport to when its bottom hits top
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  // Subtle depth exit: scale down and dim as the next section curtains over it (desktop only)
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95])
  const opacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.92, 0.55])
  const y = useTransform(scrollYProgress, [0, 1], [0, 40])

  const useSticky = isSticky && !disableEffects
  const useDepth = enableExitDepth && !disableEffects

  return (
    <div
      ref={containerRef}
      id={id}
      data-nav-theme={bg?.toLowerCase() === '#ffffff' ? 'light' : 'dark'}
      className={`section-curtain-wrap ${className}`}
      style={{
        position: useSticky ? 'sticky' : 'relative',
        top: useSticky ? 0 : undefined,
        zIndex,
        backgroundColor: bg,
        // Curtain drop shadow over previous section
        boxShadow: zIndex > 1 && !disableEffects ? '0 -35px 70px -10px rgba(0, 0, 0, 0.98)' : 'none',
        borderTop: zIndex > 1 ? '1px solid rgba(255, 255, 255, 0.08)' : 'none',
        ...style,
      }}
    >
      <motion.div
        style={useDepth ? { scale, opacity, y, originY: 0 } : {}}
        className="section-curtain-inner"
      >
        {children}
      </motion.div>
    </div>
  )
}
