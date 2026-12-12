import { supabase, hasSupabase } from './supabase'
import { SEED_CATEGORIES, SEED_PRODUCTS } from './seed'
import { DEMO_ADMIN_PASSWORD } from './config'

/* ------------------------------------------------------------------ *
 * Слой данных. Если Supabase подключён (переменные VITE_SUPABASE_*) —
 * всё идёт в базу. Если нет — демо-режим: данные хранятся в браузере.
 * ------------------------------------------------------------------ */

const LS_KEY = 'evrostyl_demo_db_v1'
const DEMO_SESSION_KEY = 'evrostyl_demo_admin'

const uid = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`

/* ------------------------- ДЕМО-РЕЖИМ (localStorage) ---------------- */

let cache = null

function seedLocal() {
  const now = new Date().toISOString()
  const categories = SEED_CATEGORIES.map((c) => ({
    id: 'c-' + c.slug,
    slug: c.slug,
    name: c.name,
    sort_order: c.sort_order,
  }))
  const products = SEED_PRODUCTS.map((p) => {
    // eslint-disable-next-line no-unused-vars
    const { art, category_slug, key, ...rest } = p
    return { id: 'p-' + key, category_id: 'c-' + category_slug, is_active: true, created_at: now, ...rest }
  })
  return { categories, products, orders: [] }
}

function persist() {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(cache))
  } catch (e) {
    if (e && (e.name === 'QuotaExceededError' || e.code === 22)) {
      throw new Error('Память браузера заполнена. Загрузите фото меньшего размера или подключите Supabase.')
    }
    // localStorage недоступен (приватный режим) — работаем из памяти
  }
}

function db() {
  if (cache) return cache
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed && Array.isArray(parsed.products) && Array.isArray(parsed.categories)) {
        cache = { orders: [], ...parsed }
        return cache
      }
    }
  } catch {
    /* ignore */
  }
  cache = seedLocal()
  try {
    persist()
  } catch {
    /* ignore */
  }
  return cache
}

const byOrder = (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)

/* ------------------------------ ПУБЛИЧНОЕ --------------------------- */

export async function fetchCatalog() {
  if (!hasSupabase) {
    const d = db()
    return {
      categories: [...d.categories].sort(byOrder),
      products: [...d.products].sort(byOrder),
    }
  }
  const [c, p] = await Promise.all([
    supabase.from('categories').select('*').order('sort_order', { ascending: true }).order('name', { ascending: true }),
    supabase.from('products').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: false }),
  ])
  if (c.error) throw c.error
  if (p.error) throw p.error
  return { categories: c.data || [], products: p.data || [] }
}

export async function createOrder(order) {
  const row = {
    name: String(order.name || '').trim().slice(0, 200),
    phone: String(order.phone || '').trim().slice(0, 50),
    product_id: order.product_id || null,
    product_name: String(order.product_name || '').trim().slice(0, 300),
    quantity: String(order.quantity || '').trim().slice(0, 100),
    comment: String(order.comment || '').trim().slice(0, 2000),
    status: 'new',
  }
  if (!hasSupabase) {
    const d = db()
    d.orders.unshift({ id: uid(), created_at: new Date().toISOString(), ...row })
    persist()
    return
  }
  const { error } = await supabase.from('orders').insert(row)
  if (error) throw error
}

/* ------------------------------ АДМИНКА ----------------------------- */

export async function adminSession() {
  if (!hasSupabase) {
    try {
      return sessionStorage.getItem(DEMO_SESSION_KEY) === '1' ? { demo: true } : null
    } catch {
      return null
    }
  }
  const { data } = await supabase.auth.getSession()
  return data.session || null
}

export async function adminLogin(email, password) {
  if (!hasSupabase) {
    if (password !== DEMO_ADMIN_PASSWORD) throw new Error('Неверный пароль')
    try {
      sessionStorage.setItem(DEMO_SESSION_KEY, '1')
    } catch {
      /* ignore */
    }
    return { demo: true }
  }
  const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
  if (error) {
    throw new Error(
      /invalid login/i.test(error.message) ? 'Неверный e-mail или пароль' : error.message,
    )
  }
  return data.session
}

export async function adminLogout() {
  if (!hasSupabase) {
    try {
      sessionStorage.removeItem(DEMO_SESSION_KEY)
    } catch {
      /* ignore */
    }
    return
  }
  await supabase.auth.signOut()
}

export function onAdminAuthChange(cb) {
  if (!hasSupabase) return () => {}
  const { data } = supabase.auth.onAuthStateChange((_event, session) => cb(session))
  return () => data.subscription.unsubscribe()
}

const PRODUCT_FIELDS = [
  'category_id', 'name', 'description', 'specs', 'price', 'old_price', 'unit',
  'min_order', 'image_url', 'is_promo', 'promo_note', 'is_active', 'sort_order',
]

function cleanProduct(p) {
  const out = {}
  PRODUCT_FIELDS.forEach((k) => {
    if (p[k] !== undefined) out[k] = p[k]
  })
  if ('category_id' in out && !out.category_id) out.category_id = null
  return out
}

export async function saveProduct(p) {
  const row = cleanProduct(p)
  if (!hasSupabase) {
    const d = db()
    if (p.id) {
      const i = d.products.findIndex((x) => x.id === p.id)
      if (i === -1) throw new Error('Товар не найден')
      d.products[i] = { ...d.products[i], ...row }
      persist()
      return d.products[i]
    }
    const item = { id: uid(), created_at: new Date().toISOString(), is_active: true, sort_order: 0, ...row }
    d.products.unshift(item)
    persist()
    return item
  }
  if (p.id) {
    const { data, error } = await supabase.from('products').update(row).eq('id', p.id).select().single()
    if (error) throw error
    return data
  }
  const { data, error } = await supabase.from('products').insert({ sort_order: 0, ...row }).select().single()
  if (error) throw error
  return data
}

export async function deleteProduct(id) {
  if (!hasSupabase) {
    const d = db()
    d.products = d.products.filter((x) => x.id !== id)
    persist()
    return
  }
  const { error } = await supabase.from('products').delete().eq('id', id)
  if (error) throw error
}

export async function saveCategory(c) {
  const row = { name: c.name.trim(), slug: c.slug, sort_order: Number(c.sort_order) || 0 }
  if (!hasSupabase) {
    const d = db()
    if (d.categories.some((x) => x.slug === row.slug && x.id !== c.id)) {
      throw new Error('Категория с таким названием уже есть')
    }
    if (c.id) {
      const i = d.categories.findIndex((x) => x.id === c.id)
      if (i === -1) throw new Error('Категория не найдена')
      d.categories[i] = { ...d.categories[i], ...row }
      persist()
      return d.categories[i]
    }
    const item = { id: uid(), ...row }
    d.categories.push(item)
    persist()
    return item
  }
  if (c.id) {
    const { data, error } = await supabase.from('categories').update(row).eq('id', c.id).select().single()
    if (error) throw error
    return data
  }
  const { data, error } = await supabase.from('categories').insert(row).select().single()
  if (error) {
    if (error.code === '23505') throw new Error('Категория с таким названием уже есть')
    throw error
  }
  return data
}

export async function deleteCategory(id) {
  if (!hasSupabase) {
    const d = db()
    d.categories = d.categories.filter((x) => x.id !== id)
    d.products = d.products.map((p) => (p.category_id === id ? { ...p, category_id: null } : p))
    persist()
    return
  }
  const { error } = await supabase.from('categories').delete().eq('id', id)
  if (error) throw error
}

export async function fetchOrders() {
  if (!hasSupabase) return [...db().orders]
  const { data, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false })
  if (error) throw error
  return data || []
}

export async function setOrderStatus(id, status) {
  if (!hasSupabase) {
    const d = db()
    d.orders = d.orders.map((o) => (o.id === id ? { ...o, status } : o))
    persist()
    return
  }
  const { error } = await supabase.from('orders').update({ status }).eq('id', id)
  if (error) throw error
}

export async function deleteOrder(id) {
  if (!hasSupabase) {
    const d = db()
    d.orders = d.orders.filter((o) => o.id !== id)
    persist()
    return
  }
  const { error } = await supabase.from('orders').delete().eq('id', id)
  if (error) throw error
}

/* ------------------------------ ФОТО -------------------------------- */

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(url)
      resolve(img)
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Не удалось прочитать изображение'))
    }
    img.src = url
  })
}

// Уменьшает фото до разумного размера (быстрая загрузка сайта)
async function resizeToBlob(file, maxSize, quality) {
  const img = await loadImage(file)
  const scale = Math.min(1, maxSize / Math.max(img.width, img.height))
  const w = Math.max(1, Math.round(img.width * scale))
  const h = Math.max(1, Math.round(img.height * scale))
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, w, h)
  ctx.drawImage(img, 0, 0, w, h)
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Не удалось обработать фото'))), 'image/jpeg', quality),
  )
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(r.result)
    r.onerror = () => reject(new Error('Не удалось прочитать фото'))
    r.readAsDataURL(blob)
  })
}

export async function uploadImage(file) {
  if (!file || !file.type.startsWith('image/')) throw new Error('Выберите файл изображения (JPG, PNG, WebP)')
  if (!hasSupabase) {
    const blob = await resizeToBlob(file, 700, 0.8)
    return blobToDataUrl(blob)
  }
  const blob = await resizeToBlob(file, 1200, 0.85)
  const path = `${Date.now()}-${Math.random().toString(16).slice(2, 8)}.jpg`
  const { error } = await supabase.storage
    .from('product-images')
    .upload(path, blob, { contentType: 'image/jpeg', cacheControl: '31536000' })
  if (error) throw error
  const { data } = supabase.storage.from('product-images').getPublicUrl(path)
  return data.publicUrl
}
