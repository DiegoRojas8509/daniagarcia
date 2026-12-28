'use client'
import Link from 'next/link'
import { useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { DATOS, FILM, INICIO, NOMBRE, PROP, type FotoInicio } from '@/content/book'
import { caja, esMovil } from '@/lib/hoja'

const limita = (min: number, max: number, n: number) => Math.max(min, Math.min(max, n))

function base(p: FotoInicio) {
  const [cx, cy, cw] = p.cel || [0, 0, 0]
  return caja(p.x, p.y, p.w, p.w / PROP[p.f], { '--cx': cx, '--cy': cy, '--cw': cw })
}

/** Tamaño de la foto cuando crece para reproducir su film, sin salirse de la hoja. */
function crecida(p: FotoInicio, hoja: HTMLElement): CSSProperties {
  const a = FILM[p.film!]
  if (esMovil()) {
    const [cx, cy, cw] = p.cel || [0, 0, 0]
    const w = a > 1 ? 88 : 46
    const alto = (((w / 100) * hoja.offsetWidth) / a / hoja.offsetHeight) * 100
    return { ...base(p), '--cw': w, '--a': a, '--cx': limita(2, 98 - w, cx + cw / 2 - w / 2), '--cy': limita(2, 97 - alto, cy - alto / 4) } as CSSProperties
  }
  const w = a > 1 ? 300 : 172
  const h = w / a
  return { ...base(p), '--w': w, '--h': h, '--x': limita(8, 692 - w, p.x + p.w / 2 - w / 2), '--y': limita(8, 496 - h, p.y + p.w / PROP[p.f] / 2 - h / 2) } as CSSProperties
}

export default function Inicio() {
  const hoja = useRef<HTMLDivElement>(null)
  const [area, setArea] = useState('')
  const [toca, setToca] = useState<{ i: number; estilo: CSSProperties } | null>(null)

  const opciones = INICIO.opciones.filter((o) => o.va !== 'actriz' || DATOS.actriz.length)
  const filtra = INICIO.fotos.some((p) => p.o.split(' ').includes(area))

  const alterna = (i: number) =>
    setToca((t) => (t?.i === i || !hoja.current ? null : { i, estilo: crecida(INICIO.fotos[i], hoja.current) }))
  const fuera = (e: MouseEvent) => {
    if (!(e.target as HTMLElement).closest('button.foto')) setToca(null)
  }

  return (
    <div ref={hoja} className={`hoja inicio${filtra ? ' filtra' : ''}`} onClick={fuera}>
      <h1 className="oculto">Dan: directora audiovisual, creativa y de arte</h1>
      {INICIO.fotos.map((p, i) => {
        const activa = toca?.i === i
        const clase = `c foto${p.cel ? '' : ' sinc'}${filtra && p.o.split(' ').includes(area) ? ' si' : ''}${activa ? ' toca' : ''}`
        const img = <img src={`/img/${p.f}.jpg`} alt="" />
        if (p.va) return <Link key={p.f} href={`/${p.va}`} className={clase} style={base(p)} aria-label={NOMBRE[p.va]}>{img}</Link>
        if (!p.film) return <div key={p.f} className={clase} style={base(p)}>{img}</div>
        return (
          <button key={p.f} type="button" className={clase} style={activa ? toca.estilo : base(p)} aria-label={activa ? 'Detener film' : 'Reproducir film'} onClick={() => alterna(i)}>
            {img}
            <span className="play" />
            {activa && <FilmInicio film={p.film} desde={p.s ?? 0} alTerminar={() => setToca(null)} />}
          </button>
        )
      })}

      <Link className="c quien" href="/quien-soy" aria-label="¿Quién soy?" style={caja(562, 34, 94, 150, { '--cx': 74, '--cy': 7, '--cw': 25.5 })}>
        <img src="/frases/quien-soy.svg" alt="" />
      </Link>
      <div className="c marca" style={caja(577, 300, 96, 127, { '--cx': 79, '--cy': 47.5, '--cw': 17 })}>
        <img src="/img/logo-dan-negro.webp" alt="Dan" />
      </div>

      {opciones.map((o) => (
        <Link
          key={o.va}
          className="c op"
          href={`/${o.va}`}
          style={{ ...caja(o.x, o.y, undefined, undefined, { '--cx': o.cel[0], '--cy': o.cel[1] }), width: 'auto', height: 'auto', whiteSpace: 'nowrap' }}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setArea(o.va)}
          onPointerLeave={() => setArea('')}
          onFocus={(e) => e.currentTarget.matches(':focus-visible') && setArea(o.va)}
          onBlur={() => setArea('')}
        >
          {o.t}
        </Link>
      ))}
    </div>
  )
}

function FilmInicio({ film, desde, alTerminar }: { film: string; desde: number; alTerminar: () => void }) {
  const arranca = (v: HTMLVideoElement | null) => {
    if (!v || v.dataset.listo) return
    v.dataset.listo = '1'
    v.currentTime = desde
    // si el navegador no deja sonar, se reproduce en silencio
    v.play().catch(() => { v.muted = true; v.play().catch(() => {}) })
  }
  return <video ref={arranca} src={`/video/${film}.mp4`} poster={`/img/film-${film}.jpg`} playsInline onEnded={alTerminar} />
}
