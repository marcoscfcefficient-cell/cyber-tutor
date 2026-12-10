'use client'

import Image from 'next/image'
import { Clock, ExternalLink } from 'lucide-react'
import { COURSES, ENROLLED_IDS, PRODUCTS } from '@/lib/data'
import { useApp } from '../app-context'
import { PageHeading } from './page-heading'

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export function CatalogView() {
  const { openCourse } = useApp()

  return (
    <div className="flex flex-col gap-8">
      <PageHeading eyebrow="Catálogo" title="Cursos disponíveis" description="Amplie sua formação com novos cursos. O acesso é liberado logo após a confirmação do pagamento." />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {COURSES.map((course) => {
          const enrolled = ENROLLED_IDS.includes(course.id)
          return (
            <article key={course.id} className="flex flex-col overflow-hidden rounded-3xl border bg-card">
              <div className="relative aspect-video">
                <Image src={course.cover} alt="" fill className="object-cover" sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw" />
                <span className="absolute left-3 top-3 rounded-full bg-card px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider shadow">
                  {course.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <h2 className="font-bold leading-snug text-balance">{course.title}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{course.description}</p>
                <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <Clock className="size-4" /> {course.hours} horas
                  </span>
                  {!enrolled && <span className="text-lg font-extrabold">{brl.format(course.price)}</span>}
                </div>
                {enrolled ? (
                  <button
                    type="button"
                    onClick={() => openCourse(course.id)}
                    className="h-11 rounded-2xl border text-sm font-bold transition-colors hover:bg-muted"
                  >
                    Matriculado · acessar
                  </button>
                ) : (
                  <a
                    href={course.checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 items-center justify-center gap-2 rounded-2xl bg-primary text-sm font-bold text-primary-foreground hover:opacity-90"
                  >
                    Comprar curso <ExternalLink className="size-4" />
                  </a>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

export function StoreView() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeading eyebrow="Produtos / Loja" title="Loja Cyber Tutor" description="Produtos oficiais para acompanhar sua jornada. Pagamento seguro em ambiente externo." />
      <div className="flex flex-col gap-4 rounded-3xl bg-navy p-6 text-navy-foreground sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <p className="font-bold">Acompanhe seu pedido</p>
          <p className="text-sm text-sidebar-foreground">Kit Oficial Cyber Tutor · rastreio BR482910374SP · em trânsito</p>
        </div>
        <a
          href="https://rastreamento.correios.com.br/app/index.php"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 items-center justify-center gap-2 rounded-2xl border border-sidebar-border bg-sidebar-accent px-5 text-sm font-bold hover:bg-petrol"
        >
          Rastrear entrega <ExternalLink className="size-4" />
        </a>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {PRODUCTS.map((p) => (
          <article key={p.id} className="flex flex-col overflow-hidden rounded-3xl border bg-card">
            <div className="relative aspect-square bg-muted">
              <Image src={p.image} alt={p.name} fill className="object-cover" sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" />
              {p.tag && (
                <span className="absolute left-3 top-3 rounded-full bg-primary px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-primary-foreground">
                  {p.tag}
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <h2 className="font-bold">{p.name}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              <p className="mt-auto pt-2 text-xl font-extrabold">{brl.format(p.price)}</p>
              <a
                href={p.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 items-center justify-center gap-2 rounded-2xl bg-primary text-sm font-bold text-primary-foreground hover:opacity-90"
              >
                Comprar <ExternalLink className="size-4" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
