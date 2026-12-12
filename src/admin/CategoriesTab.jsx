import { useState } from 'react'
import { Check, Pencil, Plus, Trash2, X } from 'lucide-react'
import { useData } from '../context/DataContext'
import { deleteCategory, saveCategory } from '../lib/api'
import { slugify } from '../lib/format'

export default function CategoriesTab({ notify }) {
  const { categories, products, reload } = useData()
  const [name, setName] = useState('')
  const [busy, setBusy] = useState(false)
  const [editId, setEditId] = useState(null)
  const [editName, setEditName] = useState('')

  const uniqueSlug = (base, ignoreId) => {
    let s = slugify(base)
    let n = 2
    while (categories.some((c) => c.slug === s && c.id !== ignoreId)) s = `${slugify(base)}-${n++}`
    return s
  }

  async function add(e) {
    e.preventDefault()
    if (name.trim().length < 2) return notify('Введите название категории', 'error')
    setBusy(true)
    try {
      const max = categories.reduce((m, c) => Math.max(m, c.sort_order || 0), 0)
      await saveCategory({ name, slug: uniqueSlug(name), sort_order: max + 1 })
      setName('')
      await reload(true)
      notify('Категория добавлена')
    } catch (err) {
      notify(err.message || 'Не удалось добавить', 'error')
    } finally {
      setBusy(false)
    }
  }

  async function rename(c) {
    if (editName.trim().length < 2) return notify('Введите название', 'error')
    try {
      await saveCategory({ ...c, name: editName })
      setEditId(null)
      await reload(true)
      notify('Название изменено')
    } catch (err) {
      notify(err.message || 'Не удалось сохранить', 'error')
    }
  }

  async function move(c, dir) {
    const sorted = [...categories].sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0))
    const i = sorted.findIndex((x) => x.id === c.id)
    const j = i + dir
    if (j < 0 || j >= sorted.length) return
    try {
      // переписываем порядок целиком, чтобы не было одинаковых номеров
      const next = [...sorted]
      ;[next[i], next[j]] = [next[j], next[i]]
      for (let k = 0; k < next.length; k++) {
        if (next[k].sort_order !== k + 1) await saveCategory({ ...next[k], sort_order: k + 1 })
      }
      await reload(true)
    } catch (err) {
      notify(err.message || 'Не удалось изменить порядок', 'error')
    }
  }

  async function remove(c) {
    const n = products.filter((p) => p.category_id === c.id).length
    const msg = n
      ? `В категории «${c.name}» есть товары (${n}). Они останутся на сайте, но без категории. Удалить категорию?`
      : `Удалить категорию «${c.name}»?`
    if (!window.confirm(msg)) return
    try {
      await deleteCategory(c.id)
      await reload(true)
      notify('Категория удалена')
    } catch (err) {
      notify(err.message || 'Не удалось удалить', 'error')
    }
  }

  return (
    <div className="max-w-2xl">
      <form onSubmit={add} className="flex gap-3">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Название новой категории" className="input" aria-label="Название категории" />
        <button type="submit" disabled={busy} className="btn-gold shrink-0"><Plus className="h-5 w-5" /> Добавить</button>
      </form>

      <ul className="mt-5 space-y-2">
        {categories.map((c, i) => {
          const n = products.filter((p) => p.category_id === c.id).length
          return (
            <li key={c.id} className="flex items-center gap-3 rounded-2xl border border-black/5 bg-white p-3 shadow-sm">
              <div className="flex flex-col">
                <button onClick={() => move(c, -1)} disabled={i === 0} aria-label="Выше" className="px-1 text-xs leading-none text-ink-500 hover:text-gold-dark disabled:opacity-25">▲</button>
                <button onClick={() => move(c, 1)} disabled={i === categories.length - 1} aria-label="Ниже" className="px-1 text-xs leading-none text-ink-500 hover:text-gold-dark disabled:opacity-25">▼</button>
              </div>
              {editId === c.id ? (
                <>
                  <input autoFocus value={editName} onChange={(e) => setEditName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && rename(c)} className="input !py-2" aria-label="Новое название" />
                  <button onClick={() => rename(c)} aria-label="Сохранить" className="rounded-lg p-2.5 text-green-600 hover:bg-green-50"><Check className="h-5 w-5" /></button>
                  <button onClick={() => setEditId(null)} aria-label="Отмена" className="rounded-lg p-2.5 text-ink-500 hover:bg-ink-900/5"><X className="h-5 w-5" /></button>
                </>
              ) : (
                <>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-bold text-ink-900">{c.name}</div>
                    <div className="text-xs text-ink-500">Товаров: {n}</div>
                  </div>
                  <button onClick={() => { setEditId(c.id); setEditName(c.name) }} aria-label="Переименовать" className="rounded-lg p-2.5 text-ink-700 hover:bg-ink-900/5"><Pencil className="h-5 w-5" /></button>
                  <button onClick={() => remove(c)} aria-label="Удалить" className="rounded-lg p-2.5 text-red-500 hover:bg-red-50"><Trash2 className="h-5 w-5" /></button>
                </>
              )}
            </li>
          )
        })}
        {categories.length === 0 && <li className="rounded-2xl bg-white p-8 text-center text-sm text-ink-500">Категорий пока нет</li>}
      </ul>
    </div>
  )
}
