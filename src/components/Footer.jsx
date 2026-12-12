import { Link } from 'react-router-dom'
import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react'
import { COMPANY } from '../lib/config'
import { waLink } from '../lib/whatsapp'
import { useData } from '../context/DataContext'

export default function Footer() {
  const { categories } = useData()
  return (
    <footer className="mt-16 border-t border-white/10 bg-ink-900 text-ink-300">
      <div className="container-x grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <img src="/logo.png" alt="" width="48" height="48" loading="lazy" className="h-12 w-12 rounded-full ring-1 ring-gold/50" />
            <span className="font-display text-lg font-extrabold text-white">
              EVROSTYL <span className="text-gold">KG</span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed">
            Оптовая продажа строительных материалов. Прямые поставки из России, Казахстана и Китая. Более 10 лет на рынке.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">Каталог</h4>
          <ul className="space-y-2 text-sm">
            {categories.slice(0, 8).map((c) => (
              <li key={c.id}>
                <Link to={`/catalog/${c.slug}`} className="transition hover:text-gold">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">Компания</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="transition hover:text-gold">О компании</Link></li>
            <li><Link to="/promo" className="transition hover:text-gold">Акции</Link></li>
            <li><Link to="/contacts" className="transition hover:text-gold">Контакты</Link></li>
            <li><Link to="/catalog" className="transition hover:text-gold">Каталог товаров</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">Контакты</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={`tel:+${COMPANY.phoneIntl}`} className="flex items-center gap-2 transition hover:text-gold">
                <Phone className="h-4 w-4 text-gold" /> {COMPANY.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition hover:text-gold">
                <MessageCircle className="h-4 w-4 text-gold" /> WhatsApp
              </a>
            </li>
            <li>
              <a href={COMPANY.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition hover:text-gold">
                <Instagram className="h-4 w-4 text-gold" /> {COMPANY.instagramHandle}
              </a>
            </li>
            {COMPANY.address && (
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {COMPANY.address}
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-ink-400">
        © {new Date().getFullYear()} EVROSTYL KG. Все права защищены.
        <Link to="/admin" className="ml-3 opacity-40 transition hover:opacity-100">Вход для сотрудников</Link>
      </div>
    </footer>
  )
}
