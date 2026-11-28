import { useCallback, useState } from 'react'
import type { AvatarAction, AvatarGesture } from './avatarRigPoses'

export function useAvatarGesture() {
  const [gesture, setGesture] = useState<AvatarGesture>('resting')
  const onActivate = useCallback(() => {
    setGesture(current => current === 'resting' ? 'waving' : current)
  }, [])
  const onDragStart = useCallback(() => setGesture('dragging'), [])
  const onDragEnd = useCallback(() => setGesture('landing'), [])
  const onGestureComplete = useCallback((action: AvatarAction) => {
    setGesture(current => current === action ? 'resting' : current)
  }, [])

  return { gesture, onActivate, onDragStart, onDragEnd, onGestureComplete }
}
