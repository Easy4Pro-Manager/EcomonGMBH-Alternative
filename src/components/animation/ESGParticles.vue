<template>
  <canvas ref="particleCanvas" class="absolute-full"></canvas>
</template>

<script>
export default {
  name: 'ESGParticles',

  props: {
    contentPadding: {
      type: Number,
      default: 50,
    },
    contentMaxWidth: {
      type: Number,
      default: 650, // Added to match your content container's max-width
    },
    particleDensity: {
      type: Number,
      default: 25000, // Lower numbers = more particles
    },
    cornerBias: {
      type: Number,
      default: 0.5, // 0 = no corner bias, 1 = strong corner bias
    },
  },

  data() {
    return {
      dimensions: {
        width: 0,
        height: 0,
      },
      particles: [],
      animationFrame: null,
      time: 0,
      particleTypes: ['E', 'S', 'G', 'leaf'],
    }
  },

  mounted() {
    this.initCanvas()
    window.addEventListener('resize', this.updateDimensions)

    this.$nextTick(() => {
      this.updateDimensions()
      this.createParticles()
      this.animate()
    })
  },

  beforeUnmount() {
    window.removeEventListener('resize', this.updateDimensions)
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame)
    }
  },

  methods: {
    initCanvas() {
      this.canvas = this.$refs.particleCanvas
      this.ctx = this.canvas.getContext('2d')
    },

    updateDimensions() {
      if (!this.canvas || !this.canvas.parentElement) return

      const { offsetWidth, offsetHeight } = this.canvas.parentElement
      this.dimensions = {
        width: offsetWidth,
        height: offsetHeight,
      }

      this.canvas.width = offsetWidth
      this.canvas.height = offsetHeight

      this.createParticles()
    },

    createParticles() {
      const { width, height } = this.dimensions
      const count = Math.floor((width * height) / this.particleDensity)
      this.particles = []

      // Calculate the content safe zone (area where particles are not allowed)
      // Center the safe zone horizontally
      const contentWidth = Math.min(this.contentMaxWidth, width - 2 * this.contentPadding)
      const leftPadding = (width - contentWidth) / 2

      const safeZone = {
        x: leftPadding,
        y: this.contentPadding,
        width: contentWidth,
        height: height - 2 * this.contentPadding,
      }

      // Create particles distributed across the entire background
      for (let i = 0; i < count; i++) {
        const type = this.particleTypes[Math.floor(Math.random() * this.particleTypes.length)]
        const isText = ['E', 'S', 'G'].includes(type)
        const category = this.getParticleCategory(type)

        // Generate position with optional corner bias
        let x, y
        const isCornerParticle = Math.random() < this.cornerBias

        if (isCornerParticle) {
          // Bias towards corners
          const cornerWidth = width * 0.3
          const cornerHeight = height * 0.3
          const corner = Math.floor(Math.random() * 4)

          switch (corner) {
            case 0: // Top-left
              x = Math.random() * cornerWidth
              y = Math.random() * cornerHeight
              break
            case 1: // Top-right
              x = width - Math.random() * cornerWidth
              y = Math.random() * cornerHeight
              break
            case 2: // Bottom-left
              x = Math.random() * cornerWidth
              y = height - Math.random() * cornerHeight
              break
            case 3: // Bottom-right
              x = width - Math.random() * cornerWidth
              y = height - Math.random() * cornerHeight
              break
          }
        } else {
          // Random position anywhere
          x = Math.random() * width
          y = Math.random() * height
        }

        // Ensure particle doesn't start in the safe zone
        if (
          x > safeZone.x &&
          x < safeZone.x + safeZone.width &&
          y > safeZone.y &&
          y < safeZone.y + safeZone.height
        ) {
          // Push particle to the nearest edge of safe zone
          const distLeft = x - safeZone.x
          const distRight = safeZone.x + safeZone.width - x
          const distTop = y - safeZone.y
          const distBottom = safeZone.y + safeZone.height - y

          const minDist = Math.min(distLeft, distRight, distTop, distBottom)

          if (minDist === distLeft) x = safeZone.x
          else if (minDist === distRight) x = safeZone.x + safeZone.width
          else if (minDist === distTop) y = safeZone.y
          else y = safeZone.y + safeZone.height
        }

        this.particles.push({
          x: x,
          y: y,
          size: isText ? 15 + Math.random() * 5 : 15 + Math.random() * 3,
          type: type,
          category: category,
          speed: 0.1 + Math.random() * 0.3,
          vector: {
            x: Math.cos(Math.random() * Math.PI * 2) * 0.3,
            y: Math.sin(Math.random() * Math.PI * 2) * 0.3,
          },
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.01,
          opacity: 0.4 + Math.random() * 0.4,
          pulseRate: 0.3 + Math.random() * 0.5,
          isCornerParticle: isCornerParticle,
        })
      }
    },

    getParticleCategory(type) {
      if (['E', 'leaf'].includes(type)) {
        return 'environmental'
      } else if (['S'].includes(type)) {
        return 'social'
      } else {
        return 'governance'
      }
    },

    getColorForCategory(category, opacity = 1) {
      if (category === 'environmental') {
        return `rgba(76, 175, 80, ${opacity})`
      } else if (category === 'social') {
        return `rgba(244, 67, 54, ${opacity})`
      } else {
        return `rgba(33, 150, 243, ${opacity})`
      }
    },

    drawESGIcon(type, x, y, size, rotation, color) {
      const ctx = this.ctx
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rotation)
      ctx.fillStyle = color
      ctx.strokeStyle = color
      ctx.lineWidth = 1

      switch (type) {
        case 'E':
          ctx.font = `${size}px Arial`
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.fillText('E', 0, 0)
          break

        case 'S':
          ctx.font = `${size}px Arial`
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.fillText('S', 0, 0)
          break

        case 'G':
          ctx.font = `${size}px Arial`
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.fillText('G', 0, 0)
          break

        case 'leaf': {
          const leafSize = size / 2
          ctx.beginPath()
          ctx.moveTo(0, -leafSize)
          ctx.bezierCurveTo(leafSize, -leafSize, leafSize, leafSize, 0, leafSize)
          ctx.bezierCurveTo(-leafSize, leafSize, -leafSize, -leafSize, 0, -leafSize)
          ctx.fill()
          ctx.beginPath()
          ctx.moveTo(0, leafSize)
          ctx.lineTo(0, leafSize * 1.8)
          ctx.stroke()
          break
        }
      }

      ctx.restore()
    },

    animate() {
      if (!this.canvas || !this.ctx || this.particles.length === 0) {
        this.animationFrame = requestAnimationFrame(this.animate)
        return
      }

      this.time += 0.01

      const { width, height } = this.dimensions
      this.ctx.fillStyle = 'rgba(245, 245, 245, 0.2)'
      this.ctx.fillRect(0, 0, width, height)

      // Calculate the content safe zone (centered horizontally)
      const contentWidth = Math.min(this.contentMaxWidth, width - 2 * this.contentPadding)
      const leftPadding = (width - contentWidth) / 2

      const safeZone = {
        x: leftPadding,
        y: this.contentPadding,
        width: contentWidth,
        height: height - 2 * this.contentPadding,
      }

      // Update and draw particles
      this.particles.forEach((particle, index) => {
        particle.vector.x += Math.sin(this.time / 3 + index) * 0.005
        particle.vector.y += Math.cos(this.time / 4 + index * 1.2) * 0.005

        // Normalize vector to maintain consistent speed
        const vectorMagnitude = Math.sqrt(
          particle.vector.x * particle.vector.x + particle.vector.y * particle.vector.y,
        )
        particle.vector.x = (particle.vector.x / vectorMagnitude) * particle.speed
        particle.vector.y = (particle.vector.y / vectorMagnitude) * particle.speed

        // Update position
        const newX = particle.x + particle.vector.x
        const newY = particle.y + particle.vector.y

        // Check if particle would enter the safe zone or go out of bounds
        const wouldEnterSafeZone =
          newX > safeZone.x &&
          newX < safeZone.x + safeZone.width &&
          newY > safeZone.y &&
          newY < safeZone.y + safeZone.height

        const wouldLeaveBounds = newX < 0 || newX > width || newY < 0 || newY > height

        if (wouldEnterSafeZone || wouldLeaveBounds) {
          // Reverse direction with a slight randomization to prevent getting stuck
          particle.vector.x = -particle.vector.x + (Math.random() - 0.5) * 0.1
          particle.vector.y = -particle.vector.y + (Math.random() - 0.5) * 0.1
        } else {
          // Update position if valid
          particle.x = newX
          particle.y = newY
        }

        // Update rotation
        particle.rotation += particle.rotationSpeed

        // Pulse opacity
        particle.opacity = 0.4 + 0.4 * Math.sin(this.time * particle.pulseRate)

        // Draw the ESG icon
        const color = this.getColorForCategory(particle.category, particle.opacity)
        this.drawESGIcon(
          particle.type,
          particle.x,
          particle.y,
          particle.size,
          particle.rotation,
          color,
        )
      })

      // Draw connecting lines between particles of same category
      this.drawConnections()

      this.animationFrame = requestAnimationFrame(this.animate)
    },

    drawConnections() {
      const maxDistance = Math.min(this.dimensions.width, this.dimensions.height) / 8

      for (let i = 0; i < this.particles.length; i++) {
        const particleA = this.particles[i]

        for (let j = i + 1; j < this.particles.length; j++) {
          const particleB = this.particles[j]

          // Only connect particles of the same category
          if (particleA.category === particleB.category) {
            const dx = particleA.x - particleB.x
            const dy = particleA.y - particleB.y
            const distance = Math.sqrt(dx * dx + dy * dy)

            if (distance < maxDistance) {
              const opacity = (1 - distance / maxDistance) * 0.2
              const color = this.getColorForCategory(particleA.category, opacity)

              this.ctx.beginPath()
              this.ctx.strokeStyle = color
              this.ctx.lineWidth = 0.5
              this.ctx.moveTo(particleA.x, particleA.y)
              this.ctx.lineTo(particleB.x, particleB.y)
              this.ctx.stroke()
            }
          }
        }
      }
    },
  },
}
</script>

<style scoped>
.absolute-full {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
</style>
