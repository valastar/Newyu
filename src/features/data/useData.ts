import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../../shared/supabase'

export type Habit = { id: string; title: string; moment: 'morning' | 'afternoon' | 'night' }
export type Log = { habit_id: string; day: string }
export type Task = { id: string; title: string; due: string; done_on: string | null }
export type Goal = { id: string; title: string; progress: number }
type Table = 'habits' | 'tasks' | 'goals'

// Fecha local en formato AAAA-MM-DD
export const dayKey = (d = new Date()) => d.toLocaleDateString('en-CA')

export function streak(logs: Log[]) {
  const days = new Set(logs.map(l => l.day))
  const d = new Date()
  if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1)
  let n = 0
  while (days.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1) }
  return n
}

async function fetchAll() {
  const [habits, logs, tasks, goals] = await Promise.all([
    supabase.from('habits').select('id,title,moment').order('created_at'),
    supabase.from('habit_logs').select('habit_id,day').order('day', { ascending: false }).limit(1000),
    supabase.from('tasks').select('id,title,due,done_on').or(`done_on.is.null,done_on.eq.${dayKey()}`).order('created_at'),
    supabase.from('goals').select('id,title,progress').order('created_at'),
  ])
  const error = habits.error || logs.error || tasks.error || goals.error
  if (error) throw error
  return { habits: habits.data as Habit[], logs: logs.data as Log[], tasks: tasks.data as Task[], goals: goals.data as Goal[] }
}

export function useData() {
  const [data, setData] = useState<Awaited<ReturnType<typeof fetchAll>>>()
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    try { setData(await fetchAll()); return true }
    catch { setError('No se pudieron cargar tus datos. Revisa tu conexión.'); return false }
  }, [])
  useEffect(() => { load() }, [load])

  const run = async (query: PromiseLike<{ error: { code?: string } | null }>) => {
    setError('')
    const { error } = await query
    // 23505: el registro ya existía (doble toque)
    const failed = !!error && error.code !== '23505'
    if (failed) setError('No se pudo guardar. Intenta de nuevo.')
    await load()
    return !failed
  }

  return {
    data, error,
    retry: () => { setError(''); load() },
    addHabit: (title: string, moment: Habit['moment']) => run(supabase.from('habits').insert({ title, moment })),
    toggleHabit: (id: string, done: boolean) => run(done
      ? supabase.from('habit_logs').delete().match({ habit_id: id, day: dayKey() })
      : supabase.from('habit_logs').insert({ habit_id: id, day: dayKey() })),
    addTask: (title: string) => run(supabase.from('tasks').insert({ title, due: dayKey() })),
    toggleTask: (t: Task) => run(supabase.from('tasks').update({ done_on: t.done_on ? null : dayKey() }).eq('id', t.id)),
    addGoal: (title: string) => run(supabase.from('goals').insert({ title })),
    setProgress: (id: string, progress: number) => run(supabase.from('goals').update({ progress: Math.min(100, Math.max(0, progress)) }).eq('id', id)),
    remove: (table: Table, id: string, title: string) => {
      if (window.confirm(`¿Borrar “${title}”?`)) run(supabase.from(table).delete().eq('id', id))
    },
  }
}

export type Actions = ReturnType<typeof useData>
export type Data = NonNullable<Actions['data']>
