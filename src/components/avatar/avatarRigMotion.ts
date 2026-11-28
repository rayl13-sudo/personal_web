import { animate, motionValue } from 'motion/react'
import { actionClips, glance, hairTouch, modePose, pickupClip, restPose, weightShift, wristGesture } from './avatarRigPoses'
import type { AvatarAction, Clip, IdleMode, Joint, RigPose, RigState } from './avatarRigPoses'

const joints = Object.keys(restPose) as Joint[]

export function createRigValues() {
  return Object.fromEntries(joints.map(joint => [joint, motionValue(restPose[joint])])) as {
    [K in Joint]: ReturnType<typeof motionValue<number>>
  }
}

type RigValues = ReturnType<typeof createRigValues>

function playClip(values: RigValues, clip: Clip, base: RigPose, channels: Joint[], onComplete?: () => void) {
  const clock = motionValue(0)
  const initial = channels.map(joint => values[joint].get())
  const frames = clip.beats.map(([time, pose, ease]) => ({
    time,
    ease,
    values: channels.map(joint => pose[joint] ?? base[joint]),
  }))

  const unsubscribe = clock.on('change', time => {
    const match = frames.findIndex(frame => frame.time >= time)
    const index = match === -1 ? frames.length - 1 : match
    const current = frames[index]
    const previous = frames[index - 1]
    const start = previous?.time ?? 0
    const t = Math.min(1, (time - start) / (current.time - start))
    const blend = current.ease === 'arrive' ? 1 - (1 - t) ** 3
      : current.ease === 'launch' ? t ** 2 : t * t * (3 - 2 * t)
    const from = previous?.values ?? initial

    channels.forEach((joint, i) => {
      values[joint].set(from[i] + (current.values[i] - from[i]) * blend)
    })
  })
  const playback = animate(clock, 1, {
    duration: clip.duration,
    ease: 'linear',
    onComplete: () => {
      unsubscribe()
      onComplete?.()
    },
  })

  return () => {
    unsubscribe()
    playback.stop()
  }
}

function isAction(mode: RigState): mode is AvatarAction {
  return mode === 'waving' || mode === 'landing' || mode === 'surprised'
}

export function playPose(values: RigValues, mode: RigState, reduced: boolean, onComplete: (action: AvatarAction) => void) {
  const action = isAction(mode) ? mode : undefined

  if (reduced) {
    for (const joint of joints) values[joint].jump(restPose[joint])
    if (mode === 'waving') values.smile.jump(0.9)
    if (!action) return
    const timeout = window.setTimeout(() => onComplete(action), mode === 'waving' ? 440 : 0)
    return () => window.clearTimeout(timeout)
  }

  const base = { ...restPose, ...modePose[mode] }
  const clip = action ? actionClips[action] : mode === 'dragging' ? pickupClip
    : { duration: 0.2, beats: [[1, {}, 'arrive']] } satisfies Clip
  return playClip(values, clip, base, joints, action ? () => onComplete(action) : undefined)
}

const between = (min: number, max: number) => min + Math.random() * (max - min)
const side = () => Math.random() < 0.5 ? -1 : 1

export function playIdle(values: RigValues, mode: IdleMode) {
  const timers = new Set<number>()
  const controls = new Set<ReturnType<typeof animate>>()
  const base = { ...restPose, ...modePose[mode] }
  let stopActing: (() => void) | undefined
  let previousClip = -1

  function schedule(next: () => void, delay: number) {
    const timer = window.setTimeout(() => {
      timers.delete(timer)
      next()
    }, delay)
    timers.add(timer)
  }

  function play(joint: Joint, frames: number[], duration: number, times: number[], done?: () => void) {
    const control = animate(values[joint], frames, {
      duration, times, ease: 'easeInOut',
      onComplete: () => {
        controls.delete(control)
        done?.()
      },
    })
    controls.add(control)
  }

  function blink() {
    play('blink', [1, 0, 0, 1], between(0.17, 0.21), [0, 0.33, 0.46, 1], () => {
      if (Math.random() < 0.14) schedule(() => play('blink', [1, 0, 1], 0.15, [0, 0.36, 1]), 95)
      schedule(blink, between(1900, 5400))
    })
  }

  function breathe() {
    play('breath', [1, between(1.022, 1.035), 1], between(2.35, 3.7), [0, 0.42, 1], () => {
      schedule(breathe, between(180, 720))
    })
  }

  function act() {
    // One body action at a time. Blink and breath own separate tracks.
    const choices = mode === 'idle' ? [
      () => glance(side()),
      () => weightShift(side()),
      () => hairTouch,
      () => wristGesture(side()),
    ] : [() => glance(side())]
    const available = choices.map((_, i) => i).filter(i => i !== previousClip || choices.length === 1)
    const next = available[Math.floor(Math.random() * available.length)]
    previousClip = next
    const clip = choices[next]()
    const channels = [...new Set(clip.beats.flatMap(([, beat]) => Object.keys(beat) as Joint[]))]
    stopActing = playClip(values, clip, base, channels, () => {
      stopActing = undefined
      schedule(act, between(3600, 8200))
    })
  }

  schedule(blink, between(950, 2600))
  schedule(breathe, between(300, 850))
  if (mode !== 'curious') schedule(act, between(1800, 4200))

  return () => {
    timers.forEach(timer => window.clearTimeout(timer))
    controls.forEach(control => control.stop())
    stopActing?.()
  }
}
