import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const navigation = [
  { label: 'Услуги', href: '#services' },
  { label: 'Работы', href: '#projects' },
  { label: 'Подход', href: '#approach' },
  { label: 'Стоимость', href: '#pricing' },
]

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          className="wordmark"
          href="#top"
          aria-label="FORMA — на главную"
          onClick={closeMenu}
        >
          FORMA<span>.</span>
          <small>digital studio</small>
        </a>

        <nav className="desktop-nav" aria-label="Основная навигация">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="header-cta" href="#contact">
          Обсудить проект <ArrowUpRight size={16} aria-hidden="true" />
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <nav
        className={`mobile-nav${menuOpen ? ' is-open' : ''}`}
        id="mobile-navigation"
        aria-label="Мобильная навигация"
        aria-hidden={!menuOpen}
      >
        {navigation.map((item, index) => (
          <a
            key={item.href}
            href={item.href}
            tabIndex={menuOpen ? 0 : -1}
            onClick={closeMenu}
          >
            <span>0{index + 1}</span>
            {item.label}
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        ))}
        <a
          className="mobile-nav-cta"
          href="#contact"
          tabIndex={menuOpen ? 0 : -1}
          onClick={closeMenu}
        >
          Обсудить проект <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </nav>
    </header>
  )
}
