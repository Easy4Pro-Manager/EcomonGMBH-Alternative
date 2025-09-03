<template>
  <canvas ref="particleCanvas" class="particle-canvas"></canvas>
</template>

<script>
import { ref, onMounted, onBeforeUnmount } from 'vue'

export default {
  name: 'ParticleBackground',
  props: {
    particleCount: {
      type: Number,
      default: 100,
    },
    connectionDistance: {
      type: Number,
      default: 80,
    },
    particleSpeed: {
      type: Number,
      default: 0.25, // Base speed modifier
    },
    particleColor: {
      type: String,
      default: 'blue', // 'blue', 'white', or 'custom'
    },
    customColor: {
      type: Object,
      default: () => ({ r: 100, g: 100, b: 255 }),
    },
  },
  setup(props) {
    const particleCanvas = ref(null)
    let animationFrameId = null
    let particles = []
    let ctx = null
    let isComponentMounted = true

    // Function to get particle color based on props
    const getParticleColor = () => {
      const opacity = Math.random() * 0.5 + 0.2

      if (props.particleColor === 'white') {
        return `rgba(255, 255, 255, ${opacity})`
      } else if (props.particleColor === 'custom' && props.customColor) {
        const { r, g, b } = props.customColor
        return `rgba(${r}, ${g}, ${b}, ${opacity})`
      } else {
        // Default blue color with slight variation
        return `rgba(${Math.floor(Math.random() * 80) + 80}, ${Math.floor(Math.random() * 80) + 80}, 255, ${opacity})`
      }
    }

    // Initialize particles with improved performance
    const createParticles = () => {
      const canvas = particleCanvas.value
      if (!canvas) return

      const { width, height } = canvas
      particles = []

      for (let i = 0; i < props.particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.5 + 0.5,
          color: getParticleColor(),
          speedX: (Math.random() - 0.5) * props.particleSpeed * 2,
          speedY: (Math.random() - 0.5) * props.particleSpeed * 2,
        })
      }
    }

    // Handle canvas resize efficiently
    const resizeCanvas = () => {
      const canvas = particleCanvas.value
      if (!canvas) return

      // Only resize if dimensions have changed (prevents unnecessary redraws)
      if (canvas.width !== canvas.offsetWidth || canvas.height !== canvas.offsetHeight) {
        canvas.width = canvas.offsetWidth
        canvas.height = canvas.offsetHeight
        createParticles()
      }
    }

    // Draw connections between particles with optimized calculations
    const drawConnections = () => {
      if (!ctx) return

      const { connectionDistance } = props

      ctx.lineWidth = 0.3

      // Use spatial partitioning for better performance with many particles
      const gridSize = connectionDistance
      const grid = {}

      // Place particles in grid cells
      particles.forEach((p, i) => {
        const cellX = Math.floor(p.x / gridSize)
        const cellY = Math.floor(p.y / gridSize)
        const cellKey = `${cellX},${cellY}`

        if (!grid[cellKey]) {
          grid[cellKey] = []
        }

        grid[cellKey].push({ particle: p, index: i })
      })

      // Check connections only with particles in nearby cells
      particles.forEach((p1, i) => {
        const cellX = Math.floor(p1.x / gridSize)
        const cellY = Math.floor(p1.y / gridSize)

        // Check neighboring cells (including current cell)
        for (let nx = cellX - 1; nx <= cellX + 1; nx++) {
          for (let ny = cellY - 1; ny <= cellY + 1; ny++) {
            const neighborCellKey = `${nx},${ny}`
            const cellParticles = grid[neighborCellKey] || []

            // Check particles in this cell
            cellParticles.forEach(({ particle: p2, index: j }) => {
              // Only check each pair once and avoid self-checking
              if (j <= i) return

              const dx = p1.x - p2.x
              const dy = p1.y - p2.y
              const distance = Math.sqrt(dx * dx + dy * dy)

              if (distance < connectionDistance) {
                const opacity = 1 - distance / connectionDistance
                ctx.strokeStyle = `rgba(100, 100, 255, ${opacity * 0.5})`

                ctx.beginPath()
                ctx.moveTo(p1.x, p1.y)
                ctx.lineTo(p2.x, p2.y)
                ctx.stroke()
              }
            })
          }
        }
      })
    }

    // Animation loop with performance optimizations
    const animate = () => {
      if (!ctx || !isComponentMounted) return

      ctx.clearRect(0, 0, particleCanvas.value.width, particleCanvas.value.height)

      const canvasWidth = particleCanvas.value.width
      const canvasHeight = particleCanvas.value.height

      // Update and draw particles with improved performance
      particles.forEach((p) => {
        // Move particles
        p.x += p.speedX
        p.y += p.speedY

        // Wrap around edges with boundary checking
        if (p.x < 0) p.x = canvasWidth
        if (p.x > canvasWidth) p.x = 0
        if (p.y < 0) p.y = canvasHeight
        if (p.y > canvasHeight) p.y = 0

        // Draw particle
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.fill()
      })

      // Draw connections between particles
      drawConnections()

      // Request next frame if component is still mounted
      if (isComponentMounted) {
        animationFrameId = requestAnimationFrame(animate)
      }
    }

    // Initialize the particle system
    const initParticles = () => {
      try {
        const canvas = particleCanvas.value
        if (!canvas) return () => {}

        ctx = canvas.getContext('2d', { alpha: true })
        if (!ctx) return () => {}

        // Initial canvas setup
        resizeCanvas()

        // Setup resize listener with debounce
        let resizeTimer
        const handleResize = () => {
          clearTimeout(resizeTimer)
          resizeTimer = setTimeout(resizeCanvas, 100)
        }

        window.addEventListener('resize', handleResize)

        // Create initial particles
        createParticles()

        // Start animation
        animate()

        // Return cleanup function
        return () => {
          isComponentMounted = false
          window.removeEventListener('resize', handleResize)
          if (animationFrameId) {
            cancelAnimationFrame(animationFrameId)
          }
        }
      } catch (error) {
        console.error('Failed to initialize particles:', error)
        return () => {}
      }
    }

    onMounted(() => {
      const cleanup = initParticles()

      onBeforeUnmount(() => {
        isComponentMounted = false
        if (cleanup) cleanup()
      })
    })

    return {
      particleCanvas,
    }
  },
}
</script>

<style scoped>
.particle-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  background-color: transparent;
}
</style>
