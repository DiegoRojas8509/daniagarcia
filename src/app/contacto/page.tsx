import { DATOS } from '@/content/book'

export const metadata = { title: 'Contacto' }

export default function Page() {
  return (
    <div className="hoja conta">
      <img className="firma" src="/img/logo-dan-blanco.webp" alt="Dan" />
      <a className="tel" href={`https://wa.me/${DATOS.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp (477) 843 6834"><img src="/frases/telefono-477-843-6834.svg" alt="" /></a>
      <a className="insta" href={`https://www.instagram.com/${DATOS.instagram}/`} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${DATOS.instagram}`}><img src="/frases/instagram-daniagarcia.svg" alt="" /></a>
    </div>
  )
}
