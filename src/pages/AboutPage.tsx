import { useRef, useSyncExternalStore } from 'react'
import { easeInOut, motion, useScroll, useTransform } from 'motion/react'
import { AboutSkills } from './AboutSkills'
import notebookPhoto from './art/about-notebook.jpg'
import './AboutPage.css'

const reducedMotionQuery = '(prefers-reduced-motion: reduce)'
const getReducedMotion = () => window.matchMedia(reducedMotionQuery).matches

function subscribeReducedMotion(notify: () => void) {
  const media = window.matchMedia(reducedMotionQuery)
  media.addEventListener('change', notify)
  return () => media.removeEventListener('change', notify)
}

function AboutSpread({ reducedMotion }: { reducedMotion: boolean }) {
  const spread = useRef<HTMLDivElement>(null)
  const { scrollYProgress: spreadProgress } = useScroll({ target: spread, offset: ['start start', 'end end'] })
  const backingTurn = useTransform(spreadProgress, [0.35, 0.6], [1.5, -1.5], { ease: easeInOut })
  const backingDrift = useTransform(spreadProgress, [0.35, 0.6], ['1%', '0%'], { ease: easeInOut })

  return (
    <div ref={spread} className="about-spread">
      <header
        className="about-opening page-header--about"
        aria-labelledby="about-opening-title"
      >
        <span className="eyebrow about-kicker">A little about me</span>
        <h1 id="about-opening-title">
          <span>Curious about software.</span>{' '}
          <em>Focused on building.</em>
        </h1>
        <p className="about-opening__description">I’m Ray Li, a Computer Science student at UC Irvine interested in software engineering, full-stack development, and artificial intelligence.</p>
      </header>

      <div className="about-art">
        <motion.div
          className="about-art__backing"
          aria-hidden="true"
          style={reducedMotion ? undefined : { x: backingDrift, rotate: backingTurn }}
        />
        <div className="about-art__marks" aria-hidden="true" />
        <figure className="about-art__frame">
          <img
            src={notebookPhoto}
            alt="A pencil sketch of connected boxes in a graph-paper notebook beside a keyboard"
            width={960}
            height={1200}
            decoding="async"
          />
        </figure>
      </div>

      <section className="about-story" aria-labelledby="about-story-title">
        <h2 id="about-story-title" className="about-editorial-heading">
          About Me
          <span className="about-story__underline" aria-hidden="true" />
        </h2>
        <div className="about-story__note">
          <p>I enjoy connecting the different parts of a software system: the interface people use, the APIs behind it, and the data that makes it work.</p>
          <p>Alongside full-stack development, I’m exploring AI research through LLM monitoring and audit-budget calibration. I’m looking for Software Engineering and AI internship opportunities where I can keep learning and contribute to practical problems.</p>
        </div>
      </section>
    </div>
  )
}

function AboutEducation() {
  return (
    <section className="about-education" aria-labelledby="about-education-title">
      <h2 id="about-education-title" className="about-editorial-heading">Education</h2>
      <div className="about-education__record">
        <div className="about-education__degree">
          <p className="eyebrow about-kicker">University of California, Irvine</p>
          <h3>B.S. Computer Science</h3>
        </div>
        <p className="about-education__date">
          Expected graduation
          <strong><time dateTime="2029-06">June 2029</time></strong>
        </p>
      </div>
    </section>
  )
}

export function AboutPage() {
  const scrapbook = useRef<HTMLDivElement>(null)
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false)
  const { scrollYProgress } = useScroll({ target: scrapbook, offset: ['start start', 'end end'] })
  const paper = useTransform(scrollYProgress, [0, 0.34, 0.68, 1], ['#f4ddd2', '#faede5', '#eee0e7', '#f8efeb'])
  const light = useTransform(scrollYProgress, [0, 1], [0, 24])

  return (
    <motion.div ref={scrapbook} className="about-scrapbook" style={reducedMotion ? undefined : { backgroundColor: paper }}>
      <motion.div className="about-scrapbook__light" aria-hidden="true" style={reducedMotion ? undefined : { y: light }} />
      <AboutSpread reducedMotion={reducedMotion} />
      <AboutEducation />
      <AboutSkills />
    </motion.div>
  )
}
