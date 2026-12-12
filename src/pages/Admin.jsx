import { useCallback, useEffect, useRef, useState } from 'react'
import { Boxes, CheckCircle2, FolderTree, Inbox, Loader2, Lock, LogOut, AlertTriangle, Info } from 'lucide-react'
import { adminLogin, adminLogout, adminSession, fetchOrders, onAdminAuthChange } from '../lib/api'
import { hasSupabase } from '../lib/supabase'
import { DEMO_ADMIN_PASSWORD } from '../lib/config'
import { useData } from '../context/DataContext'
import ProductsTab from '../admin/ProductsTab'
import CategoriesTab from '../admin/CategoriesTab'
import OrdersTab from '../admin/OrdersTab'

function DemoBanner() {
  if (hasSupabase) return null
  return (
    <div className="mb-6 flex gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
      <Info className="mt-0.5 h-5 w-5 shrink-0" />
      <div>
        <b>Демо-режим.</b> Supabase пока не подключён, поэтому изменения сохраняются только в этом браузере.
        Чтобы данные были общими для всех посетителей, подключите Supabase (инструкция — в файле README.md).
      </div>
    </div>
  )
}

function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      onLogin(await adminLogin(email, password))
    } catch (err) {
      setError(err.message || 'Не удалось войти')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="container-x flex min-h-[70vh] items-center justify-center py-12">
      <form onSubmit={submit} className="w-full max-w-md rounded-3xl border border-black/5 bg-white p-8 shadow-xl">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-ink-900 text-gold"><Lock className="h-7 w-7" /></span>
        <h1 className="mt-4 text-center text-2xl font-extrabold text-ink-900">Панель управления</h1>
        <p className="mb-6 mt-1 text-center text-sm text-ink-500">Вход для владельца сайта</p>
        <DemoBanner />
        {!hasSupabase && (
          <p className="mb-4 rounded-xl bg-ink-900/5 p-3 text-center text-sm text-ink-700">Демо-пароль: <b>{DEMO_ADMIN_PASSWORD}</b></p>
        )}
        {hasSupabase && (
          <div className="mb-4">
            <label htmlFor="ad-email" className="label">E-mail</label>
            <input id="ad-email" type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className="input" />
          </div>
        )}
        <div className="mb-4">
          <label htmlFor="ad-pass" className="label">Пароль</label>
          <input id="ad-pass" type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="input" />
        </div>
        {error && <p className="mb-4 rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">{error}</p>}
        <button type="submit" disabled={busy} className="btn-gold w-full py-3.5">
          {busy && <Loader2 className="h-5 w-5 animate-spin" />} Войти
        </button>
      </form>
    </div>
  )
}

const TABS = [
  { id: 'orders', label: 'Заявки', icon: Inbox },
  { id: 'products', label: 'Товары', icon: Boxes },
  { id: 'categories', label: 'Категории', icon: FolderTree },
]

function Dashboard({ onLogout }) {
  const { reload } = useData()
  const [tab, setTab] = useState('orders')
  const [toast, setToast] = useState(null)
  const [newCount, setNewCount] = useState(0)
  const timer = useRef(null)

  const notify = useCallback((message, type = 'ok') => {
    setToast({ message, type })
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(null), 3500)
  }, [])

  const refreshCount = useCallback(async () => {
    try {
      const o = await fetchOrders()
      setNewCount(o.filter((x) => x.status === 'new').length)
    } catch {
      /* ignore */
    }
  }, [])

  useEffect(() => {
    refreshCount()
    reload(true) // админ должен видеть и скрытые товары
    return () => clearTimeout(timer.current)
  }, [refreshCount, reload])

  return (
    <div className="container-x py-8">
      <DemoBanner />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-ink-900 sm:text-3xl">Панель управления</h1>
          <p className="text-sm text-ink-500">Изменения сразу появляются на сайте.</p>
        </div>
        <button onClick={onLogout} className="btn-outline-dark !py-2.5"><LogOut className="h-4 w-4" /> Выйти</button>
      </div>

      <div className="mt-6 flex gap-2 overflow-x-auto border-b border-ink-900/10 pb-px">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-bold transition ${
              tab === t.id ? 'border-gold text-ink-900' : 'border-transparent text-ink-500 hover:text-ink-900'
            }`}
          >
            <t.icon className="h-4 w-4" /> {t.label}
            {t.id === 'orders' && newCount > 0 && (
              <span className="rounded-full bg-red-500 px-2 py-0.5 text-[11px] font-extrabold text-white">{newCount}</span>
            )}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {tab === 'orders' && <OrdersTab notify={notify} onChange={refreshCount} />}
        {tab === 'products' && <ProductsTab notify={notify} />}
        {tab === 'categories' && <CategoriesTab notify={notify} />}
      </div>

      {toast && (
        <div
          role="status"
          className={`fixed bottom-24 left-1/2 z-[80] flex max-w-[90vw] -translate-x-1/2 animate-pop items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-2xl ${
            toast.type === 'error' ? 'bg-red-600' : 'bg-ink-900'
          }`}
        >
          {toast.type === 'error' ? <AlertTriangle className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4 text-green-400" />}
          {toast.message}
        </div>
      )}
    </div>
  )
}

export default function Admin() {
  const [session, setSession] = useState(undefined) // undefined = проверяем

  useEffect(() => {
    let active = true
    adminSession()
      .then((s) => active && setSession(s || null))
      .catch(() => active && setSession(null))
    const off = onAdminAuthChange((s) => active && setSession(s || null))
    return () => {
      active = false
      off()
    }
  }, [])

  async function logout() {
    try {
      await adminLogout()
    } finally {
      setSession(null)
    }
  }

  if (session === undefined) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-gold" />
      </div>
    )
  }
  if (!session) return <Login onLogin={setSession} />
  return <Dashboard onLogout={logout} />
}
