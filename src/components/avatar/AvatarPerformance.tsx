import { useCallback, useEffect, useState, useSyncExternalStore } from 'react'
import { motion, type MotionValue, type TargetAndTransition } from 'motion/react'
import { AvatarAccessories } from './AvatarAccessories'
import { AvatarCharacter } from './AvatarCharacter'
import { avatarStates, type AvatarContext, type AvatarReaction } from './avatarStates'
import type { AvatarAction, AvatarGesture } from './avatarRigPoses'
import type { AvatarPosition } from './useAvatarAttention'
import { useAvatarRig } from './useAvatarRig'

type AvatarPerformanceProps = {
  context: AvatarContext
  seen: Set<AvatarContext>
  position: AvatarPosition
  gesture: AvatarGesture
  onGestureComplete: (action: AvatarAction) => void
  dragDirectionX: MotionValue<number>
  dragDirectionY: MotionValue<number>
}

// Play the newly authored route reactions once for visitors who saw the previous effect.
const reactionKey = (context: AvatarContext) => `portfolio-avatar-reaction:v${context === 'home' ? 1 : 2}:${context}`
const still = { x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 }
const settled = { ...still, transition: { duration: 0.16 } } satisfies TargetAndTransition
const reducedMotionQuery = '(prefers-reduced-motion: reduce)'

function subscribeToReducedMotion(notify: () => void) {
  const preference = window.matchMedia(reducedMotionQuery)
  preference.addEventListener('change', notify)
  return () => preference.removeEventListener('change', notify)
}

const prefersReducedMotion = () => window.matchMedia(reducedMotionQuery).matches

function hasSeen(context: AvatarContext, seen: Set<AvatarContext>) {
  if (seen.has(context)) return true
  try {
    return window.localStorage.getItem(reactionKey(context)) === '1'
  } catch {
    return false
  }
}

function getPerformance(reaction: AvatarReaction | undefined, { x, y, size }: AvatarPosition) {
  if (reaction === 'entrance') {
    const initialX = window.innerWidth / 2 - x.get() - size / 2
    const initialY = window.innerHeight / 2 - y.get() - size / 2
    const scale = Math.min(window.innerWidth * 0.76, window.innerHeight * 0.54, 430) / size
    return {
      initial: { x: initialX, y: initialY, scale: scale * 0.86, rotate: -360, opacity: 0.15 },
      animate: {
        x: [initialX, initialX, 0],
        y: [initialY, initialY, 0],
        scale: [scale * 0.86, scale, 1],
        rotate: [-360, -210, 0],
        opacity: [0.15, 1, 1],
        transition: { duration: 1.25, times: [0, 0.28, 1], ease: [0.22, 0.78, 0.28, 1] },
      } satisfies TargetAndTransition,
    }
  }

  return {
    initial: { opacity: 0.78 },
    animate: { opacity: 1, transition: { duration: 0.17 } } satisfies TargetAndTransition,
  }
}

export default function AvatarPerformance({
  context, seen, position, gesture, onGestureComplete, dragDirectionX, dragDirectionY,
}: AvatarPerformanceProps) {
  const state = avatarStates[context]
  const reduceMotion = useSyncExternalStore(subscribeToReducedMotion, prefersReducedMotion, () => false)
  const [reaction] = useState(() => state.firstEntry && !hasSeen(context, seen) ? state.firstEntry : undefined)
  const [performance] = useState(() => getPerformance(reaction, position))
  const [artReady, setArtReady] = useState(false)
  const [entryComplete, setEntryComplete] = useState(false)
  const interrupted = Boolean(reaction) && (reduceMotion || gesture !== 'resting')
  const activeEntry = entryComplete || interrupted ? undefined : reaction
  const waitingForEntrance = activeEntry === 'entrance' && !artReady
  const onActionComplete = useCallback((action: AvatarAction) => {
    if (action === 'surprised') setEntryComplete(true)
    else onGestureComplete(action)
  }, [onGestureComplete])
  const rig = useAvatarRig({
    position,
    gesture,
    entry: activeEntry,
    pageIdle: state.idle,
    reducedMotion: reduceMotion,
    dragDirectionX,
    dragDirectionY,
    onActionComplete,
  })

  useEffect(() => {
    if (!reaction || waitingForEntrance) return
    seen.add(context)
    try {
      window.localStorage.setItem(reactionKey(context), '1')
    } catch {
      // Keep the reaction one-time for this visit when browser storage is unavailable.
    }
  }, [context, reaction, seen, waitingForEntrance])

  useEffect(() => {
    if (interrupted) setEntryComplete(true)
  }, [interrupted])

  const animation = reduceMotion ? still : entryComplete || interrupted ? settled : performance.animate

  return (
    <motion.div
      className="portfolio-avatar__performance"
      aria-hidden="true"
      data-reaction={reduceMotion ? undefined : reaction}
      initial={reduceMotion ? false : performance.initial}
      animate={waitingForEntrance ? undefined : animation}
      transition={reduceMotion ? { duration: 0 } : undefined}
      onAnimationComplete={activeEntry === 'entrance' ? () => setEntryComplete(true) : undefined}
    >
      <motion.div className="portfolio-avatar__rig" data-avatar-state={rig.mode} style={rig.style}>
        <AvatarCharacter
          outfit={state.outfit}
          onArtReady={reaction === 'entrance' ? () => setArtReady(true) : undefined}
        >
          <AvatarAccessories prop={state.prop} />
        </AvatarCharacter>
      </motion.div>
      {(activeEntry === 'startled' || activeEntry === 'bug') && (
        <motion.span
          className="portfolio-avatar__surprise"
          initial={{ opacity: 0, scale: 0.55, y: 3 }}
          animate={{ opacity: [0, 1, 1, 0], scale: [0.55, 1, 1, 0.8], y: [3, 0, -3, -6] }}
          transition={{ delay: 0.21, duration: 0.75, times: [0, 0.2, 0.55, 1] }}
        >
          !
        </motion.span>
      )}
    </motion.div>
  )
}
