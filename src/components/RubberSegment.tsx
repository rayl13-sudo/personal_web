import { useCallback, useLayoutEffect, useRef } from 'react'
import type { MouseEvent, PointerEvent } from 'react'
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { Link } from 'react-router'
import './RubberSegment.css'

type Segment = { to: string; label: string }
type Slot = { left: number; right: number }
type Sample = { x: number; time: number }
type Gesture = {
  id: number
  start: Sample
  bounds: Slot
  samples: Sample[]
  dragging: boolean
}

type RubberSegmentProps = {
  items: readonly Segment[]
  activeIndex: number
  isSection: boolean
  onSelect: (to: string) => void
}

const easeOut = [0.23, 1, 0.32, 1] as const
const spring = { type: 'spring', duration: 0.3, bounce: 0 } as const
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const center = ({ left, right }: Slot) => (left + right) / 2
const resistance = (distance: number, width: number) => (distance * width * 0.55) / (width + distance * 0.55)

// Adapted from the supplied React Bits RubberSegment. Real links retain browser
// navigation behavior while a clipped copy draws each label inside the thumb.
export function RubberSegment({ items, activeIndex, isSection, onSelect }: RubberSegmentProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const labelsRef = useRef<HTMLUListElement>(null)
  const slots = useRef<Slot[]>([])
  const target = useRef(-1)
  const gesture = useRef<Gesture | null>(null)
  const suppressClick = useRef(false)
  const handoff = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const generation = useRef(0)
  const reduceMotion = useReducedMotion()

  const left = useMotionValue(0)
  const right = useMotionValue(0)
  const width = useMotionValue(0)
  const clipPath = useTransform(() => {
    const start = Math.max(0, left.get())
    const end = Math.max(0, width.get() - Math.max(start, right.get()))
    return `inset(0 ${end}px 0 ${start}px round var(--rs-thumb-radius))`
  })

  const stop = useCallback(() => {
    clearTimeout(handoff.current)
    generation.current += 1
    left.stop()
    right.stop()
  }, [left, right])

  const jump = useCallback((index: number) => {
    const slot = slots.current[index]
    if (!slot) return
    stop()
    left.jump(slot.left)
    right.jump(slot.right)
  }, [left, right, stop])

  const land = useCallback((slot: Slot, velocity?: number) => {
    const version = generation.current
    const forward = center(slot) >= center({ left: left.get(), right: right.get() })
    const lead = forward ? right : left
    const trail = forward ? left : right
    const leadEnd = forward ? slot.right : slot.left
    const trailEnd = forward ? slot.left : slot.right
    const settle = { ...spring, velocity }
    animate(lead, leadEnd, settle)
    void animate(trail, trailEnd + (forward ? 3 : -3), settle).then(() => {
      if (generation.current === version) animate(trail, trailEnd, { ...spring, duration: 0.16 })
    })
  }, [left, right])

  useLayoutEffect(() => {
    const track = trackRef.current
    const labels = labelsRef.current
    if (!track || !labels) return

    let observing = true
    const measure = () => {
      if (!observing) return
      const bounds = labels.getBoundingClientRect()
      const next = Array.from(labels.children, (child) => {
        const rect = child.getBoundingClientRect()
        return { left: rect.left - bounds.left, right: rect.right - bounds.left }
      })
      const previous = slots.current
      const changed = previous.length !== next.length || next.some(
        (slot, index) => slot.left !== previous[index].left || slot.right !== previous[index].right,
      )
      if (!changed && bounds.width === width.get()) return
      slots.current = next
      width.set(bounds.width)
      if (gesture.current?.dragging) suppressClick.current = true
      gesture.current = null
      delete track.dataset.held
      jump(target.current)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(labels)
    for (const label of labels.children) observer.observe(label)
    void document.fonts.ready.then(measure)
    return () => {
      observing = false
      observer.disconnect()
      stop()
      target.current = -1
    }
  }, [items, jump, stop, width])

  useLayoutEffect(() => {
    const previous = target.current
    target.current = activeIndex
    const next = slots.current[activeIndex]
    if (!next) return
    if (reduceMotion || previous < 0) {
      jump(activeIndex)
      return
    }
    if (previous === activeIndex) return

    const track = trackRef.current
    if (gesture.current?.dragging) suppressClick.current = true
    gesture.current = null
    if (track) delete track.dataset.held
    stop()
    const options = { duration: 0.19, ease: easeOut }
    animate(left, Math.min(left.get(), next.left), options)
    animate(right, Math.max(right.get(), next.right), options)
    handoff.current = setTimeout(() => land(next), 150)
  }, [activeIndex, jump, land, left, reduceMotion, right, stop])

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    suppressClick.current = false
    if (!event.isPrimary || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    const bounds = labelsRef.current?.getBoundingClientRect()
    const slot = slots.current[activeIndex]
    if (!bounds || !slot) return
    const x = event.clientX - bounds.left
    if (x < left.get() || x > right.get() || x < slot.left || x > slot.right) return

    const start = { x: event.clientX, time: event.timeStamp }
    gesture.current = { id: event.pointerId, start, samples: [start], bounds: slot, dragging: false }
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const current = gesture.current
    if (!current || current.id !== event.pointerId) return
    const delta = event.clientX - current.start.x
    if (!current.dragging) {
      if (Math.abs(delta) < 5) return
      current.dragging = true
      event.currentTarget.setPointerCapture(event.pointerId)
      event.currentTarget.dataset.held = ''
      stop()
    }

    current.samples = current.samples.filter((sample) => event.timeStamp - sample.time <= 100)
    current.samples.push({ x: event.clientX, time: event.timeStamp })

    const slotWidth = current.bounds.right - current.bounds.left
    const maxLeft = width.get() - slotWidth
    const start = current.bounds.left + delta
    const bounded = clamp(start, 0, maxLeft)
    const squash = reduceMotion ? 0 : resistance(Math.abs(start - bounded), slotWidth)
    left.set(bounded + (start > maxLeft ? squash : 0))
    right.set(bounded + slotWidth - (start < 0 ? squash : 0))
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>, cancelled: boolean) {
    const current = gesture.current
    if (!current || current.id !== event.pointerId) return
    gesture.current = null
    if (!current.dragging) return

    suppressClick.current = true
    delete event.currentTarget.dataset.held
    stop()
    const recent = current.samples.find((sample) => event.timeStamp - sample.time <= 100)
    const elapsed = recent ? event.timeStamp - recent.time : 0
    const velocity = recent && elapsed >= 8 ? clamp((event.clientX - recent.x) * 1000 / elapsed, -2000, 2000) : 0
    const projected = center({ left: left.get(), right: right.get() }) + velocity * 0.075
    const index = cancelled ? activeIndex : slots.current.reduce((nearest, slot, candidate, all) => (
      Math.abs(center(slot) - projected) < Math.abs(center(all[nearest]) - projected) ? candidate : nearest
    ), activeIndex)

    target.current = index
    if (reduceMotion) jump(index)
    else land(slots.current[index], cancelled ? undefined : velocity)
    if (index !== activeIndex) onSelect(items[index].to)
  }

  function preventDragClick(event: MouseEvent<HTMLDivElement>) {
    if (!suppressClick.current || event.detail === 0) return
    suppressClick.current = false
    event.preventDefault()
    event.stopPropagation()
  }

  return (
    <div
      ref={trackRef}
      className="rubber-segment"
      onDragStart={(event) => event.preventDefault()}
      onClickCapture={preventDragClick}
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={(event) => finishDrag(event, false)}
      onPointerCancel={(event) => finishDrag(event, true)}
      onLostPointerCapture={(event) => {
        if (event.target === event.currentTarget) finishDrag(event, true)
      }}
      onPointerLeave={(event) => {
        if (!gesture.current?.dragging) finishDrag(event, true)
      }}
    >
      <ul ref={labelsRef} className="rubber-segment__labels">
        {items.map(({ to, label }, index) => (
          <li key={to}>
            <Link to={to} className="rubber-segment__label" aria-current={index === activeIndex ? (isSection ? 'location' : 'page') : undefined}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <motion.div className="rubber-segment__thumb" aria-hidden="true" style={{ clipPath }}>
        {items.map(({ to, label }) => <span className="rubber-segment__label" key={to}>{label}</span>)}
      </motion.div>
    </div>
  )
}
