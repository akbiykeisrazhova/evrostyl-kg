import { Link } from 'react-router-dom'
import { BadgePercent, Handshake, Globe, Clock, Truck, Boxes } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
import { useOrder } from '../context/OrderContext'

const POINTS = [
  { icon: Clock, title: 'Более 10 лет на рынке', text: 'Опыт и репутация, проверенные временем и сотнями поставок.' },
  { icon: Boxes, title: 'Оптовая продажа', text: 'Строительные материалы для бригад, магазинов и строительных компаний.' },
  { icon: Globe, title: 'Прямые поставки', text: 'Привозим материалы из России, Казахстана и Китая напрямую.' },
  { icon: BadgePercent, title: 'Выгодные цены', text: 'Оптовые цены и акции — вы платите за материал, а не за посредников.' },
  { icon: Handshake, title: 'Надёжное сотрудничество', text: 'Чёткие условия, честные цены, помощь с подбором материалов.' },
  { icon: Truck, title: 'Доставка товаров', text: 'Организуем доставку заказа — условия уточняйте у менеджера.' },
]

export default function About() {
  const { openOrder } = useOrder()
  return (
    <>
      <section className="hero-bg relative overflow-hidden">
        <div className="grid-lines pointer-events-none absolute inset-0" />
        <div className="container-x relative grid items-center gap-8 py-14 sm:py-20 md:grid-cols-[auto_1fr]">
          <img src="/logo.png" alt="" width="160" height="160" className="mx-auto h-32 w-32 rounded-full ring-2 ring-gold/60 sm:h-40 sm:w-40" />
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-extrabold uppercase text-white sm:text-5xl">О компании <span className="text-gold">EVROSTYL KG</span></h1>
            <p className="mt-4 max-w-2xl text-ink-300">Мы занимаемся оптовой продажей строительных материалов и более 10 лет помогаем строителям получать качественные материалы по выгодным ценам.</p>
          </div>
        </div>
      </section>

      <div className="container-x py-14">
        <div className="mx-auto max-w-3xl text-base leading-relaxed text-ink-700">
          <p>
            <b>EVROSTYL KG</b> — компания, которая поставляет строительные и отделочные материалы оптом: шпаклёвку, краски и грунтовки, цемент и сухие смеси, профили и метизы, гипсокартон, утеплители, клей и многое другое.
          </p>
          <p className="mt-4">
            Мы работаем напрямую с производителями из России, Казахстана и Китая, поэтому можем предложить выгодные цены и стабильное наличие на складе. Наша цель — чтобы вы нашли всё необходимое для объекта в одном месте, быстро получили цену и без лишних хлопот оформили заказ.
          </p>
        </div>

        <div className="mt-12">
          <SectionTitle center eyebrow="Наши преимущества" title="Почему с нами выгодно" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {POINTS.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 70}>
                <div className="h-full rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink-900 text-gold"><p.icon className="h-6 w-6" /></span>
                  <h3 className="mt-4 text-lg font-bold text-ink-900">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/catalog" className="btn-dark px-7 py-3.5">Смотреть каталог</Link>
          <button onClick={() => openOrder()} className="btn-gold px-7 py-3.5">Оставить заявку</button>
        </div>
      </div>
    </>
  )
}
