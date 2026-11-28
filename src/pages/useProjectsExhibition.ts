import { useCallback, useLayoutEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent } from 'react'
import { useMotionValue } from 'motion/react'

const reducedMotionQuery = '(prefers-reduced-motion: reduce)'
const getReducedMotion = () => window.matchMedia(reducedMotionQuery).matches

function subscribeToMotionPreference(notify: () => void) {
  const media = window.matchMedia(reducedMotionQuery)
  media.addEventListener('change', notify)
  return () => media.removeEventListener('change', notify)
}

function getSlides(track: HTMLDivElement) {
  return Array.from(track.children).filter((child): child is HTMLElement => (
    child instanceof HTMLElement && child.classList.contains('projects-exhibit')
  ))
}

function nearestSlide(slides: HTMLElement[], viewport: HTMLDivElement) {
  const center = viewport.scrollLeft + viewport.clientWidth / 2
  let nearest = 0
  let distance = Infinity
  slides.forEach((slide, index) => {
    const nextDistance = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center)
    if (nextDistance < distance) {
      nearest = index
      distance = nextDistance
    }
  })
  return nearest
}

/** Native local browsing; vertical page scrolling is never used or intercepted. */
export function useProjectsExhibition(count: number) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progress = useMotionValue(0)
  const reducedMotion = useSyncExternalStore(subscribeToMotionPreference, getReducedMotion, () => true)
  const [position, setPosition] = useState({ index: 0, canPrevious: false, canNext: count > 1 })

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!viewport || !track) return
    let frame = 0
    let disposed = false

    const update = () => {
      frame = 0
      const maximum = Math.max(0, viewport.scrollWidth - viewport.clientWidth)
      const left = Math.max(0, Math.min(maximum, viewport.scrollLeft))
      progress.set(maximum > 0 ? left / maximum : 0)
      const next = {
        index: nearestSlide(getSlides(track), viewport),
        canPrevious: left > 2,
        canNext: left < maximum - 2,
      }
      setPosition(previous => (
        previous.index === next.index && previous.canPrevious === next.canPrevious && previous.canNext === next.canNext
          ? previous
          : next
      ))
    }

    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    const observer = new ResizeObserver(scheduleUpdate)
    observer.observe(viewport)
    observer.observe(track)
    getSlides(track).forEach(slide => observer.observe(slide))
    viewport.addEventListener('scroll', scheduleUpdate, { passive: true })
    document.fonts.ready.then(() => { if (!disposed) scheduleUpdate() })
    update()

    return () => {
      disposed = true
      observer.disconnect()
      cancelAnimationFrame(frame)
      viewport.removeEventListener('scroll', scheduleUpdate)
    }
  }, [count, progress])

  const scrollToSlide = useCallback((index: number) => {
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!viewport || !track) return
    const slides = getSlides(track)
    const slide = slides[Math.max(0, Math.min(slides.length - 1, index))]
    if (!slide) return
    const maximum = Math.max(0, viewport.scrollWidth - viewport.clientWidth)
    const centered = slide.offsetLeft + slide.offsetWidth / 2 - viewport.clientWidth / 2
    viewport.scrollTo({
      left: Math.max(0, Math.min(maximum, centered)),
      behavior: reducedMotion ? 'instant' : 'smooth',
    })
  }, [reducedMotion])

  const browse = useCallback((direction: -1 | 1) => {
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!viewport || !track) return
    scrollToSlide(nearestSlide(getSlides(track), viewport) + direction)
  }, [scrollToSlide])

  const previous = useCallback(() => browse(-1), [browse])
  const next = useCallback(() => browse(1), [browse])

  const onKeyDown = useCallback((event: KeyboardEvent<HTMLDivElement>) => {
    // Links retain their normal keyboard behavior. Only the focused viewport
    // handles gallery navigation; vertical arrows and Page Down remain native.
    if (event.target !== event.currentTarget || event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      browse(event.key === 'ArrowLeft' ? -1 : 1)
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault()
      scrollToSlide(event.key === 'Home' ? 0 : count - 1)
    }
  }, [browse, count, scrollToSlide])

  return {
    viewportRef, trackRef, progress, onKeyDown, previous, next,
    currentIndex: position.index,
    canPrevious: position.canPrevious,
    canNext: position.canNext,
  }
}
