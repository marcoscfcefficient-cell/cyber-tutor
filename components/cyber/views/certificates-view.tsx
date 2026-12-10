'use client'

import { useState } from 'react'
import { Award, Lock, Printer } from 'lucide-react'
import { STUDENT, certificateCode, type Course } from '@/lib/data'
import { useApp } from '../app-context'
import { Modal } from '../modal'
import { ProgressBar } from '../course-card'
import { PageHeading } from './page-heading'

export function CertificatesView() {
  const { enrolledCourses, progressOf, user, openCourse } = useApp()
  const [selected, setSelected] = useState<Course | null>(null)
  const done = enrolledCourses.filter((c) => progressOf(c).status === 'concluido')
  const pending = enrolledCourses.filter((c) => progressOf(c).status !== 'concluido')
  const name = user?.name ?? ''

  return (
    <div className="flex flex-col gap-8">
      <PageHeading eyebrow="Conquistas" title="Certificados" description="Conclua 100% das aulas de um curso para liberar o certificado com código de validação." />

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-extrabold">Disponíveis ({done.length})</h2>
        {done.length === 0 && <p className="text-sm text-muted-foreground">Você ainda não concluiu nenhum curso.</p>}
        <div className="grid gap-4 md:grid-cols-2">
          {done.map((course) => (
            <article key={course.id} className="flex flex-col gap-4 rounded-3xl border bg-card p-5">
              <div className="flex items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-navy-foreground">
                  <Award className="size-6" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-bold leading-snug text-balance">{course.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {course.hours} horas · código <span className="font-mono font-semibold">{certificateCode(course.id, STUDENT.username)}</span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelected(course)}
                className="flex h-11 items-center justify-center gap-2 rounded-2xl bg-primary text-sm font-bold text-primary-foreground hover:opacity-90"
              >
                <Printer className="size-4" /> Visualizar / imprimir
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-extrabold">Em progresso</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {pending.map((course) => {
            const p = progressOf(course)
            return (
              <article key={course.id} className="flex flex-col gap-3 rounded-3xl border border-dashed bg-card p-5">
                <div className="flex items-start gap-3">
                  <Lock className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
                  <h3 className="font-bold leading-snug text-balance">{course.title}</h3>
                </div>
                <ProgressBar pct={p.pct} />
                <button type="button" onClick={() => openCourse(course.id)} className="w-fit text-sm font-bold text-primary hover:underline underline-offset-4">
                  Continuar curso ({p.total - p.done} aulas restantes)
                </button>
              </article>
            )
          })}
        </div>
      </section>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Certificado de conclusão" className="max-w-3xl">
        {selected && (
          <>
            <div className="print-area certificate-sheet flex flex-col items-center gap-5 rounded-2xl border-8 border-double border-navy bg-card p-6 text-center text-card-foreground sm:p-10">
              <p className="text-sm font-extrabold">📱 Cyber Tutor 🎓</p>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Certificado de conclusão</p>
              <p className="text-sm text-muted-foreground">Certificamos que</p>
              <p className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">{name}</p>
              <p className="max-w-lg text-sm leading-relaxed text-muted-foreground text-pretty">
                concluiu com aproveitamento o curso <strong className="text-foreground">{selected.title}</strong>, com carga horária de{' '}
                <strong className="text-foreground">{selected.hours} horas</strong>, ministrado por {selected.instructor}.
              </p>
              <div className="grid w-full grid-cols-2 gap-4 border-t pt-5 text-left text-xs">
                <div className="flex flex-col gap-1">
                  <span className="text-muted-foreground">Emitido em</span>
                  <span className="font-bold">09 de dezembro de 2026</span>
                </div>
                <div className="flex flex-col gap-1 text-right">
                  <span className="text-muted-foreground">Código de validação</span>
                  <span className="font-mono font-bold">{certificateCode(selected.id, STUDENT.username)}</span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-primary text-sm font-bold text-primary-foreground hover:opacity-90"
            >
              <Printer className="size-4" /> Imprimir ou salvar em PDF
            </button>
          </>
        )}
      </Modal>
    </div>
  )
}
