'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  COURSES,
  ENROLLED_IDS,
  INITIAL_COMPLETED,
  INITIAL_NOTIFICATIONS,
  STUDENT,
  type Course,
  type Notification,
} from '@/lib/data'

export type View =
  | 'inicio'
  | 'cursos'
  | 'materiais'
  | 'certificados'
  | 'loja'
  | 'catalogo'
  | 'notificacoes'
  | 'perfil'
  | 'sala'

export type CourseStatus = 'em-andamento' | 'concluido' | 'nao-iniciado'

export type User = { name: string; email: string; phone: string; city: string }

type Progress = { done: number; total: number; pct: number; status: CourseStatus }

type AppState = {
  user: User | null
  login: (identifier: string) => void
  logout: () => void
  updateUser: (patch: Partial<User>) => void
  view: View
  navigate: (view: View) => void
  activeCourse: Course | null
  openCourse: (courseId: string, lessonId?: string) => void
  activeLessonId: string | null
  enrolledCourses: Course[]
  completed: Set<string>
  toggleLesson: (lessonId: string) => void
  progressOf: (course: Course) => Progress
  notifications: Notification[]
  markNotificationRead: (id: string) => void
  markAllRead: () => void
  theme: 'light' | 'dark'
  toggleTheme: () => void
  globalQuery: string
  setGlobalQuery: (q: string) => void
  supportOpen: boolean
  setSupportOpen: (open: boolean) => void
}

const AppContext = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [view, setView] = useState<View>('inicio')
  const [activeCourseId, setActiveCourseId] = useState<string | null>(null)
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null)
  const [completed, setCompleted] = useState<Set<string>>(() => new Set(INITIAL_COMPLETED))
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [globalQuery, setGlobalQuery] = useState('')
  const [supportOpen, setSupportOpen] = useState(false)

  useEffect(() => {
    const saved = window.localStorage.getItem('cyber-tutor-theme')
    if (saved === 'dark' || saved === 'light') setTheme(saved)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    window.localStorage.setItem('cyber-tutor-theme', theme)
  }, [theme])

  const login = useCallback((identifier: string) => {
    const isEmail = identifier.includes('@')
    setUser({
      name: STUDENT.name,
      email: isEmail ? identifier : STUDENT.email,
      phone: STUDENT.phone,
      city: STUDENT.city,
    })
    setView('inicio')
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setGlobalQuery('')
    setActiveCourseId(null)
  }, [])

  const updateUser = useCallback((patch: Partial<User>) => {
    setUser((u) => (u ? { ...u, ...patch } : u))
  }, [])

  const navigate = useCallback((next: View) => {
    setView(next)
    setGlobalQuery('')
    window.scrollTo({ top: 0 })
  }, [])

  const openCourse = useCallback((courseId: string, lessonId?: string) => {
    setActiveCourseId(courseId)
    setActiveLessonId(lessonId ?? null)
    setView('sala')
    setGlobalQuery('')
    window.scrollTo({ top: 0 })
  }, [])

  const toggleLesson = useCallback((lessonId: string) => {
    setCompleted((prev) => {
      const next = new Set(prev)
      if (next.has(lessonId)) next.delete(lessonId)
      else next.add(lessonId)
      return next
    })
  }, [])

  const progressOf = useCallback(
    (course: Course): Progress => {
      const ids = course.modules.flatMap((m) => m.lessons.map((l) => l.id))
      const done = ids.filter((id) => completed.has(id)).length
      const total = ids.length
      const pct = total === 0 ? 0 : Math.round((done / total) * 100)
      const status: CourseStatus = pct === 100 ? 'concluido' : done === 0 ? 'nao-iniciado' : 'em-andamento'
      return { done, total, pct, status }
    },
    [completed],
  )

  const value = useMemo<AppState>(
    () => ({
      user,
      login,
      logout,
      updateUser,
      view,
      navigate,
      activeCourse: COURSES.find((c) => c.id === activeCourseId) ?? null,
      openCourse,
      activeLessonId,
      enrolledCourses: COURSES.filter((c) => ENROLLED_IDS.includes(c.id)),
      completed,
      toggleLesson,
      progressOf,
      notifications,
      markNotificationRead: (id) =>
        setNotifications((list) => list.map((n) => (n.id === id ? { ...n, read: true } : n))),
      markAllRead: () => setNotifications((list) => list.map((n) => ({ ...n, read: true }))),
      theme,
      toggleTheme: () => setTheme((t) => (t === 'light' ? 'dark' : 'light')),
      globalQuery,
      setGlobalQuery,
      supportOpen,
      setSupportOpen,
    }),
    [user, login, logout, updateUser, view, navigate, activeCourseId, activeLessonId, openCourse, completed, toggleLesson, progressOf, notifications, theme, globalQuery, supportOpen],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
