import { useId, type ReactNode } from 'react'
import { AvatarFace } from './AvatarFace'
import casualArt from './art/chibi-casual.png'
import formalArt from './art/chibi-formal.png'
import type { AvatarOutfit } from './avatarStates'
import './AvatarCharacter.css'

type AvatarCharacterProps = {
  outfit: AvatarOutfit
  onArtReady?: () => void
  children?: ReactNode
}

type Side = 'left' | 'right'

function Art({ src, onReady }: { src: string; onReady?: () => void }) {
  return (
    <img
      className="avatar-character__art"
      src={src}
      alt=""
      draggable={false}
      onLoad={onReady}
      onError={onReady}
    />
  )
}

/** The palm is the only new drawing; the neutral painted pocket hands stay untouched. */
function OpenPalm({ side }: { side: Side }) {
  const id = useId().replaceAll(':', '')
  const hand = 'M 41.1 58.6 C 41.5 58.4 42.2 58.5 42.7 58.8 L 43.2 60.6 L 44.2 60.1 C 44.8 59.6 45.5 59.9 45.4 60.5 L 44.7 61.7 L 45.5 64.1 C 45.7 64.7 45.1 65.1 44.7 64.6 L 43.7 62.8 L 44 65.2 C 44 65.9 43.3 66 43 65.3 L 42.5 63 L 42.4 65.4 C 42.3 66.1 41.5 66 41.4 65.3 L 41.4 62.9 L 40.9 64.6 C 40.7 65.2 40 65 40 64.3 L 40.5 61.7 C 40.5 60.8 41 60.2 41.3 59.7 Z'

  return (
    <svg className="avatar-character__open-hand" viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-palm`} x1="40" y1="60" x2="45" y2="65" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffdbb9" /><stop offset="0.65" stopColor="#f5c3a2" /><stop offset="1" stopColor="#e9ae92" />
        </linearGradient>
      </defs>
      <g transform={side === 'left' ? 'translate(.6 0)' : 'translate(99.8 .2) scale(-1 1)'}>
        <path d={hand} fill={`url(#${id}-palm)`} stroke="#fff0d9" strokeWidth="0.85" strokeLinejoin="round" />
        <path d={hand} fill={`url(#${id}-palm)`} stroke="#76524a" strokeWidth="0.26" strokeLinejoin="round" />
        <path d="M 43.2 60.6 Q 42.8 61.5 43.5 62.2 M 41.1 61.3 Q 41.9 61.1 42.3 61.5" stroke="#cd967d" strokeWidth="0.19" strokeLinecap="round" />
      </g>
    </svg>
  )
}

function Arm({ side, src }: { side: Side; src: string }) {
  return (
    <div className={`avatar-character__joint avatar-character__arm avatar-character__arm--${side}`}>
      <span className="avatar-character__shoulder-fill" />
      <div className="avatar-character__joint avatar-character__forearm">
        <span className="avatar-character__elbow-fill" />
        <div className="avatar-character__joint avatar-character__wrist">
          <span className="avatar-character__wrist-fill" />
          <div className="avatar-character__layer avatar-character__hand-art"><Art src={src} /></div>
          <OpenPalm side={side} />
        </div>
        <div className="avatar-character__layer avatar-character__forearm-art"><Art src={src} /></div>
      </div>
      <div className="avatar-character__layer avatar-character__upper-arm"><Art src={src} /></div>
    </div>
  )
}

/** Each lower limb is a true hip → knee → ankle chain in the shared art coordinate system. */
function Leg({ side, src }: { side: Side; src: string }) {
  return (
    <div className={`avatar-character__joint avatar-character__leg avatar-character__leg--${side}`}>
      <div className="avatar-character__joint avatar-character__knee">
        <span className="avatar-character__knee-fill" />
        <div className="avatar-character__joint avatar-character__ankle">
          <span className="avatar-character__ankle-fill" />
          <div className="avatar-character__layer avatar-character__shoe-art"><Art src={src} /></div>
        </div>
        <div className="avatar-character__layer avatar-character__shin-art"><Art src={src} /></div>
      </div>
      <div className="avatar-character__layer avatar-character__thigh-art"><Art src={src} /></div>
    </div>
  )
}

export function AvatarCharacter({ outfit, onArtReady, children }: AvatarCharacterProps) {
  const outfitArt = outfit === 'formal' ? formalArt : casualArt

  return (
    <div className={`avatar-character avatar-character--${outfit}`} aria-hidden="true">
      <span className="avatar-character__shadow" />
      <div className="avatar-character__pose">
        <div className="avatar-character__joint avatar-character__pelvis">
          <span className="avatar-character__pelvis-fill" />
          <Leg side="left" src={outfitArt} />
          <Leg side="right" src={outfitArt} />
          <div className="avatar-character__layer avatar-character__pelvis-art"><Art src={outfitArt} /></div>
          <div className="avatar-character__layer avatar-character__pocket-art avatar-character__pocket-art--left"><Art src={outfitArt} /></div>
          <div className="avatar-character__layer avatar-character__pocket-art avatar-character__pocket-art--right"><Art src={outfitArt} /></div>
          <div className="avatar-character__body">
            <span className="avatar-character__shirt-fill" />
            <div className="avatar-character__joint avatar-character__neck">
              <span className="avatar-character__neck-fill" />
              <div className="avatar-character__joint avatar-character__head">
                <div className="avatar-character__layer avatar-character__head-art"><Art src={casualArt} onReady={onArtReady} /></div>
                <div className="avatar-character__layer avatar-character__hair"><Art src={casualArt} /></div>
                <AvatarFace masked={outfit === 'spider-mask'} />
              </div>
            </div>
            <Arm side="left" src={outfitArt} />
            <Arm side="right" src={outfitArt} />
            <div className="avatar-character__layer avatar-character__torso"><Art src={outfitArt} /></div>
            <div className="avatar-character__props">{children}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
