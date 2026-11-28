import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { PortfolioAvatar } from '../components/avatar/PortfolioAvatar'
import { Navigation } from '../components/Navigation'
import { Footer } from '../components/Footer'
import { HomeScene, HomeSceneDissolve } from '../components/HomeSceneDissolve'
import './SiteHeader.css'

export function SiteLayout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const mainRef = useRef<HTMLElement>(null)
  const previousPath = useRef(pathname)

  useEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    window.scrollTo(0, 0)
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname])

  const main = (
    <main ref={mainRef} id="main-content" className="page-container" tabIndex={-1}>
      <div className="route-content" key={pathname}>
        <Outlet />
      </div>
    </main>
  )

  return (
    <div className={isHome ? 'site-layout site-layout--home' : 'site-layout site-layout--interior'}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <Navigation />
        </div>
      </header>
      <PortfolioAvatar pathname={pathname} />
      {isHome ? (
        <HomeSceneDissolve>
          {main}
          <HomeScene tone="footer"><Footer closing /></HomeScene>
        </HomeSceneDissolve>
      ) : <>{main}<Footer /></>}
    </div>
  )
}
