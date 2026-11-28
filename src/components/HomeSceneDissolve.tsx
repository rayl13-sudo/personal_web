import { useLayoutEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { createSceneDissolveMask, sceneDissolveSteps } from './sceneDissolveMask'
import './HomeSceneDissolve.css'

type SceneTone = 'hero' | 'work' | 'project' | 'footer'
type SceneMask = ReturnType<typeof createSceneDissolveMask>

const sceneLabels: Record<SceneTone, string> = {
  hero: 'Introduction',
  work: 'Explore my work',
  project: 'PeterParker',
  footer: 'Contact',
}

// A short hold at either end gives each scene a fully visible resting position.
const dissolveStart = 0.16
const dissolveEnd = 0.9
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

export function HomeScene({ tone, children, className = '' }: {
  tone: SceneTone
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`home-scene home-scene--${tone}${className ? ` ${className}` : ''}`} data-scene-tone={tone}>
      <div className="home-scene__content"><div className="home-scene__inner">{children}</div></div>
    </div>
  )
}

export function HomeSceneDissolve({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const travelRef = useRef<HTMLDivElement>(null)
  const controlsRef = useRef<HTMLElement>(null)
  const visitScene = useRef<(index: number) => void>(() => {})

  useLayoutEffect(() => {
    const root = rootRef.current
    const viewport = viewportRef.current
    const travel = travelRef.current
    const controls = controlsRef.current
    if (!root || !viewport || !travel || !controls || !('inert' in HTMLElement.prototype)
      || !CSS.supports('mask-image', 'linear-gradient(black, black)')) return

    const scenes = Array.from(root.querySelectorAll<HTMLElement>('.home-scene')).map(element => ({
      element,
      content: element.querySelector<HTMLElement>('.home-scene__content')!,
      inner: element.querySelector<HTMLElement>('.home-scene__inner')!,
    }))
    const buttons = Array.from(controls.querySelectorAll<HTMLButtonElement>('button'))
    if (scenes.length < 2 || buttons.length !== scenes.length) return

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const visualViewport = window.visualViewport
    const masks = new Map<number, SceneMask>()
    let frame = 0
    let needsMeasure = false
    let stepDistance = 0
    let previousBase = -1
    let previousMask = -1
    let previousSettled = -1
    let previousActive = -1
    let masksAvailable = true

    const clearPin = () => {
      if (!root.hasAttribute('data-pinned')) return
      delete root.dataset.pinned
      delete root.dataset.sceneIndex
      delete root.dataset.sceneProgress
      root.style.removeProperty('--home-scene-travel')
      root.style.removeProperty('--home-scene-viewport')
      scenes.forEach(({ element }) => {
        element.inert = false
        delete element.dataset.sceneState
        element.style.removeProperty('--home-scene-mask')
      })
      buttons.forEach(button => button.removeAttribute('aria-current'))
      previousBase = previousMask = previousSettled = previousActive = -1
    }

    const measure = () => {
      if (!masksAvailable || preference.matches || (visualViewport && visualViewport.scale > 1.01)) {
        clearPin()
        return
      }

      const height = viewport.offsetHeight
      if (height <= 0) {
        clearPin()
        return
      }

      // Probe the actual centered layout, including text wrapping and image height.
      // The measuring flag is applied and removed before the browser can paint.
      root.style.setProperty('--home-scene-viewport', `${height}px`)
      root.dataset.measuring = ''
      const fits = scenes.every(({ content }) => content.offsetHeight <= height + 1)
      delete root.dataset.measuring

      if (!fits) {
        clearPin()
        root.style.removeProperty('--home-scene-viewport')
        return
      }

      // Stable viewport units avoid relabeling the timeline as mobile browser bars move.
      stepDistance = Math.round(clamp(travel.offsetHeight * 0.93, 620, 1040))
      root.style.setProperty('--home-scene-travel', `${stepDistance * (scenes.length - 1)}px`)
      root.dataset.pinned = ''
    }

    const paint = () => {
      if (!root.hasAttribute('data-pinned')) return

      const last = scenes.length - 1
      const position = clamp(-root.getBoundingClientRect().top / stepDistance, 0, last)
      const base = Math.floor(position)
      const local = position - base
      const fraction = clamp((local - dissolveStart) / (dissolveEnd - dissolveStart), 0, 1)
      const maskFrame = Math.round(fraction * sceneDissolveSteps)
      if (base === previousBase && maskFrame === previousMask) return

      const hasOverlap = base < last && maskFrame > 0 && maskFrame < sceneDissolveSteps
      const settled = base < last && maskFrame === sceneDissolveSteps ? base + 1 : base
      const active = hasOverlap && fraction >= 0.5 ? base + 1 : settled

      if (hasOverlap) {
        if (!masks.has(base)) masks.set(base, createSceneDissolveMask(base + 1))
        const mask = masks.get(base)
        if (!mask) {
          masksAvailable = false
          clearPin()
          return
        }
        scenes[base].element.style.setProperty('--home-scene-mask', `url("${mask.draw(maskFrame / sceneDissolveSteps)}")`)
      }

      if (base !== previousBase || settled !== previousSettled || hasOverlap !== (previousMask > 0 && previousMask < sceneDissolveSteps)) {
        const focused = document.activeElement
        if (focused && scenes.some(({ element }, index) => element.contains(focused) && (hasOverlap || index !== settled))) {
          buttons[active].focus({ preventScroll: true })
        }

        scenes.forEach(({ element }, index) => {
          if (hasOverlap && index === base) {
            element.dataset.sceneState = 'outgoing'
          } else if (hasOverlap && index === base + 1) {
            element.dataset.sceneState = 'incoming'
          } else if (!hasOverlap && index === settled) {
            element.dataset.sceneState = 'settled'
          } else {
            delete element.dataset.sceneState
          }
          if (element.dataset.sceneState !== 'outgoing') element.style.removeProperty('--home-scene-mask')
          // CSS masks do not clip hit targets. Controls remain usable during the overlap.
          element.inert = hasOverlap || index !== settled
        })
      }

      if (active !== previousActive) {
        buttons.forEach((button, index) => {
          if (index === active) button.setAttribute('aria-current', 'step')
          else button.removeAttribute('aria-current')
        })
        root.dataset.sceneIndex = String(active)
      }
      root.dataset.sceneProgress = (maskFrame / sceneDissolveSteps).toFixed(3)
      previousBase = base
      previousMask = maskFrame
      previousSettled = settled
      previousActive = active
    }

    const update = () => {
      frame = 0
      if (needsMeasure) {
        needsMeasure = false
        measure()
      }
      paint()
    }
    const onScroll = () => {
      if (root.hasAttribute('data-pinned') && !frame) frame = requestAnimationFrame(update)
    }
    const onLayoutChange = () => {
      needsMeasure = true
      if (!frame) frame = requestAnimationFrame(update)
    }

    visitScene.current = index => {
      if (!root.hasAttribute('data-pinned')) return
      const start = window.scrollY + root.getBoundingClientRect().top
      window.scrollTo({ top: start + index * stepDistance, behavior: 'smooth' })
    }

    const observer = new ResizeObserver(onLayoutChange)
    observer.observe(viewport)
    observer.observe(travel)
    scenes.forEach(({ inner }) => observer.observe(inner))
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onLayoutChange)
    visualViewport?.addEventListener('resize', onLayoutChange)
    preference.addEventListener('change', onLayoutChange)
    measure()
    paint()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onLayoutChange)
      visualViewport?.removeEventListener('resize', onLayoutChange)
      preference.removeEventListener('change', onLayoutChange)
      visitScene.current = () => {}
      clearPin()
    }
  }, [])

  return (
    <div ref={rootRef} className="home-dissolve">
      <div className="home-dissolve__viewport" ref={viewportRef} aria-hidden="true" />
      <div className="home-dissolve__travel" ref={travelRef} aria-hidden="true" />
      <div className="home-dissolve__stage">
        {children}
        <nav ref={controlsRef} className="home-dissolve__controls" aria-label="Home scenes">
          {Object.values(sceneLabels).map((label, index) => (
            <button type="button" key={label} aria-label={`Go to ${label}`} onClick={() => visitScene.current(index)}>
              <span aria-hidden="true" />
            </button>
          ))}
        </nav>
      </div>
    </div>
  )
}
