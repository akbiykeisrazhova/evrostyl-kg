import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

// Если переменные окружения не заданы — сайт работает в демо-режиме (данные в браузере).
export const hasSupabase = Boolean(url && key && /^https?:\/\//.test(url))

export const supabase = hasSupabase ? createClient(url, key) : null
