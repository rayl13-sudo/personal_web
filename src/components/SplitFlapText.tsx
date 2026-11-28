import { useLayoutEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import './SplitFlapText.css'

const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
const flipMs = 105
const staggerMs = 55
const intermediateFlips = 5

type Tile = {
  current: string
  next: string
  step: number
}

const settledTile = (character: string): Tile => ({ current: character, next: character, step: -1 })

// A single-phrase adaptation of the React Bits split-flap board.
export function SplitFlapText({ text }: { text: string }) {
  const [tiles, setTiles] = useState(() => Array.from(text.toUpperCase(), settledTile))

  useLayoutEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finalTiles = Array.from(text.toUpperCase(), settledTile)
    let frame = 0

    const settle = () => {
      cancelAnimationFrame(frame)
      setTiles(finalTiles)
    }

    if (preference.matches) {
      settle()
      return
    }

    const sequences = finalTiles.map(({ current }) => (
      current === ' ' ? [] : [
        ...Array.from({ length: intermediateFlips }, () => glyphs.charAt(Math.floor(Math.random() * glyphs.length))),
        current,
      ]
    ))
    const blankTiles = finalTiles.map(() => settledTile(' '))
    setTiles(blankTiles)
    const startedAt = performance.now()
    let previous = blankTiles

    const tick = (now: number) => {
      let playing = false
      const next = sequences.map((sequence, index) => {
        const elapsed = now - startedAt - index * staggerMs
        const step = Math.floor(elapsed / flipMs)
        if (sequence.length === 0 || step >= sequence.length) return finalTiles[index]
        playing = true
        if (step < 0) return blankTiles[index]
        if (previous[index].step === step) return previous[index]
        return { current: step === 0 ? ' ' : sequence[step - 1], next: sequence[step], step }
      })

      if (next.some((tile, index) => tile !== previous[index])) {
        previous = next
        setTiles(next)
      }
      if (playing) frame = requestAnimationFrame(tick)
    }

    const handlePreference = () => {
      if (preference.matches) settle()
    }
    preference.addEventListener('change', handlePreference)
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      preference.removeEventListener('change', handlePreference)
    }
  }, [text])

  return (
    <span className="split-flap-text" style={{ '--split-flap-duration': `${flipMs}ms` } as CSSProperties}>
      <span className="split-flap-text__accessible">{text}</span>
      <span className="split-flap-text__board" aria-hidden="true">
        {tiles.map(({ current, next, step }, index) => (
          <span className="split-flap-text__tile" key={index}>
            <span className="split-flap-text__half split-flap-text__top">
              <span>{next}</span>
            </span>
            <span className="split-flap-text__half split-flap-text__bottom">
              <span>{current}</span>
            </span>
            {step >= 0 && (
              <span className="split-flap-text__turn" key={step}>
                <span className="split-flap-text__half split-flap-text__top split-flap-text__front"><span>{current}</span></span>
                <span className="split-flap-text__half split-flap-text__bottom split-flap-text__back"><span>{next}</span></span>
              </span>
            )}
          </span>
        ))}
      </span>
    </span>
  )
}
