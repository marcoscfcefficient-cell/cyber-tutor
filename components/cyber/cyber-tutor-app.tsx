'use client'

import { useState } from 'react'
import { X } from 'lucide-react'
import { AppProvider, useApp, type View } from './app-context'
import { LoginScreen } from './login-screen'
import { Sidebar } from './sidebar'
import { Topbar } from './topbar'
import { SupportDialog } from './support-dialog'
import { DashboardView } from './views/dashboard-view'
import { MyCoursesView } from './views/my-courses-view'
import { ClassroomView } from './views/classroom-view'
import { MaterialsView } from './views/materials-view'
import { CertificatesView } from './views/certificates-view'
import { CatalogView, StoreView } from './views/catalog-view'
import { NotificationsView, ProfileView } from './views/account-views'
import { SearchView } from './views/search-view'

const VIEWS: Record<View, () => React.JSX.Element | null> = {
  inicio: DashboardView,
  cursos: MyCoursesView,
  sala: ClassroomView,
  materiais: MaterialsView,
  certificados: CertificatesView,
  catalogo: CatalogView,
  loja: StoreView,
  notificacoes: NotificationsView,
  perfil: ProfileView,
}

function Shell() {
  const { user, view, globalQuery, supportOpen, setSupportOpen } = useApp()
  const [menuOpen, setMenuOpen] = useState(false)

  if (!user) return <LoginScreen />

  const Current = globalQuery.trim() ? SearchView : VIEWS[view]

  return (
    <div className="min-h-dvh">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 lg:block">
        <Sidebar />
      </aside>

      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" aria-label="Fechar menu" className="absolute inset-0 bg-navy/60 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-64 animate-in slide-in-from-left">
            <Sidebar onNavigate={() => setMenuOpen(false)} />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="absolute right-3 top-5 flex size-8 items-center justify-center rounded-full text-sidebar-foreground hover:bg-sidebar-accent"
              aria-label="Fechar menu"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>
      )}

      <div className="flex min-h-dvh flex-col lg:pl-60">
        <Topbar onOpenMenu={() => setMenuOpen(true)} />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-8 sm:py-8">
          <Current />
        </main>
      </div>

      <SupportDialog open={supportOpen} onClose={() => setSupportOpen(false)} />
    </div>
  )
}

export function CyberTutorApp() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  )
}
