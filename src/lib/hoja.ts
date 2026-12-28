import type { CSSProperties } from 'react'

/** Posición dentro de la hoja de 700 x 504 (las mismas medidas que en Canva). */
export function caja(x: number, y: number, w?: number, h?: number, extra: Record<string, string | number> = {}) {
  return {
    '--x': x,
    '--y': y,
    ...(w !== undefined && { '--w': w }),
    ...(w !== undefined && h !== undefined && { '--h': h, '--a': (w / h).toFixed(3) }),
    ...extra,
  } as CSSProperties
}

export const esMovil = () => matchMedia('(max-aspect-ratio:9/10)').matches
export const sinMovimiento = () => matchMedia('(prefers-reduced-motion:reduce)').matches
