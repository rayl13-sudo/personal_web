import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import { useMotionValue } from 'motion/react'

const storageKey = 'portfolio-avatar-position:v1'
const edgeGap = 12
const dragThreshold = 4
const fullLeanSpeed = 850

type AvatarPositionOptions = {
  onActivate?: () => void
  onDragStart?: () => void
  onDragEnd?: () => void
}

type Position = { horizontal: number; vertical: number }
type Bounds = { left: number; right: number; top: number; bottom: number }
type DragGesture = {
  pointerId: number
  element: HTMLDivElement
  startPointerX: number
  startPointerY: number
  startX: number
  startY: number
  previousPointerX: number
  previousPointerY: number
  previousTime: number
  moved: boolean
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

function readPosition(): Position | null {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    if (typeof stored !== 'object' || stored === null || !('version' in stored) || stored.version !== 1
      || !('horizontal' in stored) || !('vertical' in stored)) return null
    const { horizontal, vertical } = stored
    if (typeof horizontal !== 'number' || typeof vertical !== 'number'
      || !Number.isFinite(horizontal) || !Number.isFinite(vertical)
      || horizontal < 0 || horizontal > 1 || vertical < 0 || vertical > 1) return null
    return { horizontal, vertical }
  } catch {
    return null
  }
}

function savePosition(position: Position | null) {
  try {
    if (position) localStorage.setItem(storageKey, JSON.stringify({ version: 1, ...position }))
    else localStorage.removeItem(storageKey)
  } catch {
    // The avatar remains movable when browser storage is unavailable.
  }
}

function normalizedPosition(x: number, y: number, bounds: Bounds): Position {
  return {
    horizontal: bounds.right === bounds.left ? 0 : clamp((x - bounds.left) / (bounds.right - bounds.left), 0, 1),
    vertical: bounds.bottom === bounds.top ? 0 : clamp((y - bounds.top) / (bounds.bottom - bounds.top), 0, 1),
  }
}

function viewportBounds(width: number, height: number): Bounds {
  const viewport = window.visualViewport
  const left = (viewport?.offsetLeft ?? 0) + edgeGap
  const top = (viewport?.offsetTop ?? 0) + edgeGap
  return {
    left,
    top,
    right: Math.max(left, (viewport?.offsetLeft ?? 0) + (viewport?.width ?? document.documentElement.clientWidth) - width - edgeGap),
    bottom: Math.max(top, (viewport?.offsetTop ?? 0) + (viewport?.height ?? window.innerHeight) - height - edgeGap),
  }
}

export function useAvatarPosition(options: AvatarPositionOptions = {}) {
  const callbacks = useRef(options)
  callbacks.current = options
  const dockRef = useRef<HTMLDivElement>(null)
  const boundsRef = useRef<Bounds | null>(null)
  const savedPosition = useRef<Position | null>(null)
  const gesture = useRef<DragGesture | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const dragDirectionX = useMotionValue(0)
  const dragDirectionY = useMotionValue(0)
  const leanTimeout = useRef<number | undefined>(undefined)
  const [size, setSize] = useState(0)
  const [dragging, setDragging] = useState(false)

  const finishDrag = useCallback((pointerId?: number) => {
    const current = gesture.current
    if (!current || (pointerId !== undefined && pointerId !== current.pointerId)) return
    gesture.current = null
    window.clearTimeout(leanTimeout.current)
    dragDirectionX.set(0)
    dragDirectionY.set(0)
    setDragging(false)
    if (current.element.hasPointerCapture(current.pointerId)) {
      current.element.releasePointerCapture(current.pointerId)
    }
    if (current.moved) {
      savePosition(savedPosition.current)
      callbacks.current.onDragEnd?.()
    }
  }, [dragDirectionX, dragDirectionY])

  useLayoutEffect(() => {
    const dock = dockRef.current
    if (!dock) return
    savedPosition.current = readPosition()

    const measure = () => {
      finishDrag()
      const rect = dock.getBoundingClientRect()
      const bounds = viewportBounds(rect.width, rect.height)
      boundsRef.current = bounds
      const stored = savedPosition.current
      const nextX = stored ? bounds.left + stored.horizontal * (bounds.right - bounds.left) : rect.left
      const nextY = stored ? bounds.top + stored.vertical * (bounds.bottom - bounds.top) : rect.top
      x.set(clamp(nextX, bounds.left, bounds.right))
      y.set(clamp(nextY, bounds.top, bounds.bottom))
      setSize(rect.width)
    }

    const observer = new ResizeObserver(measure)
    observer.observe(dock)
    window.addEventListener('resize', measure)
    window.addEventListener('orientationchange', measure)
    window.visualViewport?.addEventListener('resize', measure)
    window.visualViewport?.addEventListener('scroll', measure)
    measure()

    return () => {
      finishDrag()
      observer.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('orientationchange', measure)
      window.visualViewport?.removeEventListener('resize', measure)
      window.visualViewport?.removeEventListener('scroll', measure)
    }
  }, [finishDrag, x, y])

  function moveTo(nextX: number, nextY: number) {
    const bounds = boundsRef.current
    if (!bounds) return
    const clampedX = clamp(nextX, bounds.left, bounds.right)
    const clampedY = clamp(nextY, bounds.top, bounds.bottom)
    x.set(clampedX)
    y.set(clampedY)
    savedPosition.current = normalizedPosition(clampedX, clampedY, bounds)
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!boundsRef.current || gesture.current || event.button !== 0 || !event.isPrimary
      || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      return
    }
    event.preventDefault()
    gesture.current = {
      pointerId: event.pointerId,
      element: event.currentTarget,
      startPointerX: event.clientX,
      startPointerY: event.clientY,
      startX: x.get(),
      startY: y.get(),
      previousPointerX: event.clientX,
      previousPointerY: event.clientY,
      previousTime: event.timeStamp,
      moved: false,
    }
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const current = gesture.current
    if (!current || current.pointerId !== event.pointerId) return
    const deltaX = event.clientX - current.startPointerX
    const deltaY = event.clientY - current.startPointerY
    const elapsed = Math.max(8, event.timeStamp - current.previousTime)
    const velocityX = (event.clientX - current.previousPointerX) * 1000 / elapsed
    const velocityY = (event.clientY - current.previousPointerY) * 1000 / elapsed
    current.previousPointerX = event.clientX
    current.previousPointerY = event.clientY
    current.previousTime = event.timeStamp

    if (!current.moved) {
      if (Math.hypot(deltaX, deltaY) < dragThreshold) return
      current.moved = true
      setDragging(true)
      callbacks.current.onDragStart?.()
    }
    dragDirectionX.set(clamp(velocityX / fullLeanSpeed, -1, 1))
    dragDirectionY.set(clamp(velocityY / fullLeanSpeed, -1, 1))
    window.clearTimeout(leanTimeout.current)
    leanTimeout.current = window.setTimeout(() => {
      dragDirectionX.set(0)
      dragDirectionY.set(0)
    }, 95)
    moveTo(current.startX + deltaX, current.startY + deltaY)
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    const current = gesture.current
    if (!current || current.pointerId !== event.pointerId) return
    const isTap = !current.moved && Math.hypot(
      event.clientX - current.startPointerX,
      event.clientY - current.startPointerY,
    ) < dragThreshold
    finishDrag(event.pointerId)
    if (isTap && !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey) {
      callbacks.current.onActivate?.()
    }
  }

  function onPointerCancel(event: PointerEvent<HTMLDivElement>) {
    finishDrag(event.pointerId)
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || !boundsRef.current || event.ctrlKey || event.metaKey || event.altKey) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (!event.repeat && !gesture.current) callbacks.current.onActivate?.()
      return
    }
    const step = event.shiftKey ? 40 : 12
    const direction: Record<string, readonly [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    }
    const delta = direction[event.key]
    if (!delta && event.key !== 'Home') return
    event.preventDefault()
    finishDrag()

    if (event.key === 'Home') {
      const dock = dockRef.current
      const bounds = boundsRef.current
      if (!dock) return
      const rect = dock.getBoundingClientRect()
      savedPosition.current = null
      x.set(clamp(rect.left, bounds.left, bounds.right))
      y.set(clamp(rect.top, bounds.top, bounds.bottom))
      savePosition(null)
      return
    }

    moveTo(x.get() + delta[0], y.get() + delta[1])
    savePosition(savedPosition.current)
  }

  return {
    dockRef,
    x,
    y,
    dragDirectionX,
    dragDirectionY,
    size,
    dragging,
    pointerHandlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel,
      onLostPointerCapture: onPointerCancel,
    },
    onKeyDown,
  }
}
