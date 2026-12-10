'use client'

import { useState } from 'react'
import { Bell, CheckCheck, CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { STUDENT } from '@/lib/data'
import { useApp } from '../app-context'
import { PageHeading } from './page-heading'

export function NotificationsView() {
  const { notifications, markNotificationRead, markAllRead } = useApp()
  const unread = notifications.filter((n) => !n.read).length

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <PageHeading eyebrow="Avisos" title="Notificações" description={unread ? `Você tem ${unread} notificação(ões) não lida(s).` : 'Tudo em dia por aqui.'} />
        {unread > 0 && (
          <button type="button" onClick={markAllRead} className="flex h-10 w-fit items-center gap-2 rounded-full border bg-card px-4 text-sm font-bold hover:bg-muted">
            <CheckCheck className="size-4" /> Marcar todas como lidas
          </button>
        )}
      </div>
      <ul className="flex flex-col gap-3">
        {notifications.map((n) => (
          <li key={n.id}>
            <button
              type="button"
              onClick={() => markNotificationRead(n.id)}
              className={cn('flex w-full items-start gap-4 rounded-3xl border p-5 text-left transition-colors', n.read ? 'bg-card' : 'border-petrol/40 bg-accent')}
            >
              <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-full', n.read ? 'bg-muted text-muted-foreground' : 'bg-primary text-primary-foreground')}>
                <Bell className="size-4.5" />
              </span>
              <div className="flex flex-1 flex-col gap-1">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-bold">{n.title}</p>
                  <span className="shrink-0 text-xs text-muted-foreground">{n.time}</span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{n.body}</p>
                {!n.read && <span className="text-xs font-bold text-primary">Nova · clique para marcar como lida</span>}
              </div>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function ProfileView() {
  const { user, updateUser, enrolledCourses, progressOf } = useApp()
  const [saved, setSaved] = useState(false)
  if (!user) return null
  const initials = user.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()
  const completedCount = enrolledCourses.filter((c) => progressOf(c).status === 'concluido').length

  return (
    <div className="flex flex-col gap-8">
      <PageHeading eyebrow="Conta" title="Meu perfil" description="Mantenha seus dados atualizados. O nome informado aqui aparece nos certificados." />
      <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
        <div className="flex flex-col items-center gap-3 rounded-3xl bg-navy p-8 text-center text-navy-foreground">
          <span className="flex size-20 items-center justify-center rounded-full bg-petrol text-2xl font-extrabold">{initials}</span>
          <p className="text-lg font-extrabold">{user.name}</p>
          <p className="text-sm text-sidebar-foreground">Aluno desde {STUDENT.memberSince}</p>
          <dl className="mt-2 grid w-full grid-cols-2 gap-3 border-t border-sidebar-border pt-4">
            <div>
              <dt className="text-xs text-sidebar-foreground">Cursos</dt>
              <dd className="text-xl font-extrabold">{enrolledCourses.length}</dd>
            </div>
            <div>
              <dt className="text-xs text-sidebar-foreground">Concluídos</dt>
              <dd className="text-xl font-extrabold">{completedCount}</dd>
            </div>
          </dl>
        </div>
        <form
          className="grid gap-4 rounded-3xl border bg-card p-6 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault()
            const data = new FormData(e.currentTarget)
            updateUser({
              name: String(data.get('name') || user.name).trim().slice(0, 80),
              email: String(data.get('email') || user.email).trim().slice(0, 120),
              phone: String(data.get('phone') || '').trim().slice(0, 20),
              city: String(data.get('city') || '').trim().slice(0, 60),
            })
            setSaved(true)
            setTimeout(() => setSaved(false), 2500)
          }}
        >
          {[
            { name: 'name', label: 'Nome completo', value: user.name, type: 'text' },
            { name: 'email', label: 'E-mail', value: user.email, type: 'email' },
            { name: 'phone', label: 'Telefone', value: user.phone, type: 'tel' },
            { name: 'city', label: 'Cidade', value: user.city, type: 'text' },
          ].map((f) => (
            <div key={f.name} className="flex flex-col gap-2">
              <label htmlFor={`profile-${f.name}`} className="text-sm font-semibold">
                {f.label}
              </label>
              <input
                id={`profile-${f.name}`}
                name={f.name}
                type={f.type}
                defaultValue={f.value}
                required={f.name === 'name' || f.name === 'email'}
                className="h-12 rounded-2xl border bg-background px-4 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
              />
            </div>
          ))}
          <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
            <button type="submit" className="h-12 rounded-2xl bg-primary px-6 text-sm font-bold text-primary-foreground hover:opacity-90">
              Salvar alterações
            </button>
            {saved && (
              <span role="status" className="flex items-center gap-1.5 text-sm font-semibold text-petrol dark:text-foreground">
                <CheckCircle2 className="size-4" /> Dados atualizados
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
