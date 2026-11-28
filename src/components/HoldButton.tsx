import { useCallback, useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, PointerEvent, ReactNode } from 'react'
import './HoldButton.css'

type Phase = 'idle' | 'holding' | 'ready' | 'done'
type Input =
  | { kind: 'pointer'; id: number; bounds: DOMRect }
  | { kind: 'keyboard'; key: string }

type HoldButtonProps = {
  children: ReactNode
  holdTime: number
  onHold: () => void
}

const isActivationKey = (key: string) => key === ' ' || key === 'Enter'

// Adapted from React Bits. A full hold arms the action, and release runs it
// inside the pointer or keyboard event so the browser can start a download.
export function HoldButton({ children, holdTime, onHold }: HoldButtonProps) {
  const [phase, setPhase] = useState<Phase>('idle')
  const activeHold = useRef<{ input: Input; start: number } | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const hintId = useId()
  const holdSeconds = holdTime / 1000

  const cancel = useCallback(() => {
    if (!activeHold.current) return
    activeHold.current = null
    clearTimeout(timer.current)
    setPhase('idle')
  }, [])

  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) cancel()
    }

    window.addEventListener('blur', cancel)
    document.addEventListener('visibilitychange', handleVisibility)
    return () => {
      clearTimeout(timer.current)
      window.removeEventListener('blur', cancel)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [cancel])

  function begin(input: Input) {
    if (activeHold.current || phase === 'done') return false
    activeHold.current = { input, start: performance.now() }
    setPhase('holding')
    timer.current = setTimeout(() => setPhase('ready'), holdTime)
    return true
  }

  function complete() {
    setPhase('done')
    onHold()
    timer.current = setTimeout(() => setPhase('idle'), 1500)
  }

  function release() {
    const hold = activeHold.current
    if (!hold) return
    const reachedThreshold = performance.now() - hold.start >= holdTime
    activeHold.current = null
    clearTimeout(timer.current)
    if (reachedThreshold) complete()
    else setPhase('idle')
  }

  function pointerWithinBounds(event: PointerEvent<HTMLButtonElement>, bounds: DOMRect) {
    const tolerance = 10
    return event.clientX >= bounds.left - tolerance && event.clientX <= bounds.right + tolerance
      && event.clientY >= bounds.top - tolerance && event.clientY <= bounds.bottom + tolerance
  }

  function pointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0) return
    const button = event.currentTarget
    if (begin({ kind: 'pointer', id: event.pointerId, bounds: button.getBoundingClientRect() })) {
      button.setPointerCapture(event.pointerId)
    }
  }

  function pointerMove(event: PointerEvent<HTMLButtonElement>) {
    const input = activeHold.current?.input
    if (input?.kind === 'pointer' && input.id === event.pointerId && !pointerWithinBounds(event, input.bounds)) {
      cancel()
    }
  }

  function pointerUp(event: PointerEvent<HTMLButtonElement>) {
    const input = activeHold.current?.input
    if (input?.kind !== 'pointer' || input.id !== event.pointerId) return
    if (pointerWithinBounds(event, input.bounds)) release()
    else cancel()
  }

  function pointerCancel(event: PointerEvent<HTMLButtonElement>) {
    const input = activeHold.current?.input
    if (input?.kind === 'pointer' && input.id === event.pointerId) cancel()
  }

  function keyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'Escape') cancel()
    if (!isActivationKey(event.key)) return
    event.preventDefault()
    if (!event.repeat) begin({ kind: 'keyboard', key: event.key })
  }

  function keyUp(event: KeyboardEvent<HTMLButtonElement>) {
    if (!isActivationKey(event.key)) return
    event.preventDefault()
    const input = activeHold.current?.input
    if (input?.kind === 'keyboard' && input.key === event.key) release()
  }

  const labels = (
    <>
      <span className="hold-button__idle">{children} <span>↓</span></span>
      <span className="hold-button__ready">Release to download <span>↓</span></span>
      <span className="hold-button__done">Download started <span>✓</span></span>
    </>
  )

  return (
    <div className="hold-action">
      <button
        type="button"
        className="hold-button"
        data-phase={phase}
        aria-label="Hold to download resume"
        aria-describedby={hintId}
        style={{ '--hold-time': `${holdTime}ms` } as CSSProperties}
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={pointerUp}
        onPointerCancel={pointerCancel}
        onLostPointerCapture={pointerCancel}
        onKeyDown={keyDown}
        onKeyUp={keyUp}
        onBlur={cancel}
        onContextMenu={(event) => event.preventDefault()}
        onClick={(event) => {
          // Assistive technology can activate a button without a physical press.
          if (event.detail === 0 && !activeHold.current && phase === 'idle') complete()
        }}
      >
        <span className="hold-button__labels" aria-hidden="true">{labels}</span>
        <span className="hold-button__fill" aria-hidden="true">
          <span className="hold-button__labels">{labels}</span>
        </span>
      </button>
      <span id={hintId} className="hold-button__sr">
        Press and hold for {holdSeconds} {holdSeconds === 1 ? 'second' : 'seconds'}, then release. With a keyboard, use Space or Enter.
      </span>
      <span className="hold-button__sr" role="status">
        {phase === 'ready' && 'Release to download.'}
        {phase === 'done' && 'Download started.'}
      </span>
    </div>
  )
}
