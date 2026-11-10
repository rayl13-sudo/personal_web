import { NavLink } from 'react-router'

const navigationItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/experience', label: 'Experience' },
  { to: '/research', label: 'Research' },
  { to: '/projects', label: 'Projects' },
  { to: '/resume', label: 'Resume' },
]

export function Navigation() {
  return (
    <nav className="site-nav" aria-label="Main navigation">
      <ul>
        {navigationItems.map(({ to, label }) => (
          <li key={to}>
            <NavLink to={to} end={to === '/'}>
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
