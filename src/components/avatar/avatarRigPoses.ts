export type AvatarGesture = 'resting' | 'waving' | 'dragging' | 'landing'
export type IdleMode = 'idle' | 'curious' | 'reading' | 'coding'
export type RigState = Exclude<AvatarGesture, 'resting'> | IdleMode | 'surprised' | 'dizzy'
export type AvatarAction = Extract<RigState, 'waving' | 'surprised' | 'landing'>

export const restPose = {
  head: 0, headX: 0, neck: 0, hair: 0, gazeX: 0, gazeY: 0,
  blink: 1, eyeWide: 0, browLeft: 0, browRight: 0, browAngle: 0,
  smile: 0, surprise: 0, frown: 0,
  torso: 0, breath: 1, lift: 0, shadow: 0.25, hipsX: 0, hipsY: 0, hipsAngle: 0,
  armLeft: 0, armRight: 0, forearmLeft: 0, forearmRight: 0,
  wristLeft: 0, wristRight: 0, handLeft: 0, handRight: 0,
  legLeft: 0, legRight: 0, kneeLeft: 0, kneeRight: 0, ankleLeft: 0, ankleRight: 0,
}

export type RigPose = typeof restPose
export type Joint = keyof RigPose
type Pose = Partial<RigPose>
type Ease = 'soft' | 'arrive' | 'launch'
type Beat = readonly [time: number, pose: Pose, ease?: Ease]
export type Clip = { duration: number; beats: readonly Beat[] }

export const modePose: Record<RigState, Pose> = {
  idle: {},
  curious: { head: -3, neck: 1.5, browLeft: 3, smile: 0.42 },
  reading: { head: 4, neck: 2, gazeY: 0.68, armLeft: -4, armRight: 4, browRight: -1.5, browAngle: 5, frown: 0.18 },
  coding: { head: 3, gazeY: 0.54, forearmLeft: -5, forearmRight: 5 },
  dizzy: { head: 7, neck: -3, gazeX: -0.48, armLeft: 13, armRight: -13, legLeft: 5, legRight: -5, eyeWide: 0.44, surprise: 0.55 },
  dragging: {
    head: -4, neck: 4, eyeWide: 0.64, browLeft: 6, browRight: 5, surprise: 0.74,
    hipsY: -2, lift: -3, shadow: 0.11,
    armLeft: 25, armRight: -23, forearmLeft: 7, forearmRight: -9,
    wristLeft: -9, wristRight: 8, handLeft: 0.36, handRight: 0.32,
    legLeft: 7, legRight: -6, kneeLeft: -13, kneeRight: 11, ankleLeft: 11, ankleRight: -8,
  },
  landing: {},
  surprised: {},
  waving: {},
}

const crouch: Pose = {
  hipsY: 2.9, legLeft: 23, legRight: -23, kneeLeft: -43, kneeRight: 43,
  ankleLeft: 20, ankleRight: -20,
}

const raisedArm: Pose = {
  armLeft: 110, forearmLeft: 57, wristLeft: 22, handLeft: 1,
  armRight: -12, forearmRight: -7,
}
const greeting: Pose = {
  hipsX: -0.9, hipsY: 0.4, torso: 7, neck: -4, head: 7, headX: -0.8,
  browLeft: 3.5, browRight: 1.8, smile: 0.93, gazeX: -0.2,
}

export const actionClips: Record<AvatarAction, Clip> = {
  waving: {
    duration: 1.42,
    beats: [
      [0.12, { hipsX: 0.9, hipsY: 0.75, torso: -6, head: -6, gazeX: -0.55, blink: 0.54, armLeft: 14, forearmLeft: 17, browLeft: 3 }],
      [0.29, { ...greeting, ...raisedArm, wristLeft: -16, hair: -6, eyeWide: 0.34 }, 'arrive'],
      [0.41, { ...greeting, ...raisedArm, armLeft: 114, wristLeft: 30, hair: 3 }],
      [0.53, { ...greeting, ...raisedArm, armLeft: 111, forearmLeft: 65, wristLeft: -23 }],
      [0.65, { ...greeting, ...raisedArm, armLeft: 114, wristLeft: 25 }],
      [0.78, { ...greeting, armLeft: 87, forearmLeft: 40, wristLeft: -11, handLeft: 0.68, neck: 2, head: 10, hair: 4 }],
      [0.94, { hipsX: 0.3, head: -2, hair: -2, armLeft: 11, forearmLeft: 6, smile: 0.39 }, 'arrive'],
      [1, {}],
    ],
  },
  surprised: {
    duration: 1.24,
    beats: [
      [0.11, { head: -5, gazeX: 0.79, gazeY: 0.5, browRight: 7, browLeft: 3, browAngle: -5, eyeWide: 0.38, frown: 0.3 }, 'arrive'],
      [0.25, { ...crouch, torso: 7, head: 7, neck: 4, hair: 4, gazeX: 0.7, eyeWide: 0.96, browLeft: 12, browRight: 11, surprise: 1, armLeft: 22, armRight: -27, forearmLeft: 18, forearmRight: -16 }],
      [0.41, { lift: -12, hipsX: -1.4, torso: -17, head: -12, neck: -5, hair: -10, eyeWide: 1, browLeft: 12, browRight: 12, surprise: 1,
        armLeft: 67, armRight: -53, forearmLeft: 35, forearmRight: -24, wristLeft: -20, wristRight: 18, handLeft: 1, handRight: 0.9,
        legLeft: 14, legRight: -15, kneeLeft: -18, kneeRight: 27, ankleLeft: 10, ankleRight: -14, shadow: 0.08 }, 'launch'],
      [0.55, { lift: -8, torso: -11, head: 9, hair: 8, gazeY: 0.72, eyeWide: 0.83, browLeft: 10, browRight: 7, surprise: 0.81, armLeft: 44, armRight: -42, forearmLeft: 23, forearmRight: -27, handLeft: 0.76, handRight: 0.7, legLeft: 9, legRight: -7, kneeLeft: -14, kneeRight: 13, shadow: 0.12 }],
      [0.69, { ...crouch, torso: 12, neck: 7, head: 5, hair: 9, blink: 0.22, armLeft: 38, armRight: -32, wristLeft: 19, wristRight: -16, handLeft: 0.55, handRight: 0.5, shadow: 0.49 }, 'launch'],
      [0.85, { hipsX: 1.4, hipsY: 0.6, torso: -6, neck: -3, head: -5, hair: -3, eyeWide: 0.28, browLeft: 3, armLeft: 14, armRight: -17, smile: 0.55, shadow: 0.27 }, 'arrive'],
      [1, {}],
    ],
  },
  landing: {
    duration: 0.7,
    beats: [
      [0.16, { ...crouch, hipsY: 3.4, torso: 10, neck: 6, head: 7, hair: -7, blink: 0.45, shadow: 0.43, armLeft: 37, armRight: -35, wristLeft: 12, wristRight: -12, handLeft: 0.48, handRight: 0.44 }, 'arrive'],
      [0.41, { hipsX: 1.6, hipsY: 1.4, hipsAngle: -3, torso: -8, head: -6, neck: -4, hair: 5, armLeft: 23, armRight: -25, forearmLeft: 15, forearmRight: -17, legLeft: 11, legRight: -10, kneeLeft: -22, kneeRight: 20, ankleLeft: 11, ankleRight: -10, browLeft: 4, smile: 0.5 }],
      [0.71, { hipsX: -0.46, torso: 2.5, head: 3, hair: -2, armLeft: 6, armRight: -7, smile: 0.36 }, 'arrive'],
      [1, {}],
    ],
  },
}

export const pickupClip: Clip = {
  duration: 0.37,
  beats: [
    [0.29, { ...modePose.dragging, head: 8, neck: 6, lift: -4.5, hipsY: -3, torso: -7, hair: -7,
      eyeWide: 1, browLeft: 11, browRight: 10, surprise: 1, armLeft: 37, armRight: -32,
      legLeft: -3, legRight: 3, kneeLeft: -19, kneeRight: 17, handLeft: 0.63, handRight: 0.6 }, 'arrive'],
    [0.69, { ...modePose.dragging, hair: 5, head: -7, legLeft: 12, legRight: -10, kneeLeft: -7, kneeRight: 7 }],
    [1, modePose.dragging],
  ],
}

export function weightShift(side: number): Clip {
  const settle = { hipsX: 2.3 * side, hipsAngle: 4 * side, torso: -7 * side, neck: 3 * side, head: 3 * side,
    legLeft: 6 * side, legRight: 5 * side, kneeLeft: -12 * side, kneeRight: -10 * side, ankleLeft: 2 * side, ankleRight: side }
  return {
    duration: 2.65,
    beats: [
      [0.18, { hipsX: -0.65 * side, hipsY: 0.72, torso: 3 * side, legLeft: 8, legRight: -8, kneeLeft: -13, kneeRight: 13 }],
      [0.37, { ...settle, hair: 3 * side, smile: 0.35 }],
      [0.7, { ...settle, head: 1.5 * side, smile: 0.26 }],
      [1, {}],
    ],
  }
}

export const hairTouch: Clip = {
  duration: 2.12,
  beats: [
    [0.2, { gazeX: -0.6, gazeY: -0.7, browLeft: 6, head: 7, torso: -4, armLeft: 22, forearmLeft: 21 }],
    [0.43, { head: -7, neck: 3, torso: 4, hair: -5, armLeft: 139, forearmLeft: 66, wristLeft: 16, handLeft: 0.81, gazeX: -0.39, gazeY: -0.36, smile: 0.4 }, 'arrive'],
    [0.58, { head: -7, neck: 3, torso: 4, hair: 7, armLeft: 139, forearmLeft: 70, wristLeft: -13, handLeft: 0.68, gazeX: -0.32, smile: 0.45 }],
    [0.8, { head: 3, hair: -4, armLeft: 62, forearmLeft: 33, wristLeft: 11, handLeft: 0.38, smile: 0.65 }],
    [1, {}],
  ],
}

export function glance(side: number): Clip {
  return {
    duration: 1.9,
    beats: [
      [0.16, { gazeX: side * 0.83, gazeY: -0.24, browLeft: 3, browRight: 1.6 }, 'arrive'],
      [0.42, { gazeX: side * 0.8, neck: side * 2, head: side * 7, headX: side * 0.7, hair: -side * 4, browLeft: 4, smile: 0.3 }],
      [0.68, { gazeX: side * 0.6, neck: side * 1.6, head: side * 5, headX: side * 0.5, hair: side * 2, smile: 0.45 }],
      [1, {}],
    ],
  }
}

export function wristGesture(side: number): Clip {
  const gesture = side > 0
    ? { armLeft: 23, forearmLeft: 23, wristLeft: 24, handLeft: 0.44 }
    : { armRight: -22, forearmRight: -23, wristRight: -24, handRight: 0.44 }
  return {
    duration: 1.37,
    beats: [
      [0.18, { head: -3 * side, gazeX: -0.35 * side, gazeY: 0.35 }],
      [0.39, { ...gesture, head: 5 * side, gazeX: -0.35 * side, smile: 0.65 }],
      [0.65, { ...gesture, wristLeft: -5, wristRight: 5, head: 2 * side, smile: 0.42 }],
      [1, {}],
    ],
  }
}
