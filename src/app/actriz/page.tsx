import { DATOS } from '@/content/book'

export const metadata = { title: 'Actriz', robots: DATOS.actriz.length ? undefined : { index: false } }

export default function Page() {
  return (
    <div className="actriz">
      {DATOS.actriz.length
        ? DATOS.actriz.map((v) => <video key={v} src={v} controls playsInline />)
        : <p>Muy pronto.</p>}
    </div>
  )
}
