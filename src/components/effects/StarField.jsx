import { useEffect, useRef } from 'react'
import useReducedMotion from '../../hooks/useReducedMotion.js'
import {
  UNIVERSE_CONFIG,
  clamp,
  createMeteor,
  createParticles,
  createStars,
  isMobileViewport,
  randomBetween,
} from '../../utils/universe.js'

const HALO_SPRITE_SIZE = 64

/**
 * Pre-renderiza un halo radial una sola vez por color. Dibujar un degradado
 * nuevo para cada estrella en cada fotograma sería innecesariamente costoso.
 */
function createHaloSprite(rgb) {
  const sprite = document.createElement('canvas')
  sprite.width = HALO_SPRITE_SIZE
  sprite.height = HALO_SPRITE_SIZE

  const context = sprite.getContext('2d')
  if (!context) return null

  const center = HALO_SPRITE_SIZE / 2
  const gradient = context.createRadialGradient(
    center,
    center,
    0,
    center,
    center,
    center,
  )

  gradient.addColorStop(0, `rgba(${rgb}, 0.9)`)
  gradient.addColorStop(0.18, `rgba(${rgb}, 0.45)`)
  gradient.addColorStop(0.5, `rgba(${rgb}, 0.12)`)
  gradient.addColorStop(1, `rgba(${rgb}, 0)`)

  context.fillStyle = gradient
  context.fillRect(0, 0, HALO_SPRITE_SIZE, HALO_SPRITE_SIZE)

  return sprite
}

/**
 * Canvas único para estrellas, partículas ambientales y estrellas fugaces.
 * Todo el estado de la animación vive en variables locales del efecto y en
 * referencias, nunca en el estado de React.
 */
function StarField() {
  const canvasRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const context = canvas.getContext('2d')
    if (!context) return undefined

    const config = UNIVERSE_CONFIG
    const haloSprites = new Map()
    const spriteColors = new Set([
      ...config.stars.colors.map((color) => color.rgb),
      ...config.particles.colors,
    ])

    spriteColors.forEach((rgb) => {
      const sprite = createHaloSprite(rgb)
      if (sprite) haloSprites.set(rgb, sprite)
    })

    let width = 0
    let height = 0
    let dpr = 1
    let stars = []
    let particles = []
    let meteors = []
    let time = 0
    let nextMeteorAt = randomBetween(
      config.meteor.minDelay,
      config.meteor.maxDelay,
    )
    let rafId = null
    let resizeRaf = null
    let resizeObserver = null
    let lastTimestamp = 0
    let cancelled = false
    let parallaxTargetX = 0
    let parallaxTargetY = 0
    let parallaxX = 0
    let parallaxY = 0
    let finePointer = null

    const isMobile = () => isMobileViewport(width)
    const prefersStatic = prefersReducedMotion

    const drawStar = (star, twinkle) => {
      const alpha = clamp(star.alpha * twinkle, 0.03, 1)
      const x =
        star.x + parallaxX * config.parallax.maxOffset * star.parallax
      const y =
        star.y + parallaxY * config.parallax.maxOffset * star.parallax

      if (star.haloScale > 0) {
        const halo = haloSprites.get(star.color)
        if (halo) {
          const size = star.radius * star.haloScale * 2
          context.globalAlpha = alpha * 0.45
          context.drawImage(halo, x - size / 2, y - size / 2, size, size)
        }
      }

      context.globalAlpha = alpha
      context.fillStyle = `rgb(${star.color})`
      context.beginPath()
      context.arc(x, y, star.radius, 0, Math.PI * 2)
      context.fill()
    }

    const drawParticle = (particle) => {
      const x =
        particle.x + Math.sin(particle.swayPhase) * particle.swayAmplitude
      const y = particle.y
      const halo = haloSprites.get(particle.color)

      if (halo) {
        const size = particle.radius * 8
        context.globalAlpha = particle.alpha * 0.55
        context.drawImage(halo, x - size / 2, y - size / 2, size, size)
      }

      context.globalAlpha = particle.alpha
      context.fillStyle = `rgb(${particle.color})`
      context.beginPath()
      context.arc(x, y, particle.radius, 0, Math.PI * 2)
      context.fill()
    }

    const drawMeteor = (meteor) => {
      const progress = clamp(meteor.age / meteor.duration, 0, 1)
      const alpha = Math.sin(Math.PI * progress) ** 0.7
      if (alpha <= 0.01) return

      const speed = Math.hypot(meteor.vx, meteor.vy)
      const tailX = meteor.x - (meteor.vx / speed) * meteor.length
      const tailY = meteor.y - (meteor.vy / speed) * meteor.length
      const gradient = context.createLinearGradient(
        meteor.x,
        meteor.y,
        tailX,
        tailY,
      )

      gradient.addColorStop(0, `rgba(244, 238, 232, ${alpha})`)
      gradient.addColorStop(0.18, `rgba(221, 169, 207, ${alpha * 0.8})`)
      gradient.addColorStop(0.65, `rgba(128, 100, 188, ${alpha * 0.25})`)
      gradient.addColorStop(1, 'rgba(128, 100, 188, 0)')

      context.globalAlpha = 1
      context.strokeStyle = gradient
      context.lineWidth = meteor.width
      context.lineCap = 'round'
      context.beginPath()
      context.moveTo(meteor.x, meteor.y)
      context.lineTo(tailX, tailY)
      context.stroke()

      const halo = haloSprites.get('244, 238, 232')
      if (halo) {
        const size = 14
        context.globalAlpha = alpha * 0.75
        context.drawImage(halo, meteor.x - size / 2, meteor.y - size / 2, size, size)
      }
    }

    const drawScene = (staticFrame = false) => {
      context.clearRect(0, 0, width, height)
      context.globalCompositeOperation = 'lighter'

      for (const star of stars) {
        const twinkle = staticFrame
          ? 1
          : 1 +
            Math.sin(time * star.twinkleSpeed + star.phase) *
              star.twinkleAmplitude
        drawStar(star, twinkle)
      }

      for (const particle of particles) {
        drawParticle(particle)
      }

      for (const meteor of meteors) {
        drawMeteor(meteor)
      }

      context.globalAlpha = 1
      context.globalCompositeOperation = 'source-over'
    }

    const wrapCoordinate = (value, max) => {
      const margin = 20
      if (value < -margin) return max + margin
      if (value > max + margin) return -margin
      return value
    }

    const updateScene = (delta) => {
      for (const star of stars) {
        star.x = wrapCoordinate(star.x + star.driftX * delta, width)
        star.y = wrapCoordinate(star.y + star.driftY * delta, height)
      }

      for (const particle of particles) {
        particle.x = wrapCoordinate(particle.x + particle.driftX * delta, width)
        particle.y = wrapCoordinate(
          particle.y + particle.driftY * delta,
          height,
        )
        particle.swayPhase += particle.swaySpeed * delta
      }

      if (
        meteors.length < config.meteor.maxConcurrent &&
        time >= nextMeteorAt
      ) {
        meteors.push(createMeteor(width, height))
        nextMeteorAt =
          time + randomBetween(config.meteor.minDelay, config.meteor.maxDelay)
      }

      if (meteors.length > 0) {
        for (const meteor of meteors) {
          meteor.age += delta
          meteor.x += meteor.vx * delta
          meteor.y += meteor.vy * delta
        }
        meteors = meteors.filter((meteor) => meteor.age < meteor.duration)
      }

      const smoothing = 1 - Math.exp(-config.parallax.smoothing * delta)
      parallaxX += (parallaxTargetX - parallaxX) * smoothing
      parallaxY += (parallaxTargetY - parallaxY) * smoothing
    }

    const frame = (timestamp) => {
      if (cancelled) return
      rafId = null

      const delta =
        lastTimestamp === 0
          ? 0
          : Math.min((timestamp - lastTimestamp) / 1000, 0.05)
      lastTimestamp = timestamp
      time += delta

      updateScene(delta)
      drawScene()

      if (!document.hidden) {
        rafId = requestAnimationFrame(frame)
      }
    }

    const startLoop = () => {
      if (cancelled || prefersStatic || document.hidden || rafId !== null) {
        return
      }

      lastTimestamp = 0
      rafId = requestAnimationFrame(frame)
    }

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId)
        rafId = null
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const nextWidth = Math.max(1, Math.round(rect.width))
      const nextHeight = Math.max(1, Math.round(rect.height))
      const nextDpr = Math.min(
        window.devicePixelRatio || 1,
        config.canvas.maxDevicePixelRatio,
      )

      /*
       * ResizeObserver puede avisar aunque el tamaño no haya cambiado (por
       * ejemplo, al mostrar u ocultar la barra del navegador móvil). Evitar la
       * reinicialización conserva las posiciones de las estrellas y ahorra
       * trabajo de generación.
       */
      if (
        nextWidth === width &&
        nextHeight === height &&
        nextDpr === dpr &&
        stars.length > 0
      ) {
        return
      }

      width = nextWidth
      height = nextHeight
      dpr = nextDpr

      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)

      stars = createStars(width, height, isMobile())
      particles = createParticles(width, height, isMobile())
      meteors = []
      nextMeteorAt =
        time + randomBetween(config.meteor.minDelay, config.meteor.maxDelay)

      if (prefersStatic) {
        drawScene(true)
      }
    }

    const scheduleResize = () => {
      if (resizeRaf !== null) cancelAnimationFrame(resizeRaf)
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = null
        resize()
      })
    }

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return
      if (finePointer && !finePointer.matches) return

      parallaxTargetX = clamp((event.clientX / width) * 2 - 1, -1, 1)
      parallaxTargetY = clamp((event.clientY / height) * 2 - 1, -1, 1)
    }

    const resetParallax = () => {
      parallaxTargetX = 0
      parallaxTargetY = 0
    }

    const handlePointerOut = (event) => {
      // relatedTarget nulo indica que el puntero abandonó la ventana.
      if (!event.relatedTarget) resetParallax()
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop()
      } else {
        startLoop()
      }
    }

    finePointer = window.matchMedia(config.parallax.finePointerQuery)
    resize()

    window.addEventListener('resize', scheduleResize, { passive: true })
    document.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('blur', resetParallax)

    if (typeof ResizeObserver === 'function') {
      resizeObserver = new ResizeObserver(scheduleResize)
      resizeObserver.observe(canvas)
    }

    if (!prefersStatic && finePointer.matches) {
      window.addEventListener('pointermove', handlePointerMove, {
        passive: true,
      })
      window.addEventListener('pointerout', handlePointerOut, {
        passive: true,
      })
      document.documentElement.addEventListener('pointerleave', resetParallax, {
        passive: true,
      })
    }

    if (!prefersStatic) {
      startLoop()
    }

    return () => {
      cancelled = true
      stopLoop()

      if (resizeRaf !== null) {
        cancelAnimationFrame(resizeRaf)
      }

      window.removeEventListener('resize', scheduleResize)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('blur', resetParallax)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerout', handlePointerOut)
      document.documentElement.removeEventListener(
        'pointerleave',
        resetParallax,
      )

      if (resizeObserver) {
        resizeObserver.disconnect()
      }

      haloSprites.clear()
    }
  }, [prefersReducedMotion])

  return (
    <canvas
      ref={canvasRef}
      className="universe__canvas"
      aria-hidden="true"
    />
  )
}

export default StarField
