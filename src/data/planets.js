/**
 * Configuración visual de los planetas de la etapa 6.
 *
 * Los nombres y las dedicatorias viven en `messages.js`; aquí solo se guardan
 * colores, textura, anillos y posición dentro del sistema. De este modo el
 * contenido romántico puede editarse sin tocar la composición visual.
 */

export const planetVisuals = {
  affection: {
    variant: 'soft',
    x: 18,
    y: 33,
    colors: {
      light: '#f2bccf',
      mid: '#e5a2bb',
      deep: '#71334f',
      shadow: '#3a1728',
      atmosphere: '#e5a2bb',
      detail: '#f8dce7',
    },
  },
  admiration: {
    variant: 'ringed',
    x: 52,
    y: 16,
    colors: {
      light: '#d8c6f6',
      mid: '#b99ae9',
      deep: '#503577',
      shadow: '#281940',
      atmosphere: '#b99ae9',
      detail: '#eadffb',
    },
    ring: {
      tilt: -18,
      back: '#6e4e9c',
      front: '#c7a8ef',
      highlight: '#efe6fc',
    },
  },
  peace: {
    variant: 'fluid',
    x: 84,
    y: 39,
    colors: {
      light: '#bfe3f5',
      mid: '#91c9e7',
      deep: '#29446f',
      shadow: '#16263f',
      atmosphere: '#91c9e7',
      detail: '#ddf1fa',
    },
  },
  hope: {
    variant: 'warm',
    x: 70,
    y: 76,
    colors: {
      light: '#fbe3bc',
      mid: '#f3ce94',
      deep: '#925943',
      shadow: '#4e2c22',
      atmosphere: '#f3ce94',
      detail: '#fdf0d8',
    },
  },
  mystery: {
    variant: 'nebula',
    x: 30,
    y: 78,
    colors: {
      light: '#e8c8f7',
      mid: '#d7a3ef',
      deep: '#44315e',
      shadow: '#22172f',
      atmosphere: '#d7a3ef',
      detail: '#f0d9fa',
      nebulaA: '#8b6ac4',
      nebulaB: '#d98fc9',
      nebulaC: '#6d8ed6',
    },
  },
}

export function getPlanetVisual(id) {
  return planetVisuals[id] ?? planetVisuals.affection
}

export default planetVisuals
