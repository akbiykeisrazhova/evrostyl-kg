import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react'
import { COMPANY } from '../lib/config'
import { waLink } from '../lib/whatsapp'
import OrderForm from '../components/OrderForm'

export default function Contacts() {
  const items = [
    { icon: Phone, title: 'Телефон', text: COMPANY.phoneDisplay, href: `tel:+${COMPANY.phoneIntl}` },
    { icon: MessageCircle, title: 'WhatsApp', text: 'Написать в WhatsApp', href: waLink(), external: true },
    { icon: Instagram, title: 'Instagram', text: COMPANY.instagramHandle, href: COMPANY.instagram, external: true },
  ]
  if (COMPANY.address) items.push({ icon: MapPin, title: 'Адрес', text: COMPANY.address })

  return (
    <>
      <section className="hero-bg">
        <div className="container-x py-12 sm:py-16">
          <h1 className="text-3xl font-extrabold uppercase text-white sm:text-5xl">Контакты</h1>
          <p className="mt-3 text-ink-300">Позвоните или напишите — ответим быстро и назовём оптовую цену.</p>
        </div>
      </section>

      <div className="container-x grid gap-8 py-12 lg:grid-cols-2">
        <div className="space-y-4">
          {items.map((it) => {
            const body = (
              <>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-ink-900 text-gold"><it.icon className="h-7 w-7" /></span>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-gold-dark">{it.title}</div>
                  <div className="text-lg font-bold text-ink-900">{it.text}</div>
                </div>
              </>
            )
            const cls = 'flex items-center gap-4 rounded-2xl border border-black/5 bg-white p-5 shadow-sm transition hover:border-gold/60 hover:shadow-lg'
            return it.href ? (
              <a key={it.title} href={it.href} className={cls} {...(it.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{body}</a>
            ) : (
              <div key={it.title} className={cls}>{body}</div>
            )
          })}
          <p className="px-1 text-sm text-ink-500">Принимаем заявки ежедневно. Если мы не ответили сразу — напишем вам в WhatsApp, как только освободимся.</p>
        </div>

        <div className="rounded-3xl bg-ink-900 p-6 shadow-xl sm:p-8">
          <h2 className="text-2xl font-extrabold text-white">Оставить заявку</h2>
          <p className="mb-6 mt-1 text-sm text-ink-300">Заполните форму — заявка откроется в WhatsApp, останется только нажать «Отправить».</p>
          <OrderForm dark />
        </div>
      </div>
    </>
  )
}
