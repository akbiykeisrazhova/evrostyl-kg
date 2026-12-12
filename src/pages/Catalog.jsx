import { useMemo } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Search, SearchX, X } from 'lucide-react'
import { useData } from '../context/DataContext'
import { useOrder } from '../context/OrderContext'
import ProductCard, { ProductCardSkeleton } from '../components/ProductCard'
import { hasPrice } from '../lib/format'

export default function Catalog() {
  const { slug } = useParams()
  const [sp, setSp] = useSearchParams()
  const navigate = useNavigate()
  const { categories, visibleProducts, loading, error, reload } = useData()
  const { openOrder } = useOrder()

  const q = sp.get('q') || ''
  const sort = sp.get('sort') || 'default'
  const onlyPromo = sp.get('promo') === '1'

  const activeCat = categories.find((c) => c.slug === slug)
  const unknownCat = slug && !loading && !error && categories.length > 0 && !activeCat
  const catById = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, c])), [categories])

  function setParam(key, value) {
    const next = new URLSearchParams(sp)
    if (value) next.set(key, value)
    else next.delete(key)
    setSp(next, { replace: true })
  }

  function goCategory(s) {
    const search = sp.toString()
    navigate(`${s ? `/catalog/${s}` : '/catalog'}${search ? `?${search}` : ''}`)
  }

  const list = useMemo(() => {
    const term = q.trim().toLowerCase()
    let items = visibleProducts.filter((p) => {
      if (activeCat && p.category_id !== activeCat.id) return false
      if (onlyPromo && !p.is_promo) return false
      if (term) {
        const hay = `${p.name} ${p.description} ${catById[p.category_id]?.name || ''}`.toLowerCase()
        if (!hay.includes(term)) return false
      }
      return true
    })
    if (sort === 'price-asc' || sort === 'price-desc') {
      const dir = sort === 'price-asc' ? 1 : -1
      items = [...items].sort((a, b) => {
        const ap = hasPrice(a) ? Number(a.price) : null
        const bp = hasPrice(b) ? Number(b.price) : null
        if (ap === null && bp === null) return 0
        if (ap === null) return 1
        if (bp === null) return -1
        return (ap - bp) * dir
      })
    } else if (sort === 'name') {
      items = [...items].sort((a, b) => a.name.localeCompare(b.name, 'ru'))
    }
    return items
  }, [visibleProducts, activeCat, onlyPromo, q, sort, catById])

  const countFor = (c) => visibleProducts.filter((p) => p.category_id === c.id).length

  return (
    <>
      <section className="hero-bg">
        <div className="container-x py-10 sm:py-14">
          <nav className="mb-3 text-xs text-ink-400" aria-label="Хлебные крошки">
            <Link to="/" className="hover:text-gold">Главная</Link> / <Link to="/catalog" className="hover:text-gold">Каталог</Link>
            {activeCat && <> / <span className="text-gold">{activeCat.name}</span></>}
          </nav>
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl">{activeCat ? activeCat.name : 'Каталог товаров'}</h1>
          <p className="mt-2 text-ink-300">Строительные материалы оптом. Нажмите «Заказать» — заявка уйдёт нам в WhatsApp.</p>
        </div>
      </section>

      <div className="container-x py-8">
        {/* Поиск и сортировка */}
        <div className="flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-400" />
            <input
              type="search"
              value={q}
              onChange={(e) => setParam('q', e.target.value)}
              placeholder="Поиск товаров: шпаклёвка, цемент, гипсокартон…"
              className="input !py-3.5 !pl-12 !pr-11"
              aria-label="Поиск товаров"
            />
            {q && (
              <button onClick={() => setParam('q', '')} aria-label="Очистить поиск" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-ink-400 hover:bg-ink-900/5 hover:text-ink-900">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <select
            value={sort}
            onChange={(e) => setParam('sort', e.target.value === 'default' ? '' : e.target.value)}
            className="input md:w-60"
            aria-label="Сортировка"
          >
            <option value="default">По умолчанию</option>
            <option value="price-asc">Сначала дешевле</option>
            <option value="price-desc">Сначала дороже</option>
            <option value="name">По названию</option>
          </select>
        </div>

        {/* Фильтр по категориям */}
        <div className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          <button onClick={() => goCategory('')} className={`chip ${!activeCat ? 'chip-active' : ''}`}>
            Все товары <span className="text-xs opacity-60">{visibleProducts.length}</span>
          </button>
          {categories.map((c) => (
            <button key={c.id} onClick={() => goCategory(c.slug)} className={`chip ${activeCat?.id === c.id ? 'chip-active' : ''}`}>
              {c.name} <span className="text-xs opacity-60">{countFor(c)}</span>
            </button>
          ))}
          <button onClick={() => setParam('promo', onlyPromo ? '' : '1')} className={`chip ${onlyPromo ? 'chip-active' : ''}`}>
            Только акции
          </button>
        </div>

        {/* Результаты */}
        <div className="mt-6">
          {error ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
              <p className="font-medium text-red-700">{error}</p>
              <button onClick={() => reload()} className="btn-dark mt-4">Попробовать ещё раз</button>
            </div>
          ) : unknownCat ? (
            <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
              <h2 className="text-xl font-bold text-ink-900">Такой категории нет</h2>
              <Link to="/catalog" className="btn-gold mt-4">Открыть весь каталог</Link>
            </div>
          ) : loading ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }, (_, i) => <ProductCardSkeleton key={i} />)}
            </div>
          ) : list.length === 0 ? (
            <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
              <SearchX className="mx-auto h-12 w-12 text-ink-300" />
              <h2 className="mt-3 text-xl font-bold text-ink-900">Ничего не найдено</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-ink-500">Попробуйте изменить запрос или сбросить фильтры. Нужного товара нет в списке? Напишите нам — найдём и привезём.</p>
              <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
                <button onClick={() => { setSp({}, { replace: true }); navigate('/catalog') }} className="btn-outline-dark">Сбросить фильтры</button>
                <button onClick={() => openOrder({ product: { name: q.trim() } })} className="btn-gold">Спросить у менеджера</button>
              </div>
            </div>
          ) : (
            <>
              <p className="mb-4 text-sm text-ink-500">Найдено товаров: <b className="text-ink-900">{list.length}</b></p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {list.map((p) => <ProductCard key={p.id} product={p} category={catById[p.category_id]} />)}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  )
}
