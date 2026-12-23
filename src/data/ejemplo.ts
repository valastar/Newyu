export type Item = { id: string; tipo: 'habito' | 'tarea'; titulo: string; detalle: string; hecho: boolean }
export const inicial: Item[] = [
  { id: '1', tipo: 'habito', titulo: 'Tomar agua al despertar', detalle: 'Sentirme con más energía', hecho: true },
  { id: '2', tipo: 'habito', titulo: 'Caminar 20 minutos', detalle: 'Sentirme con más energía', hecho: false },
  { id: '3', tipo: 'habito', titulo: 'Leer 10 páginas', detalle: 'Aprender algo cada día', hecho: false },
  { id: '4', tipo: 'tarea', titulo: 'Comprar fruta y verdura', detalle: '12:00 p. m.', hecho: true },
  { id: '5', tipo: 'tarea', titulo: 'Preparar la comida de mañana', detalle: '7:00 p. m.', hecho: false },
]
