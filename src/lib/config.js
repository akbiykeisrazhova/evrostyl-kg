export const COMPANY = {
  name: 'EVROSTYL KG',
  phone: '0707120198',
  phoneDisplay: '0707 120 198',
  phoneIntl: '996707120198', // для WhatsApp: код Кыргызстана 996 + номер без нуля
  instagram: 'https://www.instagram.com/evrostylkg/',
  instagramHandle: '@evrostylkg',
  address: '', // можно вписать адрес склада — тогда он появится в «Контактах» и в подвале
}

// Пароль админки ТОЛЬКО для демо-режима (когда Supabase ещё не подключён).
// Когда подключён Supabase — вход идёт по e-mail и паролю из Supabase Auth.
export const DEMO_ADMIN_PASSWORD = 'admin123'
