'use client'
import { useEffect, useState } from 'react'

let vista = false

/** El logo que aparece solo la primera vez que se abre el inicio. */
export default function Intro() {
  const [mostrar] = useState(() => !vista)
  useEffect(() => { vista = true }, [])
  return mostrar ? <div id="intro" aria-hidden="true"><img src="/img/logo-dan-negro.webp" alt="" /></div> : null
}
