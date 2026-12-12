import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { DataProvider } from './context/DataContext'
import { OrderProvider } from './context/OrderContext'
import Header from './components/Header'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import ScrollToTop from './components/ScrollToTop'
import ErrorBoundary from './components/ErrorBoundary'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import ProductPage from './pages/ProductPage'
import Promo from './pages/Promo'
import About from './pages/About'
import Contacts from './pages/Contacts'
import NotFound from './pages/NotFound'

// Админка грузится отдельным файлом — обычным посетителям она не мешает скорости
const Admin = lazy(() => import('./pages/Admin'))

function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-gold/30 border-t-gold" />
    </div>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <DataProvider>
        <OrderProvider>
          <ScrollToTop />
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/catalog" element={<Catalog />} />
                  <Route path="/catalog/:slug" element={<Catalog />} />
                  <Route path="/product/:id" element={<ProductPage />} />
                  <Route path="/promo" element={<Promo />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contacts" element={<Contacts />} />
                  <Route path="/admin" element={<Admin />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
          </div>
          <WhatsAppButton />
        </OrderProvider>
      </DataProvider>
    </ErrorBoundary>
  )
}
