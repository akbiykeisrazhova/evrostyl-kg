import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Phone, X } from 'lucide-react'
import { COMPANY } from '../lib/config'
import { useOrder } from '../context/OrderContext'

const LINKS = [
  { to: '/', label: 'Главная', end: true },
  { to: '/catalog', label: 'Каталог товаров' },
  { to: '/about', label: 'О компании' },
  { to: '/promo', label: 'Акции' },
  { to: '/contacts', label: 'Контакты' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { openOrder } = useOrder()

  useEffect(() => setOpen(false), [pathname])

  const linkCls = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition ${
      isActive ? 'text-gold' : 'text-white/80 hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink-900/90 backdrop-blur-lg">
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3" aria-label="EVROSTYL KG — на главную">
          <img src="/logo.png" alt="" width="44" height="44" className="h-11 w-11 rounded-full ring-1 ring-gold/50" />
          <span className="font-display text-lg font-extrabold leading-none tracking-wide text-white">
            EVROSTYL <span className="text-gold">KG</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Основная навигация">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkCls}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:+${COMPANY.phoneIntl}`}
            className="hidden items-center gap-2 text-sm font-bold text-white/90 transition hover:text-gold xl:flex"
          >
            <Phone className="h-4 w-4 text-gold" /> {COMPANY.phoneDisplay}
          </a>
          <button onClick={() => openOrder()} className="btn-gold hidden px-5 py-2.5 sm:inline-flex">
            Оставить заявку
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="rounded-lg p-2 text-white transition hover:bg-white/10 lg:hidden"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="animate-fade-in border-t border-white/10 bg-ink-900 lg:hidden">
          <nav className="container-x flex flex-col gap-1 py-4" aria-label="Мобильная навигация">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-base font-semibold ${isActive ? 'bg-white/5 text-gold' : 'text-white/85'}`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <button onClick={() => openOrder()} className="btn-gold mt-3 w-full">
              Оставить заявку
            </button>
            <a href={`tel:+${COMPANY.phoneIntl}`} className="btn-outline-light mt-2 w-full">
              <Phone className="h-4 w-4" /> {COMPANY.phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
