import { useEffect, useState } from 'react'
import { Menu, X, Share2 } from 'lucide-react'
import { wedding } from '../config/wedding'

const links = [ ['Celebrations', '#celebrations'], ['The Venue', '#venue'] ]
export default function Header({ onShare }) {
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    if (!menuOpen) return
    const close = (event) => { if (event.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [menuOpen])
  return <header className="site-header">
    <div className="header-inner">
      <a className="brand" href="#home">{wedding.couple.initials}<span>A BEAUTIFUL BEGINNING</span></a>
      <nav className="desktop-nav" aria-label="Main navigation">{links.map(([name, href]) => <a href={href} key={href}>{name}</a>)}</nav>
      <div className="header-actions">
        <button className="header-share" onClick={onShare} aria-label="Share invitation"><Share2 size={15} /><span>Share invitation</span></button>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>{menuOpen ? <X /> : <Menu />}</button>
      </div>
    </div>
    {menuOpen && <nav id="mobile-menu" className="mobile-nav" aria-label="Mobile navigation">{links.map(([name, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{name}</a>)}</nav>}
  </header>
}
