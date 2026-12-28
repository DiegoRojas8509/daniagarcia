import Hero from '@/components/Hero'
import QuienSoy from '@/components/QuienSoy'
import Bio from '@/components/Bio'
import WorkSection from '@/components/WorkSection'
import EventosPasarelas from '@/components/EventosPasarelas'
import ArteSection from '@/components/ArteSection'
import Contacto from '@/components/Contacto'

export default function Home() {
  return (
    <>
      <Hero />
      <QuienSoy />
      <Bio />

      <WorkSection
        id="cortometrajes"
        title="PORTAFOLIO"
        role="Cortometrajes"
        name="Dir. Victor Mascorro · David Absalón"
        cols={3}
        slots={[
          { label: 'STILL · 16:9', ratio: 'landscape', src: '/assets/dan/media/corto-01.webp', alt: 'Still cinematográfico — retrato en blanco y negro' },
          { label: 'VIDEO · 16:9', ratio: 'landscape', video: '/assets/dan/video/teatro.mp4' },
          { label: 'STILL · 16:9', ratio: 'landscape', src: '/assets/dan/media/corto-02.webp', alt: 'Still cinematográfico — silueta a contraluz' },
          { label: 'STILL · 16:9', ratio: 'landscape', src: '/assets/dan/media/corto-03.webp', alt: 'Still cinematográfico — escenografía con herrería' },
          { label: 'STILL · 16:9', ratio: 'landscape', src: '/assets/dan/media/corto-04.webp', alt: 'Still cinematográfico — gesto en camisa blanca' },
          { label: 'VIDEO · 16:9', ratio: 'landscape', video: '/assets/dan/video/melloncollie.mp4' },
        ]}
        credits={[
          'Dirección General',
          'Dirección Creativa',
          'Dirección de Arte',
          'Styling',
          'Dirección de Cámara',
          'Postproducción',
        ]}
      />

      <EventosPasarelas />
      <ArteSection />
      <Contacto />
    </>
  )
}
