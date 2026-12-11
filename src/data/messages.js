/**
 * Contenido romántico centralizado de la experiencia.
 *
 * Todos los textos visibles deben vivir aquí para poder editarlos sin tocar
 * la lógica de los componentes. Las categorías de las etapas futuras se dejan
 * preparadas, pero sus arreglos permanecen vacíos hasta que se implementen.
 */

export const welcome = {
  eyebrow: 'Una dedicatoria para ti',
  title: 'Un pequeño infinito',
  message: 'En un universo tan inmenso, qué bonito fue coincidir contigo.',
  cta: 'Iniciar viaje',
  secondary: 'Hay algo que quiero mostrarte...',
}

export const narrative = {
  title: 'Nuestro viaje',
  hint: 'Desliza para continuar',
  back: 'Volver al comienzo',
  navigationLabel: 'Capítulos del viaje',
  chapters: [
    {
      id: 'capitulo-1',
      chapter: 'Capítulo I',
      title: 'Una bonita coincidencia',
      message:
        'Entre tantas personas, tantos lugares y tantos caminos, qué bonito fue encontrar el tuyo.',
      secondary:
        'De todas las posibilidades que existían, hubo una que permitió que coincidiéramos.',
      visual: 'coincidence',
      indicator: 'I',
      indicatorLabel: 'Capítulo I: Una bonita coincidencia',
    },
    {
      id: 'capitulo-2',
      chapter: 'Capítulo II',
      title: 'Una luz diferente',
      message:
        'Hay personas que llegan sin hacer ruido, pero terminan iluminándolo todo.',
      secondary:
        'Y hay algo en tu forma de ser que hace que incluso lo más sencillo se sienta especial.',
      visual: 'light',
      indicator: 'II',
      indicatorLabel: 'Capítulo II: Una luz diferente',
    },
    {
      id: 'capitulo-3',
      chapter: 'Capítulo III',
      title: 'Un pequeño infinito',
      message:
        'Quizás no necesitemos todo el universo, sino pequeños momentos que se sientan infinitos.',
      secondary:
        'Porque a veces, las cosas más bonitas están en los detalles más pequeños.',
      visual: 'infinity',
      indicator: 'III',
      indicatorLabel: 'Capítulo III: Un pequeño infinito',
    },
  ],
  transition: {
    id: 'transicion',
    chapter: null,
    title: 'Hay algo escrito en las estrellas...',
    message: 'Y cada una guarda algo que quiero decirte.',
    secondary: null,
    visual: 'constellation',
    indicator: '✦',
    indicatorLabel: 'Transición: Hay algo escrito en las estrellas',
  },
}

export const constellation = {
  id: 'constelacion',
  chapter: 'Capítulo IV',
  title: 'Tu constelación',
  prelude: narrative.transition.title,
  intro: 'Cada estrella guarda algo que quiero decirte.',
  indicator: 'IV',
  indicatorLabel: 'Capítulo IV: Tu constelación',
  prompt: 'Selecciona una estrella para descubrir su mensaje.',
  mapLabel: 'Mapa de la constelación',
  progressLabel: 'Estrellas descubiertas',
  progressText: (count, total) => `${count} de ${total} estrellas descubiertas`,
  starLabel: 'Estrella',
  discoveredLabel: 'Descubierta',
  pendingLabel: 'Sin descubrir',
  completion: {
    title: 'Ahora todas brillan.',
    message:
      'Y aun así, ninguna ilumina mi universo de la misma manera que tú.',
  },
  stars: [
    {
      id: 'estrella-1',
      title: 'Tu sonrisa',
      message:
        'Hay sonrisas capaces de iluminar hasta la noche más oscura.',
      x: 14,
      y: 51,
    },
    {
      id: 'estrella-2',
      title: 'Tu forma de ser',
      message:
        'Hay algo en tu manera de ser que hace especial lo cotidiano.',
      x: 27,
      y: 20,
    },
    {
      id: 'estrella-3',
      title: 'Tu compañía',
      message: 'Hay momentos que son bonitos simplemente porque estás tú.',
      x: 51,
      y: 34,
    },
    {
      id: 'estrella-4',
      title: 'Tu esencia',
      message: 'No necesitas parecerte a nadie para brillar.',
      x: 77,
      y: 15,
    },
    {
      id: 'estrella-5',
      title: 'Una coincidencia',
      message:
        'Entre tantas posibilidades, qué bonito fue coincidir contigo.',
      x: 85,
      y: 58,
    },
    {
      id: 'estrella-6',
      title: 'Un deseo',
      message: 'Que la vida nos regale muchos momentos más.',
      x: 61,
      y: 82,
    },
    {
      id: 'estrella-7',
      title: 'Para ti',
      message:
        'Entre todas las estrellas, hay una que siempre me recuerda a ti.',
      x: 30,
      y: 80,
    },
  ],
  connections: [
    ['estrella-1', 'estrella-2'],
    ['estrella-2', 'estrella-3'],
    ['estrella-3', 'estrella-4'],
    ['estrella-4', 'estrella-5'],
    ['estrella-5', 'estrella-6'],
    ['estrella-6', 'estrella-7'],
    ['estrella-7', 'estrella-1'],
    ['estrella-3', 'estrella-6'],
  ],
}

export const planets = {
  id: 'planetas',
  chapter: 'Capítulo V',
  title: 'Mi pequeño universo',
  intro: 'Si los sentimientos fueran planetas, así se vería mi universo.',
  indicator: 'V',
  indicatorLabel: 'Capítulo V: Mi pequeño universo',
  systemLabel: 'Sistema planetario de los sentimientos',
  selectorLabel: 'Selecciona un planeta',
  sentimentLabel: 'Sentimiento',
  positionLabel: (index, total) => `Planeta ${index} de ${total}`,
  previous: 'Anterior',
  next: 'Siguiente',
  previousLabel: 'Planeta anterior',
  nextLabel: 'Planeta siguiente',
  items: [
    {
      id: 'affection',
      name: 'Cariño',
      message:
        'Hay pequeños detalles que, sin darte cuenta, hacen más bonito mi mundo.',
    },
    {
      id: 'admiration',
      name: 'Admiración',
      message:
        'Hay algo maravilloso en tu manera de ser, incluso cuando tú no consigues verlo.',
    },
    {
      id: 'peace',
      name: 'Tranquilidad',
      message:
        'Hay compañías que se sienten como un pequeño refugio en medio del ruido.',
    },
    {
      id: 'hope',
      name: 'Ilusión',
      message:
        'Qué bonito pensar en todos esos momentos que todavía están por llegar.',
    },
    {
      id: 'mystery',
      name: 'Lo inexplicable',
      message:
        'Hay cosas que ni siquiera todas las palabras del universo podrían explicar.',
    },
  ],
}

export const dedication = {
  id: 'dedicatoria',
  chapter: 'Capítulo VI',
  title: 'Más allá de las estrellas',
  intro:
    'Hemos recorrido un pequeño universo, pero todavía hay algo que quiero decirte.',
  indicator: 'VI',
  indicatorLabel: 'Capítulo VI: Más allá de las estrellas',
  reserved: 'Un pequeño mensaje reservado para ti.',
  open: 'Abrir carta',
  opening: 'Abriendo la carta...',
  back: 'Volver al comienzo',
  greeting: 'Para ti...',
  paragraphs: [
    'En un universo tan inmenso, lleno de posibilidades y caminos diferentes, me alegra haber coincidido contigo.',
    'Quizás las palabras no siempre sean suficientes para expresar lo que alguien significa, pero quería encontrar una forma diferente de intentarlo.',
    'Por eso construí este pequeño universo. Para recordarte que hay algo muy bonito en tu existencia y que, entre tantas estrellas, también tienes una luz propia.',
    'Cada estrella, cada planeta y cada pequeño detalle de este viaje guarda algo que quería decirte.',
    'Espero que, cuando recuerdes este pequeño universo, recuerdes también lo especial que puede ser simplemente coincidir con alguien.',
  ],
  farewell: 'Gracias por ser tú.',
  signature: 'Con cariño, para ti.',
  closing: {
    title: 'Entre infinitas posibilidades...',
    message: 'Qué bonito fue coincidir contigo.',
    secondary: 'Este pequeño universo siempre tendrá un lugar para ti.',
    signature: 'Hecho especialmente para ti.',
  },
  restart: 'Volver a vivir este viaje',
}

const messages = {
  welcome,
  narrative,
  constellation,
  planets,
  dedication,
}

export default messages
