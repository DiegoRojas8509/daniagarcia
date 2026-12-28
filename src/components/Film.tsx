'use client'
import { useEffect, useRef, useState } from 'react'
import { esMovil, sinMovimiento } from '@/lib/hoja'

/** Film en silencio y en bucle; los controles aparecen al acercarse. */
export default function Film({ nombre }: { nombre: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [controles, setControles] = useState(false)

  useEffect(() => {
    if (sinMovimiento() || esMovil()) setControles(true)
    if (!sinMovimiento()) ref.current?.play().catch(() => {})
  }, [])

  const muestra = () => setControles(true)
  const esconde = () => { if (!ref.current?.paused && !esMovil()) setControles(false) }

  return (
    <video
      ref={ref} src={`/video/${nombre}.mp4`} poster={`/img/film-${nombre}.jpg`} aria-label="Film hecho por Dan"
      muted loop playsInline preload="metadata" controls={controles} tabIndex={0}
      onPointerEnter={muestra} onFocus={muestra} onClick={muestra} onPointerLeave={esconde}
    />
  )
}
