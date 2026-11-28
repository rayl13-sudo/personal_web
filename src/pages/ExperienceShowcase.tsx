import { useRef, useSyncExternalStore, type ReactNode } from 'react'
import { easeInOut, easeOut, motion, useScroll, useTransform } from 'motion/react'
import { ExperienceChapters } from './ExperienceChapters'

const motionQuery = '(prefers-reduced-motion: reduce)'
const prefersReducedMotion = () => window.matchMedia(motionQuery).matches

function subscribeToMotionPreference(notify: () => void) {
  const preference = window.matchMedia(motionQuery)
  preference.addEventListener('change', notify)
  return () => preference.removeEventListener('change', notify)
}

function ExperienceCamera({ intro, reducedMotion }: { intro: ReactNode; reducedMotion: boolean }) {
  const opening = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: opening, offset: ['start start', 'end end'] })

  const titleScale = useTransform(scrollYProgress, [0, 0.52, 0.7], [1, 1, 1.025], { ease: easeInOut })
  const titleOpacity = useTransform(scrollYProgress, [0, 0.52, 0.7], [1, 1, 0], { ease: easeInOut })

  const focusScale = useTransform(scrollYProgress, [0.7, 0.88], [0.98, 1], { ease: easeOut })
  const focusOpacity = useTransform(scrollYProgress, [0.7, 0.88], [0, 1], { ease: easeInOut })
  const focusX = useTransform(scrollYProgress, [0.7, 0.88], [12, 0], { ease: easeInOut })

  const lensDepth = useTransform(scrollYProgress, [0.52, 0.88], [-12, 12], { ease: easeInOut })
  const lensTilt = useTransform(scrollYProgress, [0.52, 0.88], [-7, -3], { ease: easeInOut })
  const lensLight = useTransform(scrollYProgress, [0.52, 0.7, 0.88], [0.86, 0.95, 0.86], { ease: easeInOut })

  return (
    <section ref={opening} className="experience-opening" aria-labelledby="experience-title">
      <div className="experience-camera">
        <div className="experience-camera__optics" aria-hidden="true">
          <motion.div className="experience-camera__lens" style={reducedMotion ? undefined : { z: lensDepth, rotateY: lensTilt }}>
            <span className="experience-camera__plane experience-camera__plane--far" />
            <span className="experience-camera__plane experience-camera__plane--near" />
            <motion.span className="experience-camera__field" style={reducedMotion ? undefined : { opacity: lensLight }} />
            <span className="experience-camera__beam" />
          </motion.div>
        </div>

        <div className="experience-camera__view">
          <motion.header
            className="experience-camera__copy page-header--experience"
            style={reducedMotion ? undefined : { scale: titleScale, opacity: titleOpacity }}
          >
            {intro}
          </motion.header>
          {!reducedMotion && (
            <motion.div
              className="experience-camera__focus"
              aria-hidden="true"
              style={{ x: focusX, scale: focusScale, opacity: focusOpacity }}
            >
              <span>1 Up Park</span>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}

export default function ExperienceShowcase({ intro }: { intro: ReactNode }) {
  const reducedMotion = useSyncExternalStore(subscribeToMotionPreference, prefersReducedMotion, () => false)

  return (
    <div className="experience-showcase">
      <ExperienceCamera intro={intro} reducedMotion={reducedMotion} />
      <ExperienceChapters />
    </div>
  )
}
