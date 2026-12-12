import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container-x py-24 text-center">
      <p className="font-display text-7xl font-extrabold text-gold">404</p>
      <h1 className="mt-4 text-2xl font-extrabold text-ink-900">Страница не найдена</h1>
      <p className="mt-2 text-ink-500">Возможно, ссылка устарела. Вернитесь на главную или откройте каталог.</p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <Link to="/" className="btn-dark">На главную</Link>
        <Link to="/catalog" className="btn-gold">Каталог товаров</Link>
      </div>
    </div>
  )
}
