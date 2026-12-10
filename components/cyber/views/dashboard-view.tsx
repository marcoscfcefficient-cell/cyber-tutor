'use client'

import Image from 'next/image'
import { ArrowRight, Compass, GraduationCap, PlayCircle } from 'lucide-react'
import { useApp } from '../app-context'
import { CourseCard } from '../course-card'
import { PRODUCTS } from '@/lib/data'

export function DashboardView() {
  const { user, enrolledCourses, navigate, progressOf } = useApp()
  const firstName = user?.name.split(' ')[0] ?? 'aluno'
  const kit = PRODUCTS[0]
  const featured = [...enrolledCourses].sort((a, b) => {
    const order = { 'em-andamento': 0, 'nao-iniciado': 1, concluido: 2 }
    return order[progressOf(a).status] - order[progressOf(b).status]
  })

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
      <button
        type="button"
        onClick={() => navigate('loja')}
        className="group flex items-center gap-4 rounded-3xl border bg-card p-3 pr-5 text-left transition hover:shadow-md"
      >
        <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-muted sm:size-20">
          <Image src={kit.image} alt="" fill className="object-cover" sizes="80px" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="font-bold">{kit.name}</p>
          <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
            Garanta o seu ou acompanhe a entrega do produto que você já comprou.
          </p>
        </div>
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          <ArrowRight className="size-4" />
          <span className="sr-only">Ver loja</span>
        </span>
      </button>

      <section className="flex flex-col gap-6 rounded-3xl bg-navy p-6 text-navy-foreground sm:p-10 dark:border dark:border-sidebar-border">
        <span className="flex w-fit items-center gap-2 rounded-full bg-petrol px-4 py-1.5 text-xs font-bold uppercase tracking-wider">
          <GraduationCap className="size-4" /> Área de Formação
        </span>
        <div className="flex flex-col gap-3">
          <h1 className="font-display text-5xl font-bold leading-none tracking-tight text-balance sm:text-6xl">
            Olá, <span className="uppercase">{firstName}</span>.
          </h1>
          <p className="max-w-xl leading-relaxed text-sidebar-foreground text-pretty">
            Continue de onde parou. Suas aulas, materiais e certificados estão reunidos aqui para você estudar quando e onde quiser.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => navigate('cursos')}
            className="flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <PlayCircle className="size-4" /> Meus Cursos ({enrolledCourses.length})
          </button>
          <button
            type="button"
            onClick={() => navigate('catalogo')}
            className="flex h-11 items-center gap-2 rounded-xl border border-sidebar-foreground/40 bg-sidebar-accent px-5 text-sm font-bold text-navy-foreground transition-colors hover:bg-petrol"
          >
            <Compass className="size-4" /> Explorar Catálogo
          </button>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-display text-4xl font-bold leading-none tracking-tight sm:text-5xl">Meus cursos</h2>
            <p className="text-sm text-muted-foreground">Continue seus estudos de onde parou.</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('cursos')}
            className="flex items-center gap-1.5 text-xs font-bold text-petrol hover:underline underline-offset-4 dark:text-foreground"
          >
            Ver todos os {enrolledCourses.length} cursos <ArrowRight className="size-4" />
          </button>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {featured.slice(0, 3).map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>
    </div>
  )
}
