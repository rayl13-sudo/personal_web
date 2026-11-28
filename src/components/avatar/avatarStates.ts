export type AvatarOutfit = 'pink-tee' | 'formal' | 'spider-mask'

export type AvatarProp = 'none' | 'paper' | 'laptop' | 'languages' | 'tie' | 'folder' | 'toy-car' | 'pincer'
export type AvatarReaction = 'entrance' | 'bug' | 'startled'

type AvatarIdle = 'relaxed' | 'reading' | 'coding' | 'juggling' | 'confident' | 'calm' | 'cruising' | 'curious'

type AvatarState = {
  outfit: AvatarOutfit
  prop: AvatarProp
  idle: AvatarIdle
  description: string
  firstEntry?: AvatarReaction
}

const avatarRoutes = {
  '/': 'home',
  '/research': 'research',
  '/projects': 'projects',
  '/about': 'about',
  '/experience': 'experience',
  '/resume': 'resume',
  '/projects/peterparker': 'peterparker',
  '/projects/supercrawler': 'supercrawler',
} as const

export type AvatarContext = (typeof avatarRoutes)[keyof typeof avatarRoutes]

export function getAvatarContext(pathname: string): AvatarContext {
  const path = pathname.toLowerCase().replace(/\/+$/, '') || '/'
  return avatarRoutes[path as keyof typeof avatarRoutes] ?? 'home'
}

export const avatarStates: Record<AvatarContext, AvatarState> = {
  home: {
    outfit: 'pink-tee',
    prop: 'none',
    idle: 'relaxed',
    description: 'Relaxing in a dusty pink tee',
    firstEntry: 'entrance',
  },
  research: {
    outfit: 'pink-tee',
    prop: 'paper',
    idle: 'reading',
    description: 'Reading a research paper',
  },
  projects: {
    outfit: 'pink-tee',
    prop: 'laptop',
    idle: 'coding',
    description: 'Coding at a laptop',
    firstEntry: 'bug',
  },
  about: {
    outfit: 'pink-tee',
    prop: 'languages',
    idle: 'juggling',
    description: 'Juggling Python, C++, and SQL',
  },
  experience: {
    outfit: 'formal',
    prop: 'tie',
    idle: 'confident',
    description: 'Adjusting a tie',
  },
  resume: {
    outfit: 'formal',
    prop: 'folder',
    idle: 'calm',
    description: 'Holding a résumé folder',
  },
  peterparker: {
    outfit: 'spider-mask',
    prop: 'toy-car',
    idle: 'cruising',
    description: 'Wearing a spider-style mask with a toy car',
  },
  supercrawler: {
    outfit: 'pink-tee',
    prop: 'pincer',
    idle: 'curious',
    description: 'Inspecting a tiny claw',
    firstEntry: 'startled',
  },
}
