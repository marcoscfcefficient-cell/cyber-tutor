'use client'

import { BookOpen, FileText, PlayCircle, SearchX } from 'lucide-react'
import { COURSES, ENROLLED_IDS } from '@/lib/data'
import { useApp } from '../app-context'

export function SearchView() {
  const { globalQuery, openCourse, navigate } = useApp()
  const q = globalQuery.trim().toLowerCase()
  const enrolled = COURSES.filter((c) => ENROLLED_IDS.includes(c.id))

  const courses = COURSES.filter((c) => c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q))
  const lessons = enrolled.flatMap((c) =>
    c.modules.flatMap((m) => m.lessons.filter((l) => l.title.toLowerCase().includes(q)).map((l) => ({ lesson: l, course: c }))),
  )
  const materials = enrolled.flatMap((c) => c.materials.filter((m) => m.title.toLowerCase().includes(q)).map((m) => ({ material: m, course: c })))
  const total = courses.length + lessons.length + materials.length

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <p className="text-xs font-bold uppercase tracking-widest text-primary">Busca</p>
        <h1 className="text-2xl font-extrabold tracking-tight">
          {total} resultado{total === 1 ? '' : 's'} para &ldquo;{globalQuery}&rdquo;
        </h1>
      </div>

      {total === 0 && (
        <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed bg-card p-12 text-center">
          <SearchX className="size-8 text-muted-foreground" />
          <p className="font-bold">Nada encontrado</p>
          <p className="text-sm text-muted-foreground">Tente termos como &ldquo;Python&rdquo;, &ldquo;LGPD&rdquo; ou &ldquo;firewall&rdquo;.</p>
        </div>
      )}

      {courses.length > 0 && (
        <ResultGroup title="Cursos">
          {courses.map((c) => (
            <ResultItem
              key={c.id}
              icon={<BookOpen className="size-4" />}
              title={c.title}
              meta={`${c.category} · ${c.hours} horas${ENROLLED_IDS.includes(c.id) ? ' · matriculado' : ''}`}
              onClick={() => (ENROLLED_IDS.includes(c.id) ? openCourse(c.id) : navigate('catalogo'))}
            />
          ))}
        </ResultGroup>
      )}
      {lessons.length > 0 && (
        <ResultGroup title="Aulas e vídeos">
          {lessons.map(({ lesson, course }) => (
            <ResultItem key={lesson.id} icon={<PlayCircle className="size-4" />} title={lesson.title} meta={`${course.title} · ${lesson.duration}`} onClick={() => openCourse(course.id, lesson.id)} />
          ))}
        </ResultGroup>
      )}
      {materials.length > 0 && (
        <ResultGroup title="PDFs">
          {materials.map(({ material, course }) => (
            <ResultItem key={material.id} icon={<FileText className="size-4" />} title={material.title} meta={`${course.title} · ${material.pages} páginas`} onClick={() => navigate('materiais')} />
          ))}
        </ResultGroup>
      )}
    </div>
  )
}

function ResultGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-sm font-extrabold uppercase tracking-wider text-muted-foreground">{title}</h2>
      <ul className="flex flex-col gap-2">{children}</ul>
    </section>
  )
}

function ResultItem({ icon, title, meta, onClick }: { icon: React.ReactNode; title: string; meta: string; onClick: () => void }) {
  return (
    <li>
      <button type="button" onClick={onClick} className="flex w-full items-center gap-3 rounded-2xl border bg-card p-4 text-left transition-colors hover:bg-muted">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">{icon}</span>
        <span className="flex min-w-0 flex-col">
          <span className="text-sm font-bold">{title}</span>
          <span className="text-xs text-muted-foreground">{meta}</span>
        </span>
      </button>
    </li>
  )
}
