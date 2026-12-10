'use client'

import { Award, Bell, BookOpen, FileText, Home, LayoutGrid, LogOut, Shirt, User } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useApp, type View } from './app-context'
import { Logo } from './logo'

type Item = { view: View; label: string; icon: typeof Home }

const STUDY: Item[] = [
  { view: 'inicio', label: 'Início', icon: Home },
  { view: 'cursos', label: 'Meus cursos', icon: BookOpen },
  { view: 'materiais', label: 'Materiais', icon: FileText },
  { view: 'certificados', label: 'Certificados', icon: Award },
]

const ACCOUNT: Item[] = [
  { view: 'loja', label: 'Produtos / Loja', icon: Shirt },
  { view: 'catalogo', label: 'Catálogo', icon: LayoutGrid },
  { view: 'notificacoes', label: 'Notificações', icon: Bell },
  { view: 'perfil', label: 'Meu perfil', icon: User },
]

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { view, navigate, logout, notifications, setSupportOpen } = useApp()
  const unread = notifications.filter((n) => !n.read).length
  const current = view === 'sala' ? 'cursos' : view

  const renderItem = (item: Item) => {
    const active = current === item.view
    const Icon = item.icon
    return (
      <li key={item.view}>
        <button
          type="button"
          onClick={() => {
            navigate(item.view)
            onNavigate?.()
          }}
          aria-current={active ? 'page' : undefined}
          className={cn(
            'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors',
            active
              ? 'bg-sidebar-primary text-sidebar-primary-foreground'
              : item.view === 'loja'
                ? 'text-sidebar-highlight hover:bg-sidebar-accent'
                : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
          )}
        >
          <Icon className="size-4.5 shrink-0" />
          <span className="flex-1 text-left">{item.label}</span>
          {item.view === 'notificacoes' && unread > 0 && (
            <span className="flex size-5 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
              {unread}
            </span>
          )}
        </button>
      </li>
    )
  }

  return (
    <div className="flex h-full flex-col gap-6 bg-sidebar px-4 py-6">
      <Logo tone="light" className="px-2" />
      <nav aria-label="Navegação principal" className="flex flex-1 flex-col gap-6 overflow-y-auto">
        <div className="flex flex-col gap-2">
          <p className="px-3 text-[11px] font-bold uppercase tracking-widest text-sidebar-foreground/60">Estudo</p>
          <ul className="flex flex-col gap-1">{STUDY.map(renderItem)}</ul>
        </div>
        <div className="flex flex-col gap-2">
          <p className="px-3 text-[11px] font-bold uppercase tracking-widest text-sidebar-foreground/60">Conta</p>
          <ul className="flex flex-col gap-1">
            {ACCOUNT.map(renderItem)}
            <li>
              <button
                type="button"
                onClick={logout}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              >
                <LogOut className="size-4.5 shrink-0" />
                Sair da conta
              </button>
            </li>
          </ul>
        </div>
      </nav>
      <div className="flex flex-col gap-3 rounded-2xl border border-sidebar-border bg-sidebar p-4">
        <p className="text-sm font-bold text-sidebar-accent-foreground">Precisa de ajuda?</p>
        <p className="text-xs leading-relaxed text-sidebar-foreground">
          A equipe responde dúvidas de acesso e conteúdo pelo suporte.
        </p>
        <button
          type="button"
          onClick={() => setSupportOpen(true)}
          className="h-10 rounded-xl border border-sidebar-foreground/40 text-sm font-bold text-sidebar-accent-foreground transition-colors hover:bg-sidebar-primary"
        >
          Abrir suporte
        </button>
      </div>
    </div>
  )
}
