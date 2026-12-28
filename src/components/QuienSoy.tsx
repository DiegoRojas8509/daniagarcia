'use client'
import { useEffect, useRef } from 'react'
import { DATOS } from '@/content/book'
import { caja, esMovil, sinMovimiento } from '@/lib/hoja'
import { curva, dibuja, traza, type Tipo } from '@/lib/trazos'

/** Dibuja a mano los subrayados, los círculos y la flecha sobre el texto. */
function anota(texto: HTMLElement, anima: boolean) {
  texto.querySelectorAll('.trazo').forEach((s) => s.remove())
  const grosor = Math.max(1.6, parseFloat(getComputedStyle(texto).fontSize) * 0.1)
  texto.querySelectorAll<HTMLElement>('mark').forEach((m, i) => traza(m, m.dataset.r as Tipo, i * 7 + 5, grosor))

  const de = texto.querySelector('#enf')
  const a = texto.querySelector('#emo')
  if (de && a && !esMovil()) {
    const t = texto.getBoundingClientRect()
    const q = de.getBoundingClientRect()
    const f = q.height
    const x1 = q.right - t.left - f * 0.2
    const x2 = a.getBoundingClientRect().left - t.left + f * 0.35
    const y = q.top - t.top
    const flecha = [
      curva([[x1, y + f * 0.1], [x1 + f * 0.7, y - f * 0.42], [x1 + f * 1.6, y - f * 0.55], [x2 - f, y - f * 0.55], [x2 - f * 0.1, y - f * 0.5], [x2, y + f * 0.05]]),
      curva([[x2 - f * 0.45, y - f * 0.3], [x2, y + f * 0.08], [x2 + f * 0.35, y - f * 0.42]]),
    ]
    texto.insertAdjacentHTML('beforeend', `<svg class="trazo flecha" aria-hidden="true" style="left:0;top:0;width:100%;height:100%">${flecha.map((d) => `<path pathLength="1" stroke-width="${grosor}" d="${d}"/>`).join('')}</svg>`)
  }
  if (anima) dibuja([...texto.querySelectorAll<SVGPathElement>('path')], 250)
}

export default function QuienSoy() {
  const texto = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    let vivo = true
    let ancho = innerWidth
    const cambia = () => {
      if (innerWidth === ancho || !texto.current) return
      ancho = innerWidth
      anota(texto.current, false)
    }
    document.fonts.ready.then(() => vivo && texto.current && anota(texto.current, true))
    addEventListener('resize', cambia)
    if (!DATOS.presentacion && !sinMovimiento()) video.current?.play().catch(() => {})
    return () => { vivo = false; removeEventListener('resize', cambia) }
  }, [])

  return (
    <div className="hoja soy">
      <div className="texto" ref={texto}>
        <p>Soy Diseñadora de Imagen <mark data-r="sub">enfocada en la creación de universos visuales con</mark> </p>
        <p><mark data-r="sub">identidad.</mark></p>
        <p className="sep"><mark data-r="circ">Colaboro</mark> con marcas, talento y proyectos creativos, <mark data-r="circ">desarrollando conceptos</mark> </p>
        <p><mark data-r="sub">desde la idea hasta su ejecución.</mark> </p>
        <p>Mi trabajo integra estética, narrativa, vestuario, dirección creativa, escenografía </p>
        <p>y producción audiovisual.</p>
        <p className="sep">Mi <mark data-r="sub" id="enf">enfoque creativo</mark> se basa en la construcción de <span id="emo">emociones</span>. Busco generar </p>
        <p><mark data-r="onda">una respuesta sensorial.</mark> Por ello, cuido los detalles como parte esencial del </p>
        <p>resultado, entendiendo y profundizando <mark data-r="circ">en cada proyecto.</mark></p>
      </div>
      <div className="c frase" style={{ ...caja(481, 34, 195), height: 'auto' }}><img src="/frases/disenadora-de-imagen-profesional.png" alt="Diseñadora de imagen profesional" /></div>
      <div className="c frase" style={{ ...caja(481, 184, 170), height: 'auto' }}><img src="/frases/artista-multidisciplinada.png" alt="Artista multidisciplinada" /></div>
      <div className="c" style={caja(481, 68, 195, 106)}><img src="/img/proceso.jpg" alt="Dan trabajando en un set" /></div>
      <div className="banda">
        {DATOS.presentacion
          ? <video src={DATOS.presentacion} controls playsInline />
          : <video ref={video} src="/video/agua.mp4" poster="/img/film-agua.jpg" muted loop playsInline aria-label="Manos tocando el agua, en blanco y negro" />}
      </div>
    </div>
  )
}
