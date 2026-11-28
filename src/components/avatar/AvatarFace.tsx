import { useId } from 'react'
import casualArt from './art/chibi-casual.png'
import './AvatarFace.css'

const leftEye = 'M190 250 C197 241 216 236 228 243 C236 247 236 266 226 271 C213 279 195 269 190 258 Z'
const rightEye = 'M283 243 C294 235 314 240 324 250 L324 258 C318 270 302 276 291 269 C281 265 279 248 283 243 Z'
const leftBrow = 'M191 224 Q202 216 216 220 L217 224 Q205 221 193 229 Z'
const rightBrow = 'M278 225 Q284 215 297 214 Q305 213 311 217 L309 222 Q296 217 280 229 Z'

/** Painted irises and brows retain the original portrait's source coordinates. */
export function AvatarFace({ masked }: { masked: boolean }) {
  const id = useId().replaceAll(':', '')
  const leftClip = `${id}-left-eye`
  const rightClip = `${id}-right-eye`
  const leftIris = `${id}-left-iris`
  const rightIris = `${id}-right-iris`
  const leftBrowClip = `${id}-left-brow`
  const rightBrowClip = `${id}-right-brow`
  const skin = `${id}-skin`
  const sclera = `${id}-sclera`
  const mask = `${id}-mask`

  return (
    <svg className="avatar-face" viewBox="0 0 514 820" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={leftClip}>
          <path className="avatar-face__aperture avatar-face__aperture--left" d={leftEye} />
        </clipPath>
        <clipPath id={rightClip}>
          <path className="avatar-face__aperture avatar-face__aperture--right" d={rightEye} />
        </clipPath>
        <clipPath id={leftIris}><ellipse cx="218.5" cy="256.5" rx="12.8" ry="16.6" /></clipPath>
        <clipPath id={rightIris}><ellipse cx="294.3" cy="255" rx="13.1" ry="16.7" /></clipPath>
        <clipPath id={leftBrowClip}><path d={leftBrow} /></clipPath>
        <clipPath id={rightBrowClip}><path d={rightBrow} /></clipPath>
        <linearGradient id={skin} x1="256" y1="224" x2="256" y2="295" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f9cfae" />
          <stop offset="0.55" stopColor="#facead" />
          <stop offset="1" stopColor="#f8ccaa" />
        </linearGradient>
        <linearGradient id={sclera} x1="0" y1="239" x2="0" y2="274" gradientUnits="userSpaceOnUse">
          <stop stopColor="#c6b9bc" />
          <stop offset="0.45" stopColor="#f3e7df" />
          <stop offset="1" stopColor="#fff4e5" />
        </linearGradient>
        <linearGradient id={mask} x1="190" y1="225" x2="322" y2="290" gradientUnits="userSpaceOnUse">
          <stop stopColor="#a84c65" />
          <stop offset="1" stopColor="#613047" />
        </linearGradient>
      </defs>

      {/* A stationary skin underpaint replaces the baked-in brows as they move. */}
      <g fill={`url(#${skin})`} stroke={`url(#${skin})`} strokeWidth="1.5">
        <path d={leftBrow} />
        <path d={rightBrow} />
      </g>
      <g className="avatar-face__brow avatar-face__brow--left">
        <image href={casualArt} width="514" height="820" clipPath={`url(#${leftBrowClip})`} />
      </g>
      <g className="avatar-face__brow avatar-face__brow--right">
        <image href={casualArt} width="514" height="820" clipPath={`url(#${rightBrowClip})`} />
      </g>

      {masked ? (
        <g className="avatar-face__mask">
          <path
            d="M177 234 L233 227 L257 240 L281 227 L338 234 L326 278 L295 290 L257 271 L220 290 L190 278 Z"
            fill={`url(#${mask})`}
            stroke="#54283d"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M257 240 V271 M186 250 L239 259 M275 259 L330 250" stroke="#54283d" strokeWidth="1.4" opacity="0.7" />
          <g className="avatar-face__mask-lens avatar-face__mask-lens--left">
            <path d="M197 244 Q216 240 235 249 L231 263 Q215 272 201 260 Z" fill="#fff3e9" stroke="#54283d" strokeWidth="1.5" />
          </g>
          <g className="avatar-face__mask-lens avatar-face__mask-lens--right">
            <path d="M279 249 Q298 240 317 244 L313 260 Q299 272 283 263 Z" fill="#fff3e9" stroke="#54283d" strokeWidth="1.5" />
          </g>
          <g className="avatar-face__closed" stroke="#fff3e9" strokeWidth="2.4" strokeLinecap="round">
            <path d="M202 256 Q216 263 231 256" />
            <path d="M283 256 Q298 263 313 256" />
          </g>
        </g>
      ) : (
        <>
          <g fill={`url(#${skin})`} stroke={`url(#${skin})`} strokeWidth="5">
            <path d={leftEye} />
            <path d={rightEye} />
          </g>
          <g clipPath={`url(#${leftClip})`}>
            <path d="M183 226 H243 V286 H183 Z" fill={`url(#${sclera})`} />
            <g className="avatar-face__pupil">
              <image href={casualArt} width="514" height="820" clipPath={`url(#${leftIris})`} />
            </g>
          </g>
          <g clipPath={`url(#${rightClip})`}>
            <path d="M272 226 H331 V286 H272 Z" fill={`url(#${sclera})`} />
            <g className="avatar-face__pupil">
              <image href={casualArt} width="514" height="820" clipPath={`url(#${rightIris})`} />
            </g>
          </g>
          <g stroke="#4c3338" strokeWidth="2.2" strokeLinecap="round">
            <path className="avatar-face__lash avatar-face__aperture avatar-face__aperture--left" d="M190 250 C197 241 216 236 228 243" />
            <path className="avatar-face__lash avatar-face__aperture avatar-face__aperture--right" d="M283 243 C294 235 314 240 324 250" />
          </g>
          <g className="avatar-face__closed" stroke="#4e3437" strokeWidth="2.2" strokeLinecap="round">
            <path d="M193 256 Q211 264 232 255" />
            <path d="M283 255 Q301 264 322 255" />
          </g>
        </>
      )}

      {/* At rest this entire mouth overlay is transparent, preserving the painted mouth. */}
      <g className="avatar-face__mouth-underpaint">
        <ellipse cx="256" cy="285" rx="16.5" ry="9" fill={`url(#${skin})`} />
      </g>
      <g className="avatar-face__mouth avatar-face__mouth--smile" stroke="#78513f" strokeWidth="2" strokeLinecap="round">
        <path d="M244 282 Q256 295 269 281" />
      </g>
      <g className="avatar-face__mouth avatar-face__mouth--surprise">
        <ellipse cx="256" cy="286" rx="4.2" ry="5.7" fill="#77503e" />
      </g>
      <g className="avatar-face__mouth avatar-face__mouth--frown" stroke="#78513f" strokeWidth="2" strokeLinecap="round">
        <path d="M247 288 Q256 280 266 288" />
      </g>
    </svg>
  )
}
