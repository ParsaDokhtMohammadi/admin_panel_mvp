import { useEffect } from 'react'
import { Route, Routes } from 'react-router'
import { lazy, Suspense } from 'react'
import { seedDataIfEmpty } from './utils/seedData'
import AdminLayout from './ui/components/layout/AdminLayout'

const DashboardPage = lazy(() => import('./ui/modules/Dashboard/DashboardPage'))
const OrdersPage = lazy(() => import('./ui/modules/Orders/OrdersPage'))
const CustomersPage = lazy(() => import('./ui/modules/Customers/CustomersPage'))
const ProductsPage = lazy(() => import('./ui/modules/Products/ProductsPage'))
const AnalyticsPage = lazy(() => import('./ui/modules/Analytics/AnalyticsPage'))
const SettingsPage = lazy(() => import('./ui/modules/Settings/SettingsPage'))

function App() {
  useEffect(() => {
    seedDataIfEmpty()
  }, [])

  return (
    <Suspense fallback={<div className="flex h-screen items-center justify-center text-[var(--text-secondary)]">Loading...</div>}>
      <Routes>
        <Route element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="customers" element={<CustomersPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default App
