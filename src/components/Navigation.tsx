import { useLocation, useNavigate } from 'react-router'
import { RubberSegment } from './RubberSegment'

const navigationItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/experience', label: 'Experience' },
  { to: '/research', label: 'Research' },
  { to: '/projects', label: 'Projects' },
  { to: '/resume', label: 'Resume' },
]

export function Navigation() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const path = pathname.toLowerCase().replace(/\/+$/, '') || '/'
  // Preserve the existing case-study URL while grouping internship work under Experience.
  const sectionPath = path === '/projects/supercrawler' ? '/experience' : path
  const activeIndex = navigationItems.findIndex(({ to }) => (
    sectionPath === to || (to !== '/' && sectionPath.startsWith(`${to}/`))
  ))
  const activeItem = navigationItems[activeIndex]

  return (
    <nav className="site-nav" aria-label="Main navigation" data-nav-section={activeItem?.to}>
      {activeItem && (
        <RubberSegment
          items={navigationItems}
          activeIndex={activeIndex}
          isSection={activeItem.to !== path}
          onSelect={navigate}
        />
      )}
    </nav>
  )
}
