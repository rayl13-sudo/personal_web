import { useEffect, useState } from 'react'
import { useMotionValue, type MotionValue } from 'motion/react'

export type AvatarPosition = { x: MotionValue<number>; y: MotionValue<number>; size: number }

const limit = (value: number) => Math.min(1, Math.max(-1, value))

export function useAvatarAttention({ x, y, size }: AvatarPosition, enabled: boolean) {
  const gazeX = useMotionValue(0)
  const gazeY = useMotionValue(0)
  const [nearby, setNearby] = useState(false)

  useEffect(() => {
    if (!enabled) return

    let wasNear = false
    const radius = Math.max(116, size * 2.15)

    const notice = (near: boolean) => {
      if (wasNear === near) return
      wasNear = near
      setNearby(near)
    }

    const reset = () => {
      notice(false)
      gazeX.set(0)
      gazeY.set(0)
    }

    const track = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return
      const dx = event.clientX - x.get() - size / 2
      const dy = event.clientY - y.get() - size * 0.29
      if (Math.hypot(dx, dy) > radius + (wasNear ? 24 : 0)) {
        reset()
        return
      }
      notice(true)
      gazeX.set(limit(dx / (size * 0.86)))
      gazeY.set(limit(dy / (size * 0.86)))
    }

    window.addEventListener('pointermove', track, { passive: true })
    window.addEventListener('blur', reset)
    document.documentElement.addEventListener('pointerleave', reset)
    return () => {
      window.removeEventListener('pointermove', track)
      window.removeEventListener('blur', reset)
      document.documentElement.removeEventListener('pointerleave', reset)
      reset()
    }
  }, [enabled, gazeX, gazeY, size, x, y])

  return { nearby: enabled && nearby, gazeX, gazeY }
}
