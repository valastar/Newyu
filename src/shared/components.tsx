import { useState, type ReactNode } from 'react'
import type { Entry } from '../data/sample'
import type { Store } from './state'

export const Icon = ({ name }: { name: string }) => <span className="material-symbols-outlined" aria-hidden="true">{name}</span>

export const Card = ({ title, sub, value, children }: { title: string; sub?: string; value?: string; children?: ReactNode }) => (
  <article className="card"><header><div><h3>{title}</h3>{sub && <small>{sub}</small>}</div>{value && <b>{value}</b>}</header>{children}</article>
)

export const ProgressBar = ({ value, max = 100, label }: { value: number; max?: number; label: string }) => (
  <progress aria-label={label} value={value} max={max || 1} />
)

export const Checklist = ({ entries, store }: { entries: Entry[]; store: Store }) => <>
  {entries.map(e => {
    const checked = store.done.includes(e.title)
    return (
      <button key={e.title} className="card fila" aria-pressed={checked} onClick={() => store.toggle(e.title)}>
        <span className="check">{checked && <Icon name="check" />}</span>
        <span className="crece"><strong>{e.title}</strong><small>{e.detail}</small></span>
        {e.tag && <code>{e.tag}</code>}
      </button>
    )
  })}
</>

export function AddForm({ label, onAdd, children }: { label: string; onAdd: (title: string) => void; children?: ReactNode }) {
  const [text, setText] = useState('')
  return (
    <form onSubmit={e => { e.preventDefault(); if (text.trim()) { onAdd(text.trim()); setText('') } }}>
      <input aria-label={label} placeholder={label} value={text} onChange={e => setText(e.target.value)} />
      {children}
      <button className="primario" disabled={!text.trim()}>Agregar</button>
    </form>
  )
}