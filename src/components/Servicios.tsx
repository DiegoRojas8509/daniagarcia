'use client'
import { useEffect, useRef, useState } from 'react'
import { DATOS } from '@/content/book'
import { dibuja, traza } from '@/lib/trazos'

const lista = new Intl.ListFormat('es', { type: 'conjunction' })

export default function Servicios() {
  const [elegidos, setElegidos] = useState<string[]>([])
  const alterna = (s: string) => setElegidos((l) => (l.includes(s) ? l.filter((x) => x !== s) : [...l, s]))

  const mensaje = elegidos.length
    ? `Hola, Dan. Vi tu book y te busco para ${lista.format(elegidos.map((s) => s.toLowerCase()))}. ¿Platicamos?`
    : 'Hola, Dan. Vi tu book y me gustaría platicar contigo.'

  return (
    <div className="serv">
      <ul>
        {DATOS.servicios.map((s, i) => (
          <li key={s}><Opcion texto={s} semilla={i + 5} elegida={elegidos.includes(s)} alTocar={() => alterna(s)} /></li>
        ))}
      </ul>
      <div className="carta">
        <p aria-live="polite">{elegidos.length ? mensaje : 'Encierra lo que necesitas y aquí se arma el mensaje.'}</p>
        <a className="boton" href={`https://wa.me/${DATOS.whatsapp}?text=${encodeURIComponent(mensaje)}`} target="_blank" rel="noopener noreferrer">Enviar por WhatsApp</a>
      </div>
    </div>
  )
}

function Opcion({ texto, semilla, elegida, alTocar }: { texto: string; semilla: number; elegida: boolean; alTocar: () => void }) {
  const ref = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const boton = ref.current
    if (!elegida || !boton) return
    let circulos = traza(boton, 'circ', semilla, 3)
    dibuja(circulos.map((c) => c.firstChild as SVGPathElement))
    const cambia = () => {
      circulos.forEach((c) => c.remove())
      circulos = traza(boton, 'circ', semilla, 3)
    }
    addEventListener('resize', cambia)
    return () => { removeEventListener('resize', cambia); circulos.forEach((c) => c.remove()) }
  }, [elegida, semilla])

  return <button ref={ref} type="button" aria-pressed={elegida} onClick={alTocar}>{texto}</button>
}
