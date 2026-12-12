// Рисует иллюстрации товаров (SVG) в public/products. Запуск: npm run gen:images
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { SEED_PRODUCTS } from '../src/lib/seed.js'

const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public/products')
fs.mkdirSync(out, { recursive: true })

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const fit = (text, max, base) => Math.max(11, Math.min(base, Math.floor(max / (String(text).length * 0.64))))

const wrap = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
<defs>
<radialGradient id="bg" cx="50%" cy="38%" r="80%"><stop offset="0" stop-color="#3b3322"/><stop offset=".55" stop-color="#1d1d20"/><stop offset="1" stop-color="#0d0d0e"/></radialGradient>
<linearGradient id="shade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".35" stop-color="#fff" stop-opacity=".14"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
<linearGradient id="metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f4f4"/><stop offset=".5" stop-color="#b9bcc0"/><stop offset="1" stop-color="#7d8186"/></linearGradient>
</defs>
<rect width="600" height="600" fill="url(#bg)"/>
<ellipse cx="300" cy="505" rx="190" ry="24" fill="#000" opacity=".4"/>
${inner}
<rect x="0" y="566" width="600" height="34" fill="#000" opacity=".4"/>
<text x="300" y="589" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="14" letter-spacing="5" fill="#d4af37">EVROSTYL KG</text>
</svg>`

const label = (x, y, w, text, sub, accent) => `
<rect x="${x}" y="${y}" width="${w}" height="150" rx="10" fill="#fff"/>
<rect x="${x}" y="${y}" width="${w}" height="30" rx="10" fill="${accent}"/><rect x="${x}" y="${y + 18}" width="${w}" height="12" fill="${accent}"/>
<text x="${x + w / 2}" y="${y + 84}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="${fit(text, w - 20, 30)}" fill="#111">${esc(text)}</text>
<text x="${x + w / 2}" y="${y + 114}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="${fit(sub, w - 20, 18)}" fill="#555">${esc(sub)}</text>
<rect x="${x + w / 2 - 28}" y="${y + 126}" width="56" height="4" rx="2" fill="${accent}"/>`

const KINDS = {
  bucket: ({ color = '#f4f4f4', accent = '#d4af37', label: l = '', sub = '' }) => `
<path d="M165 215 L435 215 L412 480 Q300 498 188 480 Z" fill="${color}"/>
<path d="M165 215 L435 215 L412 480 Q300 498 188 480 Z" fill="url(#shade)"/>
<rect x="152" y="190" width="296" height="34" rx="12" fill="${color}"/>
<rect x="152" y="190" width="296" height="34" rx="12" fill="url(#shade)"/>
<path d="M170 196 Q300 40 430 196" fill="none" stroke="#c9c9c9" stroke-width="7" stroke-linecap="round"/>
${label(190, 262, 220, l, sub, accent)}`,

  bag: ({ color = '#cfcfcf', accent = '#d4af37', label: l = '', sub = '' }) => `
<path d="M165 170 Q300 140 435 170 L458 472 Q300 508 142 472 Z" fill="${color}"/>
<path d="M165 170 Q300 140 435 170 L458 472 Q300 508 142 472 Z" fill="url(#shade)"/>
<path d="M165 170 Q300 140 435 170 L440 210 Q300 184 160 210 Z" fill="#000" opacity=".16"/>
<path d="M160 210 Q300 184 440 210" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>
${label(185, 262, 230, l, sub, accent)}`,

  drywall: ({ color = '#ece9df' }) => {
    let s = ''
    for (let i = 0; i < 5; i++) {
      const y = 430 - i * 34
      s += `<polygon points="110,${y} 470,${y} 470,${y + 26} 110,${y + 26}" fill="#cfc8b4"/>
<polygon points="470,${y} 530,${y - 34} 530,${y - 8} 470,${y + 26}" fill="#aaa38e"/>
<polygon points="110,${y} 470,${y} 530,${y - 34} 170,${y - 34}" fill="${color}"/>`
    }
    return s + `<text x="290" y="${430 - 4 * 34 - 8}" text-anchor="middle" font-family="Arial" font-weight="800" font-size="30" fill="#8a8470" opacity=".7" transform="skewX(-0)">ГИПСОКАРТОН</text>`
  },

  profile: () => {
    let s = ''
    for (let i = 0; i < 5; i++) {
      const o = i * 34
      s += `<g transform="rotate(-18 300 300) translate(0 ${o - 70})">
<rect x="40" y="200" width="520" height="26" rx="4" fill="url(#metal)"/>
<rect x="40" y="213" width="520" height="3" fill="#6b6f74" opacity=".7"/>
<rect x="40" y="200" width="520" height="5" fill="#fff" opacity=".6"/></g>`
    }
    return s
  },

  roll: ({ color = '#e6c24a' }) => `
<rect x="130" y="230" width="340" height="230" fill="${color}"/>
<rect x="130" y="230" width="340" height="230" fill="url(#shade)"/>
<ellipse cx="130" cy="345" rx="52" ry="115" fill="${color}"/>
<ellipse cx="130" cy="345" rx="52" ry="115" fill="#000" opacity=".12"/>
<ellipse cx="130" cy="345" rx="38" ry="84" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="3"/>
<ellipse cx="130" cy="345" rx="24" ry="52" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="3"/>
<ellipse cx="130" cy="345" rx="9" ry="20" fill="#1d1d20"/>
<ellipse cx="470" cy="345" rx="52" ry="115" fill="${color}"/>
<rect x="230" y="285" width="190" height="120" rx="10" fill="#fff" opacity=".92"/>
<text x="325" y="337" text-anchor="middle" font-family="Arial" font-weight="800" font-size="22" fill="#111">МИНВАТА</text>
<text x="325" y="372" text-anchor="middle" font-family="Arial" font-size="16" fill="#555">в рулонах</text>`,

  slab: ({ color = '#f4f4f2', label: l = '' }) => `
<polygon points="110,330 430,330 430,470 110,470" fill="${color}"/>
<polygon points="110,330 430,330 430,470 110,470" fill="url(#shade)"/>
<polygon points="430,330 520,280 520,420 430,470" fill="${color}"/>
<polygon points="430,330 520,280 520,420 430,470" fill="#000" opacity=".25"/>
<polygon points="110,330 200,280 520,280 430,330" fill="${color}"/>
<polygon points="110,330 200,280 520,280 430,330" fill="#fff" opacity=".35"/>
<g stroke="#000" stroke-opacity=".08" stroke-width="2">${Array.from({ length: 9 }, (_, i) => `<line x1="${135 + i * 35}" y1="340" x2="${135 + i * 35}" y2="462"/>`).join('')}</g>
<rect x="150" y="372" width="240" height="56" rx="8" fill="#111" opacity=".88"/>
<text x="270" y="409" text-anchor="middle" font-family="Arial" font-weight="800" font-size="${fit(l, 220, 30)}" fill="#d4af37">${esc(l)}</text>`,

  nails: () => {
    const pts = [
      [150, 440, -62], [200, 450, -40], [250, 455, -78], [300, 450, -20], [350, 455, -58], [400, 440, -35],
      [450, 430, -75], [190, 400, -50], [260, 410, -30], [330, 405, -68], [400, 395, -45], [220, 360, -72],
      [300, 365, -55], [380, 355, -28], [270, 320, -65],
    ]
    return pts
      .map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})">
<rect x="0" y="-3" width="190" height="6" rx="3" fill="url(#metal)" transform="rotate(90) scale(.95)" opacity="0"/>
<rect x="0" y="-3" width="190" height="6" rx="2" fill="#c9ccd0"/><rect x="0" y="-3" width="190" height="2" fill="#fff" opacity=".6"/>
<ellipse cx="-2" cy="0" rx="6" ry="14" fill="#9fa3a8"/></g>`)
      .join('')
  },

  screws: () => {
    const rows = [[170, 380, -40], [225, 395, -30], [285, 400, -50], [345, 395, -35], [405, 385, -45], [200, 330, -55], [270, 335, -38], [340, 325, -48], [400, 320, -32]]
    return rows
      .map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})">
<rect x="0" y="-5" width="150" height="10" rx="2" fill="#2c2c31"/>
${Array.from({ length: 13 }, (_, i) => `<line x1="${8 + i * 10}" y1="-6" x2="${14 + i * 10}" y2="6" stroke="#6a6a70" stroke-width="2"/>`).join('')}
<polygon points="150,-5 168,0 150,5" fill="#2c2c31"/>
<ellipse cx="-2" cy="0" rx="7" ry="16" fill="#3a3a40"/><line x1="-2" y1="-9" x2="-2" y2="9" stroke="#111" stroke-width="3"/></g>`)
      .join('')
  },

  helmets: () => {
    const cols = ['#f5f5f5', '#f2c230', '#2f6fd0', '#d63b2f', '#2f9e55', '#f07d1c']
    return cols
      .map((c, i) => {
        const x = 150 + (i % 3) * 150
        const y = 250 + Math.floor(i / 3) * 150
        return `<g transform="translate(${x} ${y})">
<path d="M-58 30 A58 58 0 0 1 58 30 Z" fill="${c}"/>
<path d="M-58 30 A58 58 0 0 1 58 30 Z" fill="url(#shade)"/>
<rect x="-9" y="-30" width="18" height="60" rx="6" fill="#000" opacity=".12"/>
<rect x="-70" y="26" width="140" height="14" rx="7" fill="${c}"/>
<rect x="-70" y="26" width="140" height="14" rx="7" fill="#000" opacity=".18"/>
<rect x="-24" y="42" width="48" height="6" rx="3" fill="#000" opacity=".25"/></g>`
      })
      .join('')
  },

  can: ({ color = '#e9a21c', label: l = '' }) => `
<rect x="215" y="150" width="170" height="320" rx="26" fill="${color}"/>
<rect x="215" y="150" width="170" height="320" rx="26" fill="url(#shade)"/>
<rect x="240" y="96" width="120" height="66" rx="14" fill="#2c2c31"/>
<rect x="268" y="60" width="64" height="44" rx="10" fill="#d4af37"/>
<rect x="215" y="250" width="170" height="150" fill="#fff"/>
<rect x="215" y="250" width="170" height="26" fill="#111"/>
<text x="300" y="338" text-anchor="middle" font-family="Arial" font-weight="800" font-size="${fit(l, 150, 24)}" fill="#111">${esc(l)}</text>
<text x="300" y="372" text-anchor="middle" font-family="Arial" font-size="15" fill="#555">строительная</text>`,
}

let count = 0
for (const p of SEED_PRODUCTS) {
  const fn = KINDS[p.art?.kind]
  if (!fn) throw new Error(`Нет шаблона для ${p.key}`)
  fs.writeFileSync(path.join(out, `${p.key}.svg`), wrap(fn(p.art)))
  count++
}

// Запасная картинка, если фото товара не загрузилось
fs.writeFileSync(
  path.join(out, 'placeholder.svg'),
  wrap(`<rect x="170" y="190" width="260" height="230" rx="14" fill="#2c2c31" stroke="#d4af37" stroke-width="4"/>
<polygon points="170,190 300,130 430,190" fill="#3a3a40" stroke="#d4af37" stroke-width="4"/>
<text x="300" y="320" text-anchor="middle" font-family="Arial" font-weight="800" font-size="26" fill="#d4af37">ФОТО</text>`),
)
console.log(`Готово: ${count} иллюстраций + placeholder`)
