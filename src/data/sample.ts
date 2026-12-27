export type Entry = { title: string; detail: string; tag?: string }
export type ListId = 'morning' | 'night' | 'tasks' | 'fitness'

export const lists: Record<ListId, Entry[]> = {
  morning: [
    { title: 'Hidratación y luz solar', detail: '06:30', tag: '10 min' },
    { title: 'Movilidad y lectura', detail: '06:40', tag: '35 min' },
    { title: 'Lectura técnica 20 min', detail: 'Mañana' },
  ],
  night: [
    { title: 'Preparar ropa y agenda', detail: '21:30', tag: '10 min' },
    { title: 'Modo descanso y té', detail: '21:40', tag: '5 min' },
    { title: 'Meditación 10 min', detail: '21:45' },
    { title: 'Sin pantallas tras 22:30', detail: 'Noche' },
    { title: 'Diario de cierre', detail: '3 líneas del día' },
  ],
  tasks: [
    { title: 'Revisar presupuesto mensual', detail: '17:00, 30 min, prioridad alta' },
    { title: 'Confirmar cita médica', detail: '18:30, 10 min, personal' },
  ],
  fitness: [
    { title: 'Press inclinado', detail: 'Mancuernas', tag: '4 × 10' },
    { title: 'Remo con barra', detail: 'Espalda', tag: '4 × 10' },
    { title: 'Dominadas asistidas', detail: 'Espalda', tag: '3 × 8' },
  ],
}

export const initiallyDone = ['Lectura técnica 20 min', 'Sin pantallas tras 22:30', 'Hidratación y luz solar', 'Movilidad y lectura']