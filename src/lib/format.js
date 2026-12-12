export function hasPrice(p) {
  return p && p.price !== null && p.price !== undefined && p.price !== '' && Number(p.price) > 0
}

export function formatPrice(n) {
  return `${new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 }).format(Number(n))} сом`
}

export function discountPercent(p) {
  if (!hasPrice(p)) return 0
  const old = Number(p.old_price)
  const cur = Number(p.price)
  if (!old || old <= cur) return 0
  return Math.round((1 - cur / old) * 100)
}

export function formatDate(iso) {
  try {
    return new Date(iso).toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return ''
  }
}

const TR = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k',
  л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'ts',
  ч: 'ch', ш: 'sh', щ: 'sch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya', ө: 'o', ү: 'u', ң: 'n',
}

export function slugify(text) {
  const s = String(text)
    .toLowerCase()
    .split('')
    .map((ch) => (TR[ch] !== undefined ? TR[ch] : ch))
    .join('')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return s || 'category'
}

// Приводит телефон к международному формату для WhatsApp (Кыргызстан по умолчанию)
export function normalizePhone(phone) {
  let d = String(phone || '').replace(/\D/g, '')
  if (d.length === 10 && d.startsWith('0')) d = '996' + d.slice(1)
  else if (d.length === 9) d = '996' + d
  return d
}

// "Ключ: значение" построчно  <->  [{label, value}]
export function parseSpecs(text) {
  return String(text || '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line) => {
      const i = line.indexOf(':')
      if (i === -1) return { label: line, value: '' }
      return { label: line.slice(0, i).trim(), value: line.slice(i + 1).trim() }
    })
}

export function specsToText(specs) {
  if (!Array.isArray(specs)) return ''
  return specs.map((s) => (s.value ? `${s.label}: ${s.value}` : s.label)).join('\n')
}
