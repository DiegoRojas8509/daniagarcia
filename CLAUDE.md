# CLAUDE.md — Portafolio DAN · Art Design

> Última actualización: 27 dic 2026. Documento vivo: actualiza y resuelve secciones, no solo agregues al final.

## Qué es
Portafolio ("book") de **Dania García**, marca **Art Design ✶ DAN**: directora audiovisual, creativa y de arte, y modelo.
Sigue la estructura del "portafolio B" (`../PORTA HECHO POR DAN`, HTML/JS puro), que a su vez reproduce las láminas de Canva de Dan (`../REFERENCIAS, FOTOS Y VIDEOS PORTAFOLIO/REFE CANVA`). La versión anterior (página única con scroll) quedó en el commit "snapshot portfolio A".

- WhatsApp: 477 843 6834
- Instagram: `daniagarcia__` (confirmado)
- Logo (dic 2026): luna con "~DAN.", en `public/img/logo-dan-negro.webp` y `logo-dan-blanco.webp` (fondos oscuros). Original: carpeta "Logotipo" del Drive del proyecto. Sustituye en todo el sitio al logo anterior y a la mariposa "Art Design"
- Repo: `DiegoRojas8509/daniagarcia`

## Stack
Next.js 15 (App Router) + React 19 + TypeScript, CSS propio en `src/app/globals.css`, sin Tailwind. Export estático (`out/`) para Cloudflare Pages: **ningún archivo puede pasar de 25 MB**.

```bash
npm run dev      # desarrollo
npm run build    # genera out/
```

## Estructura
| Ruta | Qué es |
|---|---|
| `/` | Collage de fotos. Al pasar por un rol se resaltan sus fotos; las que tienen ▶ reproducen un film ahí mismo |
| `/audiovisual`, `/creativa`, `/arte` | Láminas de trabajo, una por pantalla: `/arte/2`, `/arte/3`… |
| `/quien-soy` | Bio con subrayados y círculos que se dibujan a mano |
| `/modelo` | Fotos y ficha (la ficha aparece cuando tenga datos) |
| `/servicios` | Se encierran servicios y se arma el mensaje de WhatsApp |
| `/contacto` | Página negra con teléfono e Instagram en su letra |
| `/actriz` | Oculta en el inicio hasta que haya un video |

- **`src/content/book.ts`**: TODO el contenido (textos, posiciones, créditos, alt). Para cambiar contenido casi siempre basta este archivo.
- `src/components/Marco.tsx`: barra inferior y teclado (← → Esc). `Lamina.tsx`: dibuja una lámina. `Inicio.tsx`: el collage.
- `src/lib/trazos.ts`: trazos a mano. `src/lib/hoja.ts`: posiciones.

## Reglas de diseño
- Cada página es una **hoja de 700 × 504**, las medidas de Canva; `--u` la escala a la pantalla. Las posiciones de `book.ts` están en esas unidades. En celular vertical las láminas pasan a columnas.
- Fondo `#f4f4f4`, tinta negra, líneas finas. El color entra solo por las fotos.
- Tipografía: Figtree (local). **La letra de Dan son imágenes en `public/frases` (el nombre del archivo es lo que dice), nunca una fuente parecida.** Se colocan en las láminas con `frases` en `book.ts`. Sin usar todavía: `event-planner`, `eventos`, `pasarelas`, `arte`
- Films en silencio y en bucle dentro de las láminas; con sonido al tocarlos en el inicio.

## Medios
Originales en `../REFERENCIAS, FOTOS Y VIDEOS PORTAFOLIO`. En la web: 720 px de ancho los verticales, 1280 los horizontales, H.264 CRF 25.

| Web | Original |
|---|---|
| linterna | BTS AMAIA 2 |
| amaia | BTS.AMAIA |
| cocina | Video DAN Personal |
| atl | MellonCollie.REEL |
| te | Undíadeté |
| teatro | Teatro |
| imagen | María - Diseño de Imagen |
| agua | Video FAV DAN (el original mide solo 720 px) |
| lentes, ventana | **sin original: están en baja calidad** |

## Pendientes
- [ ] Conseguir los originales de `lentes` y `ventana`
- [ ] Cambiar las fotos copiadas del B por los originales (REFERENCIAS y Drive) y pasarlas a WebP
- [ ] Inicio con movimiento: las 4 fotos con film se reproducen solas, en silencio (por confirmar con Diego)
- [ ] Datos de la ficha de modelo, video de presentación y reel de actriz
- [ ] Decidir si entran los films sin usar: Mezclilla NF (sale en la lámina 7 de Canva), Model NF, Alejandro Peña, Ejercicio Umeri, yellow shadow
