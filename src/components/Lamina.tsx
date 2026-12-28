import type { CSSProperties } from 'react'
import { ALT, type Lamina as Datos, type LaminaLlena } from '@/content/book'
import { caja } from '@/lib/hoja'
import Film from './Film'

export function Lineas({ h = [], v = [] }: { h?: number[]; v?: number[] }) {
  return (
    <>
      {h.map((p) => <i key={`h${p}`} className="ln h" style={{ '--p': p } as CSSProperties} />)}
      {v.map((p) => <i key={`v${p}`} className="ln v" style={{ '--p': p } as CSSProperties} />)}
    </>
  )
}

export default function Lamina({ datos }: { datos: Datos | LaminaLlena }) {
  if ('llena' in datos) {
    return <div className="llena"><img src={`/img/${datos.llena}.jpg`} alt={ALT[datos.llena]} /></div>
  }
  const { titulo, film, hecho, fotos, h, v, yo, mano, sello } = datos
  return (
    <div className="hoja lam">
      {titulo && (
        <div className={`c tit${titulo[0] === 'producto' ? ' flaco' : ''}`} style={{ ...caja(titulo[1], titulo[2], titulo[3]), height: 'auto' }}>
          <img src={`/img/${titulo[0]}.svg`} alt={titulo[0] === 'producto' ? 'Producto' : 'Portafolio'} style={{ height: 'auto' }} />
        </div>
      )}
      {film && (
        <div className={`c film${film[4] > film[3] ? ' alto' : ''}`} style={caja(film[1], film[2], film[3], film[4])}>
          <Film nombre={film[0]} />
        </div>
      )}
      {hecho && <p className="t hecho" style={caja(...hecho)}>Film hecho por mí.</p>}
      {fotos.map(([f, ...medidas]) => (
        <div key={f} className="c foto1" style={caja(...medidas)}><img src={`/img/${f}.jpg`} alt={ALT[f] ?? ''} /></div>
      ))}
      <Lineas h={h} v={v} />
      <ul className="t yo" style={caja(yo[0], yo[1])}>{yo[2].map((t) => <li key={t}>{t}</li>)}</ul>
      {mano.map(([letra, x, y, w, nombre]) => (
        <div key={letra} className="cred" style={caja(x, y, w)}><img src={`/img/${letra}.svg`} alt={letra} /><span>{nombre}</span></div>
      ))}
      {sello && (
        <div className="c sello" style={{ ...caja(...sello), height: 'auto' }}><img src="/img/logo-dan-negro.webp" alt="Dan" style={{ height: 'auto' }} /></div>
      )}
    </div>
  )
}
