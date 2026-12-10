'use client'

import { useState } from 'react'
import { CheckCircle2, Mail, MessageCircle } from 'lucide-react'
import { Modal } from './modal'

export function SupportDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [sent, setSent] = useState(false)

  const close = () => {
    setSent(false)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={close}
      title="Falar com o suporte"
      description="Nossa equipe responde dúvidas de acesso e de conteúdo em até 24 horas úteis."
    >
      {sent ? (
        <div role="status" className="flex flex-col items-center gap-3 rounded-2xl bg-accent p-6 text-center">
          <CheckCircle2 className="size-8 text-petrol dark:text-foreground" />
          <p className="font-bold">Mensagem enviada!</p>
          <p className="text-sm leading-relaxed text-muted-foreground">Você receberá a resposta no seu e-mail cadastrado.</p>
        </div>
      ) : (
        <form
          className="flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault()
            setSent(true)
          }}
        >
          <label htmlFor="support-subject" className="text-sm font-semibold">
            Assunto
          </label>
          <select
            id="support-subject"
            className="h-12 rounded-2xl border bg-background px-4 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
          >
            <option>Problema de acesso</option>
            <option>Dúvida sobre uma aula</option>
            <option>Certificado</option>
            <option>Pedido da loja</option>
          </select>
          <label htmlFor="support-message" className="text-sm font-semibold">
            Mensagem
          </label>
          <textarea
            id="support-message"
            required
            rows={4}
            placeholder="Descreva sua dúvida com o máximo de detalhes"
            className="rounded-2xl border bg-background p-4 text-sm leading-relaxed outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
          />
          <button
            type="submit"
            className="flex h-12 items-center justify-center rounded-2xl bg-primary text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Enviar mensagem
          </button>
        </form>
      )}
      <div className="grid grid-cols-2 gap-3 text-sm">
        <a
          href="https://wa.me/5511999999999"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 rounded-2xl border p-3 font-semibold transition-colors hover:bg-muted"
        >
          <MessageCircle className="size-4" /> WhatsApp
        </a>
        <a
          href="mailto:suporte@cybertutor.com.br"
          className="flex items-center justify-center gap-2 rounded-2xl border p-3 font-semibold transition-colors hover:bg-muted"
        >
          <Mail className="size-4" /> E-mail
        </a>
      </div>
    </Modal>
  )
}
