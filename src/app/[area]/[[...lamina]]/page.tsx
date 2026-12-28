import type { Metadata } from 'next'
import Lamina from '@/components/Lamina'
import { LAMINAS, NOMBRE, type Area } from '@/content/book'

interface Props { params: Promise<{ area: Area; lamina?: string[] }> }

export const dynamicParams = false

/** /audiovisual es la lámina 1; las demás son /audiovisual/2, /audiovisual/3… */
export function generateStaticParams() {
  return Object.entries(LAMINAS).flatMap(([area, laminas]) =>
    laminas.map((_, i) => ({ area, lamina: i ? [String(i + 1)] : [] })),
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: NOMBRE[(await params).area] }
}

export default async function Page({ params }: Props) {
  const { area, lamina } = await params
  const n = Number(lamina?.[0] ?? 1)
  return <Lamina key={`${area}-${n}`} datos={LAMINAS[area][n - 1]} />
}
