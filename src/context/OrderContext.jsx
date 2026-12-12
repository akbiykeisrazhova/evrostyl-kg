import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import OrderModal from '../components/OrderModal'

const OrderCtx = createContext(null)

export function OrderProvider({ children }) {
  const [state, setState] = useState({ open: false, initial: null })

  // openOrder({ product, quantity }) — оба поля необязательны
  const openOrder = useCallback((opts = {}) => {
    const { product, quantity } = opts
    setState({
      open: true,
      initial: {
        product_id: product?.id || null,
        product_name: product?.name || '',
        quantity: quantity || '',
        unit: product?.unit || '',
        min_order: product?.min_order || '',
        key: Date.now(),
      },
    })
  }, [])

  const close = useCallback(() => setState((s) => ({ ...s, open: false })), [])

  const value = useMemo(() => ({ openOrder }), [openOrder])

  return (
    <OrderCtx.Provider value={value}>
      {children}
      {state.open && <OrderModal initial={state.initial} onClose={close} />}
    </OrderCtx.Provider>
  )
}

export function useOrder() {
  const ctx = useContext(OrderCtx)
  if (!ctx) throw new Error('useOrder must be used inside OrderProvider')
  return ctx
}
