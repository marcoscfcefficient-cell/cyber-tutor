'use client'

import Image from 'next/image'
import { Clock, PlayCircle } from 'lucide-react'
import type { Course } from '@/lib/data'
import { cn } from '@/lib/utils'
import { useApp, type CourseStatus } from './app-context'

export const STATUS_LABEL: Record<CourseStatus, string> = {
  'em-andamento': 'Em andamento',
  concluido: 'Concluído',
  'nao-iniciado': 'Não iniciado',
}

export function StatusTag({ status, className }: { status: CourseStatus; className?: string }) {
  return (
    <span
      className={cn(
        'rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider',
        status === 'em-andamento' && 'bg-card text-foreground',
        status === 'concluido' && 'bg-petrol text-navy-foreground',
        status === 'nao-iniciado' && 'bg-navy text-navy-foreground',
        className,
      )}
    >
      {STATUS_LABEL[status]}
    </span>
  )
}

export function CourseCard({ course }: { course: Course }) {
  const { progressOf, openCourse } = useApp()
  const progress = progressOf(course)

  return (
    <button
      type="button"
      onClick={() => openCourse(course.id)}
      className="group flex flex-col overflow-hidden rounded-3xl border bg-card text-left transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div className="relative aspect-video overflow-hidden">
        <Image src={course.cover} alt="" fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw" />
        <StatusTag status={progress.status} className="absolute left-3 top-3 shadow" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-bold leading-snug text-balance">{course.title}</h3>
        <div className="mt-auto flex items-center gap-4 text-xs font-medium text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <PlayCircle className="size-4" /> {progress.total} aulas
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="size-4" /> {course.hours} horas
          </span>
        </div>
        <ProgressBar pct={progress.pct} />
      </div>
    </button>
  )
}

export function ProgressBar({ pct, label = true }: { pct: number; label?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="h-2 flex-1 overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progresso do curso"
      >
        <div className="h-full rounded-full bg-success transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
      {label && <span className="w-10 text-right text-xs font-bold tabular-nums">{pct}%</span>}
    </div>
  )
}
