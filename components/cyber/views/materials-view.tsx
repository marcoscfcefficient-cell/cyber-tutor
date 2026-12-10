'use client'

import { Download, FileText } from 'lucide-react'
import { downloadPdf } from '@/lib/pdf'
import { useApp } from '../app-context'
import { PageHeading } from './page-heading'

export function MaterialsView() {
  const { enrolledCourses } = useApp()

  return (
    <div className="flex flex-col gap-8">
      <PageHeading eyebrow="Biblioteca de apoio" title="Materiais" description="Apostilas, checklists e guias em PDF dos cursos liberados para você." />
      <div className="flex flex-col gap-6">
        {enrolledCourses
          .filter((c) => c.materials.length > 0)
          .map((course) => (
            <section key={course.id} className="flex flex-col gap-3 rounded-3xl border bg-card p-5 sm:p-6">
              <h2 className="font-extrabold text-balance">{course.title}</h2>
              <ul className="grid gap-3 md:grid-cols-2">
                {course.materials.map((m) => (
                  <li key={m.id} className="flex items-center gap-3 rounded-2xl border bg-background p-3">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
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
                      onClick={() => downloadPdf(`${m.id}.pdf`, m.title, [`Curso: ${course.title}`, `Instrutor: ${course.instructor}`, '', 'Material complementar da plataforma Cyber Tutor.'])}
                      className="flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-bold transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      <Download className="size-4" /> <span className="hidden sm:inline">Baixar</span>
                      <span className="sr-only sm:hidden">Baixar {m.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
      </div>
    </div>
  )
}
