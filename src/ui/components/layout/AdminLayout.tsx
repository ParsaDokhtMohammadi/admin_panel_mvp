import { useState } from 'react'
import { Outlet } from 'react-router'
import { Sidebar } from './Sidebar'
import { TopNav } from './TopNav'
import { Footer } from './Footer'
import { PageTransition } from '../common/PageTransition'

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--bg-base)]">
      <Sidebar mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <TopNav onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 overflow-y-auto">
          <div className="p-5 md:p-8">
            <PageTransition>
              <Outlet />
            </PageTransition>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  )
}
