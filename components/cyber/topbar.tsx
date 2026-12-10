'use client'

import { Bell, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { useApp } from './app-context'

const dateFormatter = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

export function Topbar({ onOpenMenu }: { onOpenMenu: () => void }) {
  const { theme, toggleTheme, notifications, navigate, globalQuery, setGlobalQuery } = useApp()
  const unread = notifications.filter((n) => !n.read).length
  const formatted = dateFormatter.format(new Date())
  const today = formatted.charAt(0).toUpperCase() + formatted.slice(1)

  return (
    <header className="sticky top-0 z-30 flex flex-wrap items-center gap-3 border-b bg-background/85 px-4 py-3 backdrop-blur-md sm:px-8 md:flex-nowrap md:gap-6">
      <button
        type="button"
        onClick={onOpenMenu}
        className="flex size-10 items-center justify-center rounded-full border bg-card lg:hidden"
        aria-label="Abrir menu"
      >
        <Menu className="size-5" />
      </button>
      <div className="flex min-w-0 flex-1 flex-col md:flex-none">
        <span className="text-sm font-bold">Área do aluno</span>
        <span className="truncate text-xs text-muted-foreground" suppressHydrationWarning>
          {today}
        </span>
      </div>

      <div className="order-last w-full md:order-none md:mx-auto md:max-w-xl md:flex-1">
        <label htmlFor="global-search" className="sr-only">
          Buscar cursos, aulas, vídeos e PDFs
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            id="global-search"
            type="search"
            value={globalQuery}
            onChange={(e) => setGlobalQuery(e.target.value)}
            placeholder="Buscar cursos, aulas, vídeos e PDFs"
            className="h-11 w-full rounded-full border bg-card pl-11 pr-10 text-sm outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/30 [&::-webkit-search-cancel-button]:hidden"
          />
          {globalQuery && (
            <button
              type="button"
              onClick={() => setGlobalQuery('')}
              className="absolute right-2 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted"
              aria-label="Limpar busca"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => navigate('notificacoes')}
          className="relative flex size-10 items-center justify-center rounded-full border bg-card transition-colors hover:bg-muted"
          aria-label={`Notificações${unread ? ` (${unread} não lidas)` : ''}`}
        >
          <Bell className="size-4.5" />
          {unread > 0 && <span className="absolute right-2 top-2 size-2 rounded-full bg-primary ring-2 ring-card" />}
        </button>
        <button
          type="button"
          onClick={toggleTheme}
          className="flex size-10 items-center justify-center rounded-full border bg-card transition-colors hover:bg-muted"
          aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
        >
          {theme === 'dark' ? <Sun className="size-4.5" /> : <Moon className="size-4.5" />}
        </button>
      </div>
    </header>
  )
}
