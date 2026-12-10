'use client'

import { useState } from 'react'
import { BadgeCheck, SearchX, ShieldCheck } from 'lucide-react'
import { Modal } from './modal'
import { COURSES, PUBLIC_CERTIFICATES, STUDENT, certificateCode } from '@/lib/data'

type Result =
  | { valid: true; student: string; course: string; hours: number; date: string; code: string }
  | { valid: false; code: string }

function findCertificate(code: string): Result {
  const normalized = code.trim().toUpperCase()
  const known = PUBLIC_CERTIFICATES.find((c) => c.code === normalized)
  if (known) return { valid: true, ...known }
  const own = COURSES.find((c) => certificateCode(c.id, STUDENT.username) === normalized)
  if (own) return { valid: true, student: STUDENT.name, course: own.title, hours: own.hours, date: '09/12/2026', code: normalized }
  return { valid: false, code: normalized }
}

export function ValidateCertificateDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [code, setCode] = useState('')
  const [result, setResult] = useState<Result | null>(null)

  const close = () => {
    setCode('')
    setResult(null)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={close}
      title="Validar certificado"
      description="Digite o código impresso no certificado para confirmar sua autenticidade."
    >
      <form
        className="flex flex-col gap-3"
        onSubmit={(e) => {
          e.preventDefault()
          if (code.trim()) setResult(findCertificate(code))
        }}
      >
        <label htmlFor="cert-code" className="text-sm font-semibold">
          Código de validação
        </label>
        <input
          id="cert-code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Ex.: CT-2026-7KQ2M9A"
          className="h-12 rounded-2xl border bg-background px-4 font-mono text-sm uppercase tracking-wide outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
          autoComplete="off"
        />
        <button
          type="submit"
          className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-primary text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90"
        >
          <ShieldCheck className="size-4" />
          Verificar autenticidade
        </button>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Teste com o código <span className="font-mono font-semibold">CT-2026-7KQ2M9A</span>.
        </p>
      </form>

      {result && (
        <div
          role="status"
          className={
            result.valid
              ? 'flex gap-3 rounded-2xl border border-petrol/30 bg-accent p-4'
              : 'flex gap-3 rounded-2xl border border-primary/30 bg-primary/5 p-4'
          }
        >
          {result.valid ? (
            <>
              <BadgeCheck className="mt-0.5 size-5 shrink-0 text-petrol dark:text-foreground" />
              <div className="flex flex-col gap-1 text-sm">
                <p className="font-bold">Certificado autêntico</p>
                <p className="leading-relaxed text-muted-foreground">
                  Emitido para <strong className="text-foreground">{result.student}</strong> no curso{' '}
                  <strong className="text-foreground">{result.course}</strong> ({result.hours} horas), em {result.date}.
                </p>
              </div>
            </>
          ) : (
            <>
              <SearchX className="mt-0.5 size-5 shrink-0 text-primary" />
              <div className="flex flex-col gap-1 text-sm">
                <p className="font-bold">Código não encontrado</p>
                <p className="leading-relaxed text-muted-foreground">
                  Nenhum certificado corresponde a <span className="font-mono">{result.code}</span>. Confira o código e tente novamente.
                </p>
              </div>
            </>
          )}
        </div>
      )}
    </Modal>
  )
}
