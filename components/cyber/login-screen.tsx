'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowRight, BadgeCheck, Eye, EyeOff, Headset, Mail, Moon, Sun } from 'lucide-react'
import { useApp } from './app-context'
import { Logo } from './logo'
import { Modal } from './modal'
import { SupportDialog } from './support-dialog'
import { ValidateCertificateDialog } from './validate-certificate-dialog'
import { STUDENT } from '@/lib/data'

const fieldClass =
  'h-12 w-full rounded-xl border border-input bg-field pl-4 pr-12 text-base outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/30'

export function LoginScreen() {
  const { login, theme, toggleTheme } = useApp()
  const [identifier, setIdentifier] = useState(STUDENT.email)
  const [password, setPassword] = useState('cybertutor2026')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [validateOpen, setValidateOpen] = useState(false)
  const [supportOpen, setSupportOpen] = useState(false)
  const [forgotOpen, setForgotOpen] = useState(false)
  const [forgotSent, setForgotSent] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!identifier.trim() || password.length < 4) {
      setError('Informe seu e-mail ou usuário e uma senha com pelo menos 4 caracteres.')
      return
    }
    setError('')
    setLoading(true)
    setTimeout(() => login(identifier.trim()), 600)
  }

  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <section className="flex flex-col gap-8 bg-card px-6 py-6 sm:px-12 lg:px-14">
        <header className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <Logo />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">Área do aluno</span>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            className="flex items-center gap-2 rounded-xl border bg-background px-4 py-2.5 text-xs font-bold transition-colors hover:bg-muted"
          >
            {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
            {theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
          </button>
        </header>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-7">
          <div className="flex flex-col gap-3">
            <h1 className="font-display text-5xl font-bold leading-none tracking-tight text-balance sm:text-6xl">Continue sua formação.</h1>
            <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
              Acesse seus cursos, materiais e certificados usando o e-mail ou usuário cadastrado.
            </p>
          </div>

          <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
            <div className="flex flex-col gap-2">
              <label htmlFor="identifier" className="text-xs font-bold">
                E-mail ou usuário
              </label>
              <div className="relative">
                <input
                  id="identifier"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  autoComplete="username"
                  placeholder="seu@email.com"
                  className={fieldClass}
                />
                <Mail className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="password" className="text-xs font-bold">
                Senha
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  placeholder="Sua senha"
                  className={fieldClass}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-2 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
                  aria-label={showPassword ? 'Ocultar senha' : 'Exibir senha'}
                >
                  {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-muted-foreground">Sessão protegida neste dispositivo</span>
              <button
                type="button"
                onClick={() => setForgotOpen(true)}
                className="font-bold text-petrol underline-offset-4 hover:underline dark:text-foreground"
              >
                Esqueci minha senha
              </button>
            </div>

            {error && (
              <p role="alert" className="rounded-xl bg-primary/10 px-4 py-3 text-sm font-medium text-primary">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-primary text-sm font-bold text-primary-foreground transition hover:opacity-90 disabled:opacity-70"
            >
              {loading ? 'Entrando…' : 'Entrar na plataforma'}
              <ArrowRight className="size-4" />
            </button>

            <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-bold text-petrol dark:text-foreground">
              <button type="button" onClick={() => setValidateOpen(true)} className="flex items-center gap-1.5 hover:underline underline-offset-4">
                <BadgeCheck className="size-4" /> Validar certificado
              </button>
              <button type="button" onClick={() => setSupportOpen(true)} className="flex items-center gap-1.5 hover:underline underline-offset-4">
                <Headset className="size-4" /> Falar com o suporte
              </button>
            </div>
          </form>
        </div>

        <footer className="text-xs text-muted-foreground">© 2026 Cyber Tutor Treinamentos</footer>
      </section>

      <section className="relative hidden overflow-hidden bg-navy text-navy-foreground lg:block">
        <div className="absolute -right-10 top-0 aspect-square h-[88%]">
          <Image
            src="/images/login-hero.png"
            alt="Ilustração de estudante usando notebook e celular para assistir aulas online"
            fill
            priority
            className="object-contain"
            sizes="(min-width: 1024px) 50vw, 0px"
          />
        </div>
        <div aria-hidden="true" className="absolute inset-y-0 left-0 w-3/5 bg-gradient-to-r from-navy via-navy/80 to-transparent" />
        <div className="relative flex h-full max-w-xl flex-col justify-end gap-5 p-14">
          <span className="w-fit rounded-full border border-sidebar-border bg-navy/80 px-3 py-1 text-xs font-semibold">
            Formação que acompanha você
          </span>
          <h2 className="font-display text-5xl font-bold leading-none tracking-tight text-balance xl:text-6xl">
            Aprenda no seu ritmo. Aplique com segurança.
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-sidebar-foreground text-pretty">
            Uma experiência de estudo organizada para quem precisa evoluir na tecnologia e tomar decisões melhores no dia a dia.
          </p>
          <dl className="flex flex-wrap gap-10 pt-2">
            {[
              ['+40 mil', 'alunos capacitados'],
              ['24/7', 'acesso às aulas'],
              ['100%', 'online'],
            ].map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse gap-1">
                <dt className="text-xs text-sidebar-foreground">{label}</dt>
                <dd className="font-display text-3xl font-bold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ValidateCertificateDialog open={validateOpen} onClose={() => setValidateOpen(false)} />
      <SupportDialog open={supportOpen} onClose={() => setSupportOpen(false)} />
      <Modal
        open={forgotOpen}
        onClose={() => {
          setForgotOpen(false)
          setForgotSent(false)
        }}
        title="Recuperar senha"
        description="Enviaremos um link de redefinição para o e-mail cadastrado."
      >
        {forgotSent ? (
          <p role="status" className="rounded-2xl bg-accent p-4 text-sm leading-relaxed">
            Pronto! Se o e-mail estiver cadastrado, você receberá o link em alguns minutos.
          </p>
        ) : (
          <form
            className="flex flex-col gap-3"
            onSubmit={(e) => {
              e.preventDefault()
              setForgotSent(true)
            }}
          >
            <label htmlFor="forgot-email" className="text-sm font-semibold">
              E-mail
            </label>
            <input
              id="forgot-email"
              type="email"
              required
              defaultValue={identifier.includes('@') ? identifier : ''}
              className="h-12 rounded-xl border bg-field px-4 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
            />
            <button type="submit" className="h-12 rounded-xl bg-primary text-sm font-bold text-primary-foreground hover:opacity-90">
              Enviar link
            </button>
          </form>
        )}
      </Modal>
    </div>
  )
}
