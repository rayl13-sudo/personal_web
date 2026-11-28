import { lazy, Suspense, useRef } from 'react'
import { motion } from 'motion/react'
import { avatarStates, getAvatarContext, type AvatarContext } from './avatarStates'
import { useAvatarGesture } from './useAvatarGesture'
import { useAvatarPosition } from './useAvatarPosition'
import './PortfolioAvatar.css'

const AvatarPerformance = lazy(() => import('./AvatarPerformance'))

export function PortfolioAvatar({ pathname }: { pathname: string }) {
  const context = getAvatarContext(pathname)
  const seen = useRef(new Set<AvatarContext>())
  const { gesture, onActivate, onDragStart, onDragEnd, onGestureComplete } = useAvatarGesture()
  const { dockRef, x, y, size, dragging, dragDirectionX, dragDirectionY, pointerHandlers, onKeyDown } =
    useAvatarPosition({ onActivate, onDragStart, onDragEnd })

  return (
    <>
      <div className="portfolio-avatar__dock" ref={dockRef} aria-hidden="true" />
      {size > 0 && <Suspense fallback={null}>
        <motion.div
          className="portfolio-avatar"
          role="button"
          tabIndex={0}
          aria-label={`Portfolio avatar. ${avatarStates[context].description}.`}
          aria-description="Activate to wave. Drag or use the arrow keys to move. Press Home to return to the dock."
          aria-keyshortcuts="Enter Space ArrowLeft ArrowRight ArrowUp ArrowDown Home"
          data-avatar-context={context}
          data-dragging={dragging ? '' : undefined}
          style={{ x, y }}
          {...pointerHandlers}
          onClick={event => { if (event.detail === 0) onActivate() }}
          onKeyDown={onKeyDown}
        >
          <AvatarPerformance
            key={context}
            context={context}
            seen={seen.current}
            position={{ x, y, size }}
            gesture={gesture}
            onGestureComplete={onGestureComplete}
            dragDirectionX={dragDirectionX}
            dragDirectionY={dragDirectionY}
          />
        </motion.div>
      </Suspense>}
    </>
  )
}
