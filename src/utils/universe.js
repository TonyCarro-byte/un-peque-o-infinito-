/**
 * Configuración y utilidades del universo dinámico.
 *
 * Las distancias se expresan en píxeles CSS y los tiempos en segundos.
 * Centralizar estos valores permite ajustar el fondo sin tocar los componentes
 * de React ni dispersar números arbitrarios por el código.
 */

export const UNIVERSE_CONFIG = {
  canvas: {
    // Límite de densidad de píxeles para evitar canvas enormes en pantallas 3x/4x.
    maxDevicePixelRatio: 2,
  },
  stars: {
    // Densidad en estrellas por píxel cuadrado. En móvil se reduce la cantidad.
    desktopDensity: 0.00032,
    mobileDensity: 0.00028,
    mobileBreakpoint: 768,
    minCount: 70,
    maxCount: 520,
    maxMobileCount: 240,
    layers: {
      far: {
        share: 0.58, // proporción del total de estrellas
        radius: [0.35, 0.8], // radio en píxeles CSS
        alpha: [0.16, 0.4], // opacidad base
        twinkleSpeed: [0.25, 0.9], // radianes por segundo
        twinkleAmplitude: [0.12, 0.3], // variación relativa de opacidad
        driftSpeed: [0.04, 0.14], // desplazamiento ambiental en px/s
        parallax: 0.22, // multiplicador del desplazamiento por cursor
        haloScale: 0, // 0 = sin halo; > 0 = tamaño relativo al radio
      },
      mid: {
        share: 0.3,
        radius: [0.6, 1.25],
        alpha: [0.3, 0.62],
        twinkleSpeed: [0.2, 0.75],
        twinkleAmplitude: [0.16, 0.36],
        driftSpeed: [0.1, 0.28],
        parallax: 0.55,
        haloScale: 0,
      },
      near: {
        share: 0.12,
        radius: [1, 1.9],
        alpha: [0.55, 0.9],
        twinkleSpeed: [0.15, 0.55],
        twinkleAmplitude: [0.1, 0.24],
        driftSpeed: [0.18, 0.45],
        parallax: 1,
        haloScale: 6.5,
      },
    },
    colors: [
      // El peso relativo decide la probabilidad de cada tono.
      { rgb: '244, 238, 232', weight: 60 },
      { rgb: '185, 167, 224', weight: 26 },
      { rgb: '221, 169, 207', weight: 14 },
    ],
  },
  particles: {
    // Las partículas ambientales son pocas para no parecer nieve o confeti.
    desktopCount: 14,
    mobileCount: 7,
    radius: [0.8, 2.1], // radio en píxeles CSS
    alpha: [0.06, 0.18], // opacidad baja para no competir con las estrellas
    speed: [1.5, 4.5], // desplazamiento lento en px/s
    sway: [5, 12], // amplitud del vaivén horizontal en px
    swaySpeed: [0.12, 0.32], // velocidad del vaivén en rad/s
    colors: ['244, 238, 232', '185, 167, 224', '221, 169, 207'],
  },
  parallax: {
    // Desplazamiento máximo de la capa más cercana, en píxeles CSS.
    maxOffset: 18,
    // Velocidad de interpolación (1/s). Un valor mayor responde más rápido.
    smoothing: 4.5,
    finePointerQuery: '(pointer: fine) and (hover: hover)',
  },
  meteor: {
    minDelay: 6, // segundos mínimos entre apariciones
    maxDelay: 14, // segundos máximos entre apariciones
    minDuration: 0.8, // duración mínima visible, en segundos
    maxDuration: 1.3, // duración máxima visible, en segundos
    minSpeed: 380, // velocidad mínima, en px/s
    maxSpeed: 620, // velocidad máxima, en px/s
    minLength: 130, // longitud mínima de la estela, en px
    maxLength: 260, // longitud máxima de la estela, en px
    width: [1, 2.2], // grosor de la estela, en px
    maxConcurrent: 1, // como máximo una estrella fugaz a la vez
  },
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}

export function randomBetween(min, max) {
  return min + Math.random() * (max - min)
}

export function pickWeighted(items) {
  const total = items.reduce((sum, item) => sum + item.weight, 0)
  let threshold = Math.random() * total

  for (const item of items) {
    threshold -= item.weight
    if (threshold <= 0) return item
  }

  return items[items.length - 1]
}

export function isMobileViewport(width) {
  return width <= UNIVERSE_CONFIG.stars.mobileBreakpoint
}

export function getStarCount(width, height, isMobile) {
  const config = UNIVERSE_CONFIG.stars
  const density = isMobile ? config.mobileDensity : config.desktopDensity
  const max = isMobile ? config.maxMobileCount : config.maxCount
  return clamp(Math.round(width * height * density), config.minCount, max)
}

function createStar(width, height, layer, layerName) {
  const angle = randomBetween(0, Math.PI * 2)
  const speed = randomBetween(layer.driftSpeed[0], layer.driftSpeed[1])
  const color = pickWeighted(UNIVERSE_CONFIG.stars.colors)

  return {
    x: randomBetween(0, width),
    y: randomBetween(0, height),
    radius: randomBetween(layer.radius[0], layer.radius[1]),
    alpha: randomBetween(layer.alpha[0], layer.alpha[1]),
    color: color.rgb,
    phase: randomBetween(0, Math.PI * 2),
    twinkleSpeed: randomBetween(
      layer.twinkleSpeed[0],
      layer.twinkleSpeed[1],
    ),
    twinkleAmplitude: randomBetween(
      layer.twinkleAmplitude[0],
      layer.twinkleAmplitude[1],
    ),
    driftX: Math.cos(angle) * speed,
    driftY: Math.sin(angle) * speed,
    parallax: layer.parallax,
    haloScale: layer.haloScale,
    layer: layerName,
  }
}

export function createStars(width, height, isMobile) {
  const count = getStarCount(width, height, isMobile)
  const layerNames = Object.keys(UNIVERSE_CONFIG.stars.layers)
  const stars = []
  let remaining = count

  layerNames.forEach((layerName, index) => {
    const layer = UNIVERSE_CONFIG.stars.layers[layerName]
    const layerCount =
      index === layerNames.length - 1
        ? remaining
        : Math.round(count * layer.share)

    remaining -= layerCount

    for (let i = 0; i < layerCount; i += 1) {
      stars.push(createStar(width, height, layer, layerName))
    }
  })

  return stars
}

export function createParticles(width, height, isMobile) {
  const config = UNIVERSE_CONFIG.particles
  const count = isMobile ? config.mobileCount : config.desktopCount

  return Array.from({ length: count }, () => {
    // Movimiento predominantemente ascendente y diagonal: evita la lectura de
    // lluvia o nieve.
    const angle = randomBetween(-Math.PI * 0.85, -Math.PI * 0.15)
    const speed = randomBetween(config.speed[0], config.speed[1])

    return {
      x: randomBetween(0, width),
      y: randomBetween(0, height),
      radius: randomBetween(config.radius[0], config.radius[1]),
      alpha: randomBetween(config.alpha[0], config.alpha[1]),
      color: config.colors[Math.floor(Math.random() * config.colors.length)],
      driftX: Math.cos(angle) * speed,
      driftY: Math.sin(angle) * speed,
      swayAmplitude: randomBetween(config.sway[0], config.sway[1]),
      swaySpeed: randomBetween(config.swaySpeed[0], config.swaySpeed[1]),
      swayPhase: randomBetween(0, Math.PI * 2),
    }
  })
}

export function createMeteor(width, height) {
  const config = UNIVERSE_CONFIG.meteor
  const direction = Math.random() < 0.5 ? -1 : 1
  const angle = randomBetween(Math.PI * 0.18, Math.PI * 0.32)
  const speed = randomBetween(config.minSpeed, config.maxSpeed)
  const startX =
    direction === 1
      ? randomBetween(-0.08 * width, 0.55 * width)
      : randomBetween(0.45 * width, 1.08 * width)

  return {
    x: startX,
    y: randomBetween(-0.1 * height, 0.3 * height),
    vx: Math.cos(angle) * speed * direction,
    vy: Math.sin(angle) * speed,
    age: 0,
    duration: randomBetween(config.minDuration, config.maxDuration),
    length: randomBetween(config.minLength, config.maxLength),
    width: randomBetween(config.width[0], config.width[1]),
  }
}
