/* Trazos "a mano" (subrayados, círculos y ondas) que se dibujan sobre el texto. */

export type Tipo = 'sub' | 'circ' | 'onda'
type Punto = [number, number]

const SVG = 'http://www.w3.org/2000/svg'

/** Generador con semilla: el mismo trazo sale igual cada vez. */
function azar(semilla: number) {
  let s = semilla
  return () => ((s = (Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9) | 0) >>> 0) / 4294967296
}

/** Curva suave que pasa por todos los puntos. */
export function curva(p: Punto[]) {
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`
  for (let i = 0; i < p.length - 1; i++) {
    const b = p[i]
    const c = p[i + 1]
    const a = p[i - 1] ?? b
    const e = p[i + 2] ?? c
    const n = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]]
    d += `C${n.map((x) => x.toFixed(1)).join(' ')}`
  }
  return d
}

function raya(tipo: Tipo, w: number, h: number, semilla: number) {
  const r = azar(semilla)
  const j = (n: number) => (r() - 0.5) * n
  const p: Punto[] = []
  if (tipo === 'circ') {
    for (let a = -2.4; a < 4.4; a += 0.5) {
      const k = 1 + (a + 2.4) * 0.012
      p.push([w / 2 + Math.cos(a) * (w / 2 + h * 0.3) * k + j(3), h / 2 + Math.sin(a) * h * 0.56 * k + j(2)])
    }
  } else if (tipo === 'onda') {
    for (let x = 0; x <= w * 0.55; x += h * 0.55) p.push([x, h * 1.03 + (p.length % 2 ? -h * 0.1 : h * 0.12)])
    p.push([w * 0.75, h * 0.98], [w, h * 1.02])
  } else {
    for (let i = 0; i <= 4; i++) p.push([(w * i) / 4, h * 0.98 + j(h * 0.09)])
  }
  return curva(p)
}

/** Agrega a `el` un trazo por cada renglón que ocupa. */
export function traza(el: HTMLElement, tipo: Tipo, semilla: number, grosor: number) {
  const renglones = [...el.getClientRects()].filter((r) => r.width > 4)
  if (!renglones.length) return []
  const base = el.tagName === 'BUTTON' ? el.getBoundingClientRect() : renglones[0]
  const svgs = renglones.map((r, n) => {
    const svg = document.createElementNS(SVG, 'svg')
    svg.setAttribute('class', 'trazo')
    svg.setAttribute('aria-hidden', 'true')
    svg.style.cssText = `left:${r.left - base.left}px;top:${r.top - base.top}px;width:${r.width}px;height:${r.height}px`
    svg.innerHTML = `<path pathLength="1" stroke-width="${grosor}" d="${raya(tipo, r.width, r.height, semilla + n)}"/>`
    return svg
  })
  svgs.forEach((s) => el.append(s))
  return svgs
}

/** Anima los trazos como si se escribieran. */
export function dibuja(paths: SVGPathElement[], espera = 0) {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return
  paths.forEach((p, i) => {
    p.style.strokeDasharray = '1 2'
    p.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
      duration: 520, delay: espera + i * 170, fill: 'backwards', easing: 'ease-out',
    }).finished.then(() => { p.style.strokeDasharray = '' }, () => {})
  })
}
