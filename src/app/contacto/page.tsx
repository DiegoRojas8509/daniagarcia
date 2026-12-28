import { DATOS } from '@/content/book'

export const metadata = { title: 'Contacto' }

export default function Page() {
  return (
    <div className="hoja conta">
      <div className="firma">
        <img src="/img/ala.svg" alt="" />
        <img src="/img/art-design.svg" alt="Art Design" />
      </div>
      <a className="tel" href={`https://wa.me/${DATOS.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp (477) 843 6834"><img src="/img/tel.svg" alt="" /></a>
      <a className="insta" href={`https://www.instagram.com/${DATOS.instagram}/`} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${DATOS.instagram}`}><img src="/img/insta.svg" alt="" /></a>
    </div>
  )
}
