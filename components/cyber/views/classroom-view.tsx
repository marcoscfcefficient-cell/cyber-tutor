'use client'

import { useState } from 'react'
import { ArrowLeft, Check, ChevronRight, Download, FileText, PlayCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { downloadPdf } from '@/lib/pdf'
import { useApp } from '../app-context'
import { ProgressBar } from '../course-card'

export function ClassroomView() {
  const { activeCourse: course, activeLessonId, completed, toggleLesson, progressOf, navigate } = useApp()
  const allLessons = course?.modules.flatMap((m) => m.lessons) ?? []
  const firstPending = allLessons.find((l) => !completed.has(l.id)) ?? allLessons[0]
  const [lessonId, setLessonId] = useState(activeLessonId ?? firstPending?.id)
  const [tab, setTab] = useState<'aulas' | 'materiais'>('aulas')

  if (!course) {
    return (
      <div className="flex flex-col items-start gap-4">
        <p>Nenhum curso selecionado.</p>
        <button type="button" onClick={() => navigate('cursos')} className="font-bold text-primary">
          Voltar para Meus cursos
        </button>
      </div>
    )
  }

  const lesson = allLessons.find((l) => l.id === lessonId) ?? allLessons[0]
  const index = allLessons.findIndex((l) => l.id === lesson?.id)
  const next = allLessons[index + 1]
  const progress = progressOf(course)
  const isDone = lesson ? completed.has(lesson.id) : false

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={() => navigate('cursos')}
          className="flex w-fit items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Meus cursos
        </button>
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-1">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">Sala de aula · {course.instructor}</p>
            <h1 className="text-2xl font-extrabold tracking-tight text-balance sm:text-3xl">{course.title}</h1>
          </div>
          <div className="flex w-full flex-col gap-1 md:w-72">
            <span className="text-xs font-semibold text-muted-foreground">
              {progress.done} de {progress.total} aulas concluídas
            </span>
            <ProgressBar pct={progress.pct} />
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="flex flex-col gap-4">
          <div className="overflow-hidden rounded-3xl border bg-navy">
            {lesson ? (
              <div className="relative aspect-video">
                <iframe
                  key={lesson.id}
                  src={`https://www.youtube-nocookie.com/embed/${lesson.youtubeId}?rel=0&modestbranding=1`}
                  title={lesson.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 size-full"
                />
              </div>
            ) : (
              <div className="flex aspect-video items-center justify-center text-navy-foreground">Aulas em breve.</div>
            )}
          </div>
          {lesson && (
            <div className="flex flex-col gap-4 rounded-3xl border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-1">
                <p className="text-xs font-semibold text-muted-foreground">
                  Aula {index + 1} de {allLessons.length} · {lesson.duration}
                </p>
                <h2 className="font-bold text-balance">{lesson.title}</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => toggleLesson(lesson.id)}
                  className={cn(
                    'flex h-11 items-center gap-2 rounded-2xl border px-4 text-sm font-bold transition-colors',
                    isDone ? 'border-petrol bg-petrol text-navy-foreground' : 'hover:bg-muted',
                  )}
                >
                  <Check className="size-4" /> {isDone ? 'Concluída' : 'Marcar como concluída'}
                </button>
                {next && (
                  <button
                    type="button"
                    onClick={() => {
                      if (!isDone) toggleLesson(lesson.id)
                      setLessonId(next.id)
                    }}
                    className="flex h-11 items-center gap-1.5 rounded-2xl bg-primary px-4 text-sm font-bold text-primary-foreground hover:opacity-90"
                  >
                    Próxima aula <ChevronRight className="size-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        <aside className="flex flex-col overflow-hidden rounded-3xl border bg-card xl:max-h-[calc(100dvh-10rem)]">
          <div role="tablist" aria-label="Conteúdo do curso" className="grid grid-cols-2 gap-1 border-b p-2">
            {(['aulas', 'materiais'] as const).map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={cn(
                  'h-10 rounded-xl text-sm font-bold transition-colors',
                  tab === t ? 'bg-navy text-navy-foreground dark:bg-petrol' : 'text-muted-foreground hover:bg-muted',
                )}
              >
                {t === 'aulas' ? 'Módulos e aulas' : `Materiais (${course.materials.length})`}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-3">
            {tab === 'aulas' ? (
              <div className="flex flex-col gap-4">
                {course.modules.map((module) => {
                  const done = module.lessons.filter((l) => completed.has(l.id)).length
                  return (
                    <div key={module.id} className="flex flex-col gap-1">
                      <div className="flex items-center justify-between gap-2 px-2 py-1">
                        <h3 className="text-sm font-extrabold">{module.title}</h3>
                        <span className="text-xs font-semibold text-muted-foreground tabular-nums">
                          {done}/{module.lessons.length}
                        </span>
                      </div>
                      <ul className="flex flex-col gap-1">
                        {module.lessons.map((l) => {
                          const checked = completed.has(l.id)
                          const current = l.id === lesson?.id
                          return (
                            <li
                              key={l.id}
                              className={cn('flex items-center gap-3 rounded-2xl p-2 transition-colors', current ? 'bg-accent' : 'hover:bg-muted')}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleLesson(l.id)}
                                aria-label={`Marcar "${l.title}" como concluída`}
                                className="size-5 shrink-0 cursor-pointer rounded accent-primary"
                              />
                              <button type="button" onClick={() => setLessonId(l.id)} className="flex min-w-0 flex-1 items-center gap-2 text-left">
                                <PlayCircle className={cn('size-4 shrink-0', current ? 'text-primary' : 'text-muted-foreground')} />
                                <span className={cn('flex-1 text-sm leading-snug', current && 'font-bold', checked && !current && 'text-muted-foreground')}>
                                  {l.title}
                                </span>
                                <span className="text-xs text-muted-foreground tabular-nums">{l.duration}</span>
                              </button>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  )
                })}
              </div>
            ) : (
              <ul className="flex flex-col gap-2">
                {course.materials.map((m) => (
                  <li key={m.id} className="flex items-center gap-3 rounded-2xl border p-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <FileText className="size-5" />
                    </span>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <span className="text-sm font-semibold leading-snug">{m.title}</span>
                      <span className="text-xs text-muted-foreground">
                        PDF · {m.pages} páginas · {m.size}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        downloadPdf(`${m.id}.pdf`, m.title, [
                          `Curso: ${course.title}`,
                          `Instrutor: ${course.instructor}`,
                          '',
                          'Material complementar da plataforma Cyber Tutor.',
                          'Este arquivo e uma amostra gerada para demonstracao.',
                        ])
                      }
                      className="flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors hover:bg-primary hover:text-primary-foreground"
                      aria-label={`Baixar ${m.title}`}
                    >
                      <Download className="size-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}
