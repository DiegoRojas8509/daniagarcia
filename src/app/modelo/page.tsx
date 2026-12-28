import type { CSSProperties } from 'react'
import { Lineas } from '@/components/Lamina'
import { DATOS } from '@/content/book'
import { caja } from '@/lib/hoja'

export const metadata = { title: 'Modelo' }

export default function Page() {
  const ficha = Object.entries(DATOS.ficha).filter(([, valor]) => valor)
  const con = ficha.length > 0
  return (
    <div className="hoja lam mod">
      <Lineas h={[60, 470]} v={con ? [522, 534] : [388, 400]} />
      <div className="c foto1" style={con ? caja(26, 86, 230, 288) : caja(66, 42, 296, 371)}><img src="/img/traje.jpg" alt="Dan de frente, con traje oscuro y corbata" /></div>
      <div className="c foto1" style={con ? caja(278, 130, 222, 295) : caja(424, 120, 230, 305)}><img src="/img/estudio.jpg" alt="Dan sentada de perfil, con traje de rayas" /></div>
      {con && (
        <div className="t ficha yo" style={{ ...caja(552, 86), width: 'calc(122*var(--u))' } as CSSProperties}>
          <dl>{ficha.map(([dato, valor]) => <div key={dato}><dt>{dato}</dt><dd>{valor}</dd></div>)}</dl>
        </div>
      )}
    </div>
  )
}
