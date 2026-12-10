'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Clock, PlayCircle, Search, SearchX } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useApp, type CourseStatus } from '../app-context'
import { ProgressBar, StatusTag } from '../course-card'

const FILTERS: { value: 'todos' | CourseStatus; label: string }[] = [
  { value: 'todos', label: 'Todos' },
  { value: 'em-andamento', label: 'Em andamento' },
  { value: 'concluido', label: 'Concluídos' },
  { value: 'nao-iniciado', label: 'Não iniciados' },
]

export function MyCoursesView() {
  const { enrolledCourses, progressOf, openCourse } = useApp()
  const [filter, setFilter] = useState<'todos' | CourseStatus>('todos')
  const [query, setQuery] = useState('')

  const visible = enrolledCourses.filter((course) => {
    const matchesFilter = filter === 'todos' || progressOf(course).status === filter
    const matchesQuery = course.title.toLowerCase().includes(query.trim().toLowerCase())
    return matchesFilter && matchesQuery
  })

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <div className="flex flex-col gap-2">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-petrol dark:text-sidebar-highlight">Biblioteca pessoal</p>
        <h1 className="font-display text-5xl font-bold leading-none tracking-tight">Meus cursos</h1>
        <p className="text-sm leading-relaxed text-muted-foreground">Acompanhe o progresso dos cursos liberados na sua conta.</p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Filtrar cursos" className="flex gap-2 overflow-x-auto pb-1">
          {FILTERS.map((f) => {
            const count = f.value === 'todos' ? enrolledCourses.length : enrolledCourses.filter((c) => progressOf(c).status === f.value).length
            return (
              <button
                key={f.value}
                type="button"
                role="tab"
                aria-selected={filter === f.value}
                onClick={() => setFilter(f.value)}
                className={cn(
                  'shrink-0 rounded-lg border px-3 py-2 text-xs font-bold transition-colors',
                  filter === f.value ? 'border-navy bg-navy text-navy-foreground dark:border-petrol dark:bg-petrol' : 'bg-card hover:bg-muted',
                )}
              >
                {f.label} <span className="sr-only">({count})</span>
              </button>
            )
          })}
        </div>
        <div className="relative sm:w-64">
          <label htmlFor="local-search" className="sr-only">
            Buscar nos meus cursos
          </label>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            id="local-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar nos meus cursos"
            className="h-10 w-full rounded-lg border bg-card pl-9 pr-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
          />
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed bg-card p-12 text-center">
          <SearchX className="size-8 text-muted-foreground" />
          <p className="font-bold">Nenhum curso encontrado</p>
          <p className="text-sm text-muted-foreground">Tente outro filtro ou termo de busca.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {visible.map((course) => {
            const progress = progressOf(course)
            return (
              <article key={course.id} className="flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm">
                <div className="relative aspect-video">
                  <Image src={course.cover} alt="" fill className="object-cover" sizes="(min-width: 768px) 48rem, 100vw" />
                  <span className="absolute left-3 top-3 rounded-full bg-card px-2.5 py-1 text-[11px] font-bold text-foreground shadow">
                    {course.hours} horas
                  </span>
                  <StatusTag status={progress.status} className="absolute right-3 top-3 shadow" />
                </div>
                <div className="flex flex-col gap-3 p-5">
                  <h2 className="text-lg font-extrabold leading-snug text-balance">{course.title}</h2>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <PlayCircle className="size-4" /> {progress.total} aulas
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="size-4" /> {course.hours}h
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-muted-foreground">Progresso do curso</span>
                    <ProgressBar pct={progress.pct} />
                  </div>
                  <button
                    type="button"
                    onClick={() => openCourse(course.id)}
                    className="h-10 w-fit rounded-lg bg-primary px-5 text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    {progress.status === 'nao-iniciado' ? 'Começar curso' : 'Acessar curso'}
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
