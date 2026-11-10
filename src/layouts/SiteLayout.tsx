import { Link, Outlet } from 'react-router'
import { AvatarSlot } from '../components/AvatarSlot'
import { Navigation } from '../components/Navigation'

export function SiteLayout() {
  return (
    <div className="site-layout">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <Link className="site-brand" to="/" aria-label="Your Name — Home">
            <span className="site-name">Your Name</span>
            <span className="site-subtitle">UC Irvine · Computer Science</span>
          </Link>
          <Navigation />
          {/* Keep the future avatar outside Outlet so route changes preserve it. */}
          <AvatarSlot />
        </div>
      </header>
      <main id="main-content" className="page-container" tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  )
}
