import { ContactLinks } from './ContactLinks'

export function Footer({ closing = false }: { closing?: boolean }) {
  return (
    <footer className={closing ? 'site-footer home-closing' : 'site-footer'}>
      <div className="footer-inner">
        {closing && <h2 className="home-display">Let’s connect<span aria-hidden="true">.</span></h2>}
        <div><p className="footer-name">Ray Li</p><p>Computer Science · UC Irvine</p></div>
        <ContactLinks />
      </div>
    </footer>
  )
}
