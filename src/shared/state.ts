import type { Entry, ListId } from '../data/sample'

export type Store = {
  list: (id: ListId) => Entry[]
  done: string[]
  toggle: (title: string) => void
  add: (id: ListId, title: string) => void
}

export const countDone = (s: Store, ...ids: ListId[]) => {
  const all = ids.flatMap(s.list)
  return { done: all.filter(e => s.done.includes(e.title)).length, total: all.length }
}