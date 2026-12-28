/* ─────────────────────────────────────────────
   AQUÍ SE CAMBIA EL CONTENIDO DEL BOOK.
   Edita solo lo que está entre comillas.
   Las fotos viven en public/img y los films en public/video.
   ───────────────────────────────────────────── */

export type Area = 'audiovisual' | 'creativa' | 'arte'
type Caja = [archivo: string, x: number, y: number, ancho: number, alto: number]

export interface Lamina {
  /** líneas horizontales y verticales */
  h?: number[]
  v?: number[]
  film?: Caja
  fotos: Caja[]
  /** palabras con la letra de Dan: archivo de public/frases, x, y, ancho */
  frases?: [string, number, number, number][]
  /** lo que hizo Dan: x, y, lista */
  yo: [number, number, string[]]
  /** dónde va "Film hecho por mí." */
  hecho?: [number, number]
  /** créditos a mano: letra, x, y, ancho, nombre */
  mano: [string, number, number, number, string][]
  sello?: [number, number, number]
}

/** Lámina de una sola foto a toda la pantalla */
export interface LaminaLlena { llena: string }

export interface FotoInicio {
  f: string
  x: number
  y: number
  w: number
  /** x, y, ancho en celular (porcentajes); 0 = no sale en celular */
  cel: [number, number, number] | 0
  /** áreas que resaltan esta foto */
  o: string
  /** página a la que lleva */
  va?: string
  /** film que se reproduce y desde qué segundo */
  film?: string
  s?: number
}

export const DATOS: {
  whatsapp: string
  instagram: string
  presentacion: string
  ficha: Record<string, string>
  actriz: string[]
  servicios: string[]
} = {
  whatsapp: '524778436834',
  instagram: 'daniagarcia__',

  // Tu video de presentación, cuando lo tengas. Ejemplo: '/video/presentacion.mp4'
  presentacion: '',

  // Ficha de modelo: lo que esté vacío no se muestra.
  ficha: { 'Estatura': '', 'Busto': '', 'Cintura': '', 'Cadera': '', 'Calzado': '', 'Ojos': '', 'Cabello': '' },

  // Actriz: en cuanto haya un video aquí, la opción aparece sola en el inicio. Ejemplo: ['/video/reel.mp4']
  actriz: [],

  servicios: ['Dirección creativa', 'Dirección de arte', 'Dirección audiovisual', 'Styling', 'Videografía',
    'Postproducción', 'Diseño de imagen', 'Planeación de eventos', 'Modelaje', 'Actuación']
}

/* ── INICIO ── medidas de tu página de Canva (700 x 504): x, y, ancho.
   cel: x, y, ancho en celular (porcentajes). film + s: qué film se reproduce y desde qué segundo. */
export const INICIO: {
  fotos: FotoInicio[]
  opciones: { t: string; va: string; x: number; y: number; cel: [number, number] }[]
} = {
  fotos: [
    { f: 'estudio', x: 469, y: 33, w: 193, cel: [47, 7, 53], o: 'modelo', va: 'quien-soy' },
    { f: 'i-camas', x: 284, y: 35, w: 67, cel: [58, 48, 17], o: 'audiovisual' },
    { f: 'i-pareja', x: 146, y: 13, w: 113, cel: [24, 3, 31], o: 'audiovisual', film: 'atl', s: 14 },
    { f: 'i-cabello', x: 115, y: 261, w: 43, cel: 0, o: 'audiovisual' },
    { f: 'i-silueta', x: 24, y: 34, w: 128, cel: [0, 9, 37], o: 'audiovisual arte', film: 'ventana', s: 20 },
    { f: 'i-cara', x: 188, y: 71, w: 95, cel: [21, 20, 28], o: 'arte', film: 'imagen', s: 2 },
    { f: 'i-cortina', x: 353, y: 63, w: 142, cel: [2, 62, 36], o: 'audiovisual' },
    { f: 'i-anillo', x: 17, y: 171, w: 96, cel: [3, 37, 26], o: 'creativa' },
    { f: 'i-manos', x: 158, y: 296, w: 119, cel: 0, o: 'audiovisual' },
    { f: 'i-telefono', x: 160, y: 402, w: 80, cel: [70, 74, 27], o: 'audiovisual', film: 'amaia', s: 12 },
    { f: 'i-luna', x: 25, y: 349, w: 139, cel: [0, 79, 37], o: 'creativa' },
    { f: 'traje', x: 279, y: 273, w: 158, cel: [36, 65, 38], o: 'modelo', va: 'modelo' },
    { f: 'i-flor', x: 236, y: 182, w: 81, cel: [32, 39, 21], o: 'creativa' },
    { f: 'i-anillo2', x: 439, y: 290, w: 86, cel: 0, o: 'creativa' }
  ],
  opciones: [
    { t: 'DIRECTORA AUDIOVISUAL', va: 'audiovisual', x: 20, y: 124, cel: [2, 57] },
    { t: 'DIRECTORA CREATIVA', va: 'creativa', x: 18, y: 149, cel: [2, 32.2] },
    { t: 'DIRECTORA DE ARTE', va: 'arte', x: 188, y: 156, cel: [49, 42] },
    { t: 'SERVICIOS', va: 'servicios', x: 139, y: 196, cel: [58, 59.5] },
    { t: 'ACTRIZ', va: 'actriz', x: 139, y: 230, cel: [82, 59.5] },
    { t: 'MODELO', va: 'modelo', x: 400, y: 252, cel: [76, 68] },
    { t: 'CONTACTO', va: 'contacto', x: 479, y: 440, cel: [42, 91.5] }
  ]
}

/* ── PÁGINAS DE TRABAJO ── tus láminas, con las mismas medidas.
   film/foto: [archivo, x, y, ancho, alto] · mano: [letra, x, y, ancho, nombre] · h/v: líneas */
export const LAMINAS: Record<Area, (Lamina | LaminaLlena)[]> = {
  audiovisual: [
    { h: [187], v: [376, 390, 665], film: ['linterna', 30, 234, 440, 220], fotos: [['linterna-1', 350, 83, 194, 169]], frases: [['portafolio.svg', 10, 16, 326], ['cortometrajes.png', 166, 136, 150]],
      yo: [484, 265, ['Dirección General', 'Dirección Creativa', 'Dirección de Arte', 'Styling', 'Videógrafa', 'Postproducción']], hecho: [30, 462], mano: [['camarografo', 510, 12, 148, 'Víctor Mascorro']], sello: [517, 386, 55] },
    { h: [123, 410], v: [594], film: ['amaia', 238, 151, 412, 231], fotos: [['amaia-1', 22, 25, 178, 141], ['amaia-2', 22, 181, 178, 141], ['amaia-3', 22, 338, 178, 141]],
      yo: [209, 20, ['Dirección General', 'Dirección Creativa', 'Dirección de Arte', 'Styling', 'Dirección de Cámara', 'Postproducción']], hecho: [481, 128], mano: [['camarografo', 222, 416, 148, 'Víctor Mascorro'], ['videografo', 426, 416, 110, 'David Absalón']] },
    { h: [437], v: [28, 34, 389], film: ['cocina', 92, 15, 227, 404], fotos: [['cocina-1', 514, 25, 147, 119], ['cocina-2', 401, 50, 112, 178], ['cocina-3', 446, 267, 135, 143]],
      yo: [525, 157, ['Dirección General', 'Dirección Creativa', 'Dirección de Arte', 'Styling', 'Dirección de Cámara', 'Postproducción']], hecho: [276, 441], mano: [['videografo', 38, 442, 110, 'Curre']] },
    { h: [439], v: [234], film: ['atl', 301, 50, 230, 404], fotos: [['atl-1', 15, 34, 205, 111], ['atl-2', 73, 155, 246, 136], ['atl-3', 18, 300, 216, 121]],
      yo: [541, 46, ['Dirección de Arte', 'Dirección Creativa', 'Dirección de Cámara', 'Postproducción']], hecho: [301, 461], mano: [['videografo', 38, 442, 110, 'Cristopher Chinchillas']] },
    { frases: [['videografa.png', 160, 62, 150]], h: [321, 485], v: [50, 133], film: ['lentes', 70, 151, 451, 254], fotos: [['lentes-1', 443, 50, 206, 122]],
      yo: [541, 184, ['Dirección Creativa', 'Dirección de Arte', 'Styling', 'Videógrafa', 'Postproducción']], hecho: [332, 128], mano: [] }
  ],
  creativa: [
    { frases: [['directora-creativa.png', 296, 90, 134], ['vestuario.png', 477, 285, 98]], h: [51, 482], v: [583, 606], film: ['te', 50, 65, 230, 403], fotos: [['te-1', 443, 31, 184, 235], ['te-2', 331, 160, 136, 155]],
      yo: [331, 328, ['Dirección Creativa', 'Dirección de Arte', 'Styling']], hecho: [50, 484], mano: [['fotografo', 441, 410, 100, 'Anthonio Ariza']] },
    { h: [37, 483], v: [97, 430, 442], film: ['teatro', 455, 51, 230, 403], fotos: [['teatro-1', 69, 32, 208, 246], ['teatro-2', 288, 51, 131, 168], ['teatro-3', 40, 279, 114, 175], ['teatro-4', 174, 320, 143, 173]],
      yo: [288, 228, ['Dirección Creativa', 'Dirección de Arte', 'Styling']], hecho: [455, 460], mano: [['fotografo', 322, 322, 100, 'Marce Ayala'], ['gaffer', 322, 396, 92, 'Bruno Galmez']] },
    { fotos: [['joya-1', 0, 0, 173, 504], ['joya-2', 188, 18, 108, 162], ['joya-3', 186, 186, 177, 119], ['joya-4', 406, 40, 119, 179], ['joya-5', 538, 18, 136, 204], ['joya-6', 242, 312, 258, 172], ['joya-7', 512, 235, 169, 252]],
      yo: [301, 14, ['Dirección Creativa', 'Styling']], mano: [['fotografo', 389, 228, 100, 'Chantal Moreno']], frases: [['producto.svg', 194, 310, 32]] },
    { frases: [['stylist.png', 575, 80, 100]], fotos: [['retrato-1', 215, 11, 343, 229], ['retrato-2', 20, 115, 182, 274], ['retrato-3', 322, 247, 176, 247], ['retrato-4', 510, 247, 165, 247]],
      yo: [570, 186, ['Dirección Creativa', 'Dirección de Arte', 'Styling']], mano: [['fotografo', 20, 20, 100, 'Chantal Moreno']] }
  ],
  arte: [
    { frases: [['directora-de-arte.png', 94, 34, 134]], h: [75], v: [68, 85], film: ['ventana', 237, 50, 227, 404], fotos: [['ventana-1', 504, 35, 145, 217]],
      yo: [94, 86, ['Dirección Creativa', 'Dirección de Arte', 'Styling']], hecho: [237, 460], mano: [['fotografo', 485, 394, 100, 'Chantal Moreno']] },
    { llena: 'sofa' },
    { fotos: [['sotano-1', 15, 31, 191, 258], ['sotano-2', 222, 16, 303, 212], ['sotano-3', 50, 300, 266, 177], ['sotano-4', 341, 254, 315, 211]],
      yo: [541, 181, ['Dirección Creativa', 'Dirección de Arte', 'Styling']], mano: [['fotografo', 223, 233, 100, 'Chantal Moreno']] },
    { fotos: [['bodega-1', 35, 12, 184, 276], ['bodega-2', 242, 29, 174, 259], ['bodega-3', 20, 301, 285, 191], ['bodega-4', 440, 139, 235, 352]],
      yo: [314, 298, ['Dirección Creativa', 'Dirección de Arte', 'Styling']], mano: [['fotografo', 441, 44, 100, 'Chantal Moreno']] },
    { frases: [['maquillaje.png', 289, 84, 24]], h: [64, 322], v: [526, 542, 680], film: ['imagen', 50, 50, 227, 404], fotos: [['imagen-1', 456, 77, 211, 168], ['imagen-2', 327, 179, 164, 131]],
      yo: [351, 336, ['Diseño de Imagen Personal']], hecho: [50, 460], mano: [] }
  ]
}

export const NOMBRE: Record<string, string> = {
  audiovisual: 'Directora audiovisual',
  creativa: 'Directora creativa',
  arte: 'Directora de arte',
  modelo: 'Modelo',
  actriz: 'Actriz',
  servicios: 'Servicios',
  contacto: 'Contacto',
  'quien-soy': '¿Quién soy?',
}

/** ancho / alto de las fotos del inicio */
export const PROP: Record<string, number> = {
  estudio: 193 / 256, traje: 158 / 198, 'i-camas': 67 / 84, 'i-pareja': 244 / 134, 'i-cabello': 43 / 54,
  'i-silueta': 264 / 175, 'i-cara': 174 / 138, 'i-cortina': 142 / 123, 'i-anillo': 96 / 145, 'i-manos': 111 / 84,
  'i-telefono': 117 / 141, 'i-luna': 139 / 113, 'i-flor': 81 / 123, 'i-anillo2': 86 / 128,
}

/** ancho / alto de los films que se reproducen en el inicio */
export const FILM: Record<string, number> = {
  amaia: 410 / 230, imagen: 226 / 402, atl: 210 / 402, ventana: 226 / 402,
}

/** Lo que dice cada archivo de public/frases */
export const FRASES: Record<string, string> = {
  'portafolio.svg': 'Portafolio',
  'cortometrajes.png': 'Cortometrajes',
  'producto.svg': 'Producto',
  'videografa.png': 'Videógrafa',
  'directora-creativa.png': 'Directora creativa',
  'vestuario.png': 'Vestuario',
  'stylist.png': 'Stylist',
  'directora-de-arte.png': 'Directora de arte',
  'maquillaje.png': 'Maquillaje',
}

/** Frases verticales: en celular no se muestran */
export const VERTICALES = ['producto.svg', 'maquillaje.png']

/** Descripción de cada foto para lectores de pantalla y buscadores */
export const ALT: Record<string, string> = {
  'linterna-1': 'Dos personas bajo una cobija, iluminadas por una linterna',
  'amaia-1': 'Grupo de oficinistas dentro de un elevador',
  'amaia-2': 'Hombre de traje hablando por celular',
  'amaia-3': 'Siluetas sentadas en una junta',
  'cocina-1': 'Hombre caminando en una cocina',
  'cocina-2': 'Abrazo visto desde la espalda',
  'cocina-3': 'Mujer poniéndole los zapatos a un niño',
  'atl-1': 'Guitarra con el logo de Mellon Collie',
  'atl-2': 'Músicos tocando con luz roja',
  'atl-3': 'Juguete verde sobre una repisa',
  'lentes-1': 'Dos personas de espaldas en una sala oscura',
  'te-1': 'Modelo con un sombrero que es una mesa de té',
  'te-2': 'Detalle de tela con encaje y una taza',
  'teatro-1': 'Prueba de vestuario frente a un telón de estrellas',
  'teatro-2': 'Actor sentado en la oscuridad con camisa clara',
  'teatro-3': 'Joven de traje con un ramo rojo',
  'teatro-4': 'Actor recostado en las butacas del teatro',
  'joya-1': 'Hombre con el rostro cubierto por una hoja',
  'joya-2': 'Mano con anillo de plata',
  'joya-3': 'Mano con anillo de piedra verde',
  'joya-4': 'Collar de plata en el pecho',
  'joya-5': 'Manos con anillos sobre un suéter tejido',
  'joya-6': 'Mano con anillo sobre pantalón de pana',
  'joya-7': 'Manos con anillos sobre tela oscura',
  'retrato-1': 'Hombre recostado en butacas antiguas',
  'retrato-2': 'Retrato de hombre recostado con anillos',
  'retrato-3': 'Retrato de hombre recostado mirando a cámara',
  'retrato-4': 'Hombre con suéter tejido y anillos junto al rostro',
  'ventana-1': 'Perfil de un hombre en blanco y negro',
  'sotano-1': 'Hombre recostado en un sillón bajo una ventana',
  'sotano-2': 'Silueta de pie en un sótano',
  'sotano-3': 'Silueta con las manos en el techo',
  'sotano-4': 'Hombre a contraluz frente a una ventana',
  'bodega-1': 'Hombre de negro sentado en penumbra',
  'bodega-2': 'Hombre de perfil entre sombras',
  'bodega-3': 'Hombre de pie en una bodega industrial',
  'bodega-4': 'Hombre entre herrería en una bodega',
  'imagen-1': 'Maquillaje con brocha en el rostro',
  'imagen-2': 'Maquillaje de labios con pincel',
  sofa: 'Detrás de cámaras: un celular graba las manos del modelo',
}
