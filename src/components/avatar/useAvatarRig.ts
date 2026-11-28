import { useEffect, useState } from 'react'
import { useMotionTemplate, useSpring, useTransform, type MotionStyle, type MotionValue } from 'motion/react'
import { createRigValues, playIdle, playPose } from './avatarRigMotion'
import type { AvatarAction, AvatarGesture, RigState } from './avatarRigPoses'
import type { AvatarReaction } from './avatarStates'
import { useAvatarAttention, type AvatarPosition } from './useAvatarAttention'

type RigStyle = MotionStyle & Record<`--rig-${string}`, MotionValue<number> | MotionValue<string>>

type RigOptions = {
  position: AvatarPosition
  gesture: AvatarGesture
  entry?: AvatarReaction
  pageIdle: string
  reducedMotion: boolean
  dragDirectionX: MotionValue<number>
  dragDirectionY: MotionValue<number>
  onActionComplete: (action: AvatarAction) => void
}

const spring = { stiffness: 210, damping: 24, mass: 0.65 }
const clampGaze = (value: number) => Math.min(1, Math.max(-1, value))

export function useAvatarRig({
  position, gesture, entry, pageIdle, reducedMotion, dragDirectionX, dragDirectionY, onActionComplete,
}: RigOptions) {
  const [joints] = useState(createRigValues)
  const atRest = gesture === 'resting' && !entry
  const attention = useAvatarAttention(position, atRest && !reducedMotion)
  const followX = useSpring(attention.gazeX, spring)
  const followY = useSpring(attention.gazeY, spring)
  const dragX = useSpring(dragDirectionX, spring)
  const dragY = useSpring(dragDirectionY, spring)

  let mode: RigState = 'idle'
  if (gesture !== 'resting') mode = gesture
  else if (entry) mode = entry === 'entrance' ? 'dizzy' : 'surprised'
  else if (attention.nearby) mode = 'curious'
  else if (pageIdle === 'reading' || pageIdle === 'coding') mode = pageIdle

  useEffect(() => {
    const stopPose = playPose(joints, mode, reducedMotion, onActionComplete)
    const stopIdle = !reducedMotion && (mode === 'idle' || mode === 'curious' || mode === 'reading' || mode === 'coding')
      ? playIdle(joints, mode) : undefined

    return () => {
      stopPose?.()
      stopIdle?.()
    }
  }, [joints, mode, onActionComplete, reducedMotion])

  const respondsToDrag = !reducedMotion && (mode === 'dragging' || mode === 'landing')
  const lean = useTransform(() => respondsToDrag ? dragX.get() : 0)
  const momentumY = useTransform(() => respondsToDrag ? dragY.get() : 0)
  const lookX = useTransform(() => reducedMotion ? 0 : followX.get())
  const lookY = useTransform(() => reducedMotion ? 0 : followY.get())

  const style: RigStyle = {
    '--rig-head-angle': useTransform(() => `${joints.head.get() + lookX.get() * 6 - lean.get() * 4}deg`),
    '--rig-head-x': useTransform(() => `${joints.headX.get() + lookX.get() * 1.05}%`),
    '--rig-neck': useTransform(() => `${joints.neck.get() + lookX.get() * 2 - lean.get() * 2.5}deg`),
    '--rig-gaze-x': useTransform(() => clampGaze(joints.gazeX.get() + lookX.get())),
    '--rig-gaze-y': useTransform(() => clampGaze(joints.gazeY.get() + lookY.get())),
    '--rig-blink': joints.blink,
    '--rig-eye-wide': joints.eyeWide,
    '--rig-brow-left': joints.browLeft,
    '--rig-brow-right': joints.browRight,
    '--rig-brow-angle': useMotionTemplate`${joints.browAngle}deg`,
    '--rig-smile': joints.smile,
    '--rig-surprise': joints.surprise,
    '--rig-frown': joints.frown,
    '--rig-hair-angle': useTransform(() => `${joints.hair.get() + lookX.get() * 1.8 - lean.get() * 7}deg`),
    '--rig-breath': joints.breath,
    '--rig-body-angle': useTransform(() => `${joints.torso.get() + lean.get() * 14}deg`),
    '--rig-lift': useMotionTemplate`${joints.lift}%`,
    '--rig-hips-x': useMotionTemplate`${joints.hipsX}%`,
    '--rig-hips-y': useMotionTemplate`${joints.hipsY}%`,
    '--rig-hips-angle': useTransform(() => `${joints.hipsAngle.get() + lean.get() * 3}deg`),
    '--rig-arm-left': useTransform(() => `${joints.armLeft.get() - lean.get() * 8}deg`),
    '--rig-arm-right': useTransform(() => `${joints.armRight.get() - lean.get() * 8}deg`),
    '--rig-forearm-left': useTransform(() => `${joints.forearmLeft.get() + momentumY.get() * 13}deg`),
    '--rig-forearm-right': useTransform(() => `${joints.forearmRight.get() - momentumY.get() * 12}deg`),
    '--rig-wrist-left': useTransform(() => `${joints.wristLeft.get() - lean.get() * 9}deg`),
    '--rig-wrist-right': useTransform(() => `${joints.wristRight.get() - lean.get() * 8}deg`),
    '--rig-hand-open-left': joints.handLeft,
    '--rig-hand-open-right': joints.handRight,
    '--rig-leg-left': useTransform(() => `${joints.legLeft.get() - lean.get() * 8 + momentumY.get() * 3.5}deg`),
    '--rig-leg-right': useTransform(() => `${joints.legRight.get() - lean.get() * 8 - momentumY.get() * 3.5}deg`),
    '--rig-knee-left': useTransform(() => `${joints.kneeLeft.get() + lean.get() * 4 - momentumY.get() * 10}deg`),
    '--rig-knee-right': useTransform(() => `${joints.kneeRight.get() + lean.get() * 4 + momentumY.get() * 9}deg`),
    '--rig-ankle-left': useTransform(() => `${joints.ankleLeft.get() + lean.get() * 5 + momentumY.get() * 5}deg`),
    '--rig-ankle-right': useTransform(() => `${joints.ankleRight.get() + lean.get() * 5 - momentumY.get() * 4}deg`),
    '--rig-shadow': joints.shadow,
  }

  return { mode, style }
}
