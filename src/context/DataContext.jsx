import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { fetchCatalog } from '../lib/api'

const DataCtx = createContext(null)

export function DataProvider({ children }) {
  const [state, setState] = useState({ categories: [], products: [], loading: true, error: null })

  const load = useCallback(async (silent = false) => {
    if (!silent) setState((s) => ({ ...s, loading: true, error: null }))
    try {
      const d = await fetchCatalog()
      setState({ categories: d.categories, products: d.products, loading: false, error: null })
    } catch (e) {
      console.error(e)
      setState((s) => ({
        ...s,
        loading: false,
        error: silent && s.products.length ? null : 'Не удалось загрузить каталог. Проверьте интернет и попробуйте ещё раз.',
      }))
    }
  }, [])

  useEffect(() => {
    load()
    // Обновляем данные, когда пользователь возвращается на вкладку
    const onVisible = () => {
      if (document.visibilityState === 'visible') load(true)
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => document.removeEventListener('visibilitychange', onVisible)
  }, [load])

  const value = useMemo(
    () => ({
      ...state,
      visibleProducts: state.products.filter((p) => p.is_active !== false),
      reload: load,
    }),
    [state, load],
  )

  return <DataCtx.Provider value={value}>{children}</DataCtx.Provider>
}

export function useData() {
  const ctx = useContext(DataCtx)
  if (!ctx) throw new Error('useData must be used inside DataProvider')
  return ctx
}
