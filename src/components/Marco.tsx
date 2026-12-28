'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { LAMINAS, NOMBRE, type Area } from '@/content/book'

/** Envuelve cada página: pone la barra de abajo y las flechas del teclado. */
export default function Marco({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [, seccion = '', numero] = usePathname().split('/')
  const dentro = seccion in NOMBRE
  const total = LAMINAS[seccion as Area]?.length ?? 0
  const n = Number(numero) || 1
  const ruta = (i: number) => (i > total ? '/' : i === 1 ? `/${seccion}` : `/${seccion}/${i}`)
  const anterior = total && n > 1 ? ruta(n - 1) : null
  const siguiente = total ? ruta(n + 1) : null

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).matches('video') || e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'ArrowRight' && siguiente) router.push(siguiente)
      if (e.key === 'ArrowLeft' && anterior) router.push(anterior)
      if (e.key === 'Escape' && dentro) router.push('/')
    }
    addEventListener('keydown', tecla)
    return () => removeEventListener('keydown', tecla)
  }, [router, anterior, siguiente, dentro])

  return (
    <div className={`marco${dentro ? ' dentro' : ''}${seccion === 'contacto' ? ' negro' : ''}`}>
      <main id="vista">{children}</main>
      {dentro && (
        <nav id="barra" aria-label="Navegación">
          <Link href="/" className="volver"><img src={`/img/logo-dan-${seccion === 'contacto' ? 'blanco' : 'negro'}.webp`} alt="" /><span>Volver al inicio</span></Link>
          <h1 id="donde">{NOMBRE[seccion]}</h1>
          {siguiente && (
            <div id="paso">
              {anterior && <Link href={anterior}>Anterior</Link>}
              <span id="cuenta" aria-live="polite">{n} de {total}</span>
              <Link href={siguiente}>{n < total ? 'Siguiente' : 'Terminar'}</Link>
            </div>
          )}
        </nav>
      )}
    </div>
  )
}
