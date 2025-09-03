<template>
  <q-slide-transition appear :duration="500">
    <div class="content-container q-my-xl">
      <!-- Text content -->
      <div class="text-content">
        <h2 class="product-header q-mb-md">
          {{ header }}
          <div class="underline"></div>
        </h2>
        <p class="product-description" v-html="description"></p>
      </div>

      <div
        class="image-content"
        ref="imageContainerRef"
        @mouseenter="handleHover(true)"
        @mouseleave="handleHover(false)"
      >
        <div class="leaves-container">
          <div
            v-for="(leaf, index) in leaves"
            :key="index"
            class="leaf"
            :style="getLeafStyle(leaf)"
          >
            <svg viewBox="0 0 24 24" width="100%" height="100%" :style="getLeafSvgStyle(leaf)">
              <path
                d="M17.5,12C17.5,13.93 16.07,15.59 14.25,16V17H13.75V16C11.93,15.59 10.5,13.93 10.5,12C10.5,11.18 10.74,10.4 11.16,9.75C13.16,5.91 12,4 12,4C12,4 16,6 16,9.5C16,10.18 15.91,10.84 15.68,11.45C16.28,11.74 16.72,12.32 16.72,13C16.72,13.77 16.21,14.42 15.5,14.67V15.5C15.5,15.77 15.6,16 15.77,16.17C16.54,15.55 17.03,14.61 17.21,13.56C17.4,13.39 17.5,13.21 17.5,13V12Z"
                fill="currentColor"
              />
            </svg>
          </div>
        </div>

        <transition name="fade" mode="out-in">
          <q-img
            v-if="isHovering && resolvedHoverImage"
            :key="'hover'"
            :src="resolvedHoverImage"
            :alt="hoverImageAlt || imageAlt"
            class="product-image"
            loading="lazy"
            spinner-color="primary"
            spinner-size="42px"
            fit="contain"
          />
          <q-img
            v-else-if="resolvedImage"
            :key="'main'"
            :src="resolvedImage"
            :alt="imageAlt"
            class="product-image"
            loading="lazy"
            spinner-color="primary"
            spinner-size="42px"
            fit="contain"
          />
          <div v-else class="image-placeholder"></div>
        </transition>
      </div>
    </div>
  </q-slide-transition>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watchEffect, shallowRef } from 'vue'
import { useImageBundle, useImagePreloader } from '@/composables/useImageBundle'

const props = defineProps({
  header: { type: String, required: true },
  description: { type: String, required: true },
  imageName: { type: String, default: '' },
  imageAlt: { type: String, default: '' },
  hoverImageName: { type: String, default: '' },
  hoverImageAlt: { type: String, default: '' },
})

const { getLazyImage } = useImageBundle()
const { preloadImages } = useImagePreloader()

// --- State ---
const leaves = ref([])
const isHovering = ref(false)
const imageContainerRef = shallowRef(null)
const animationFrame = shallowRef(null)
const observer = shallowRef(null)
const resolvedImage = ref(null)
const resolvedHoverImage = ref(null)

watchEffect(() => {
  if (props.imageName) {
    getLazyImage(props.imageName).then((src) => (resolvedImage.value = src))
  }
  if (props.hoverImageName) {
    getLazyImage(props.hoverImageName).then((src) => (resolvedHoverImage.value = src))
  }
  preloadImages([props.imageName, props.hoverImageName].filter(Boolean).map(getLazyImage))
})

const handleHover = (hoverState) => {
  if (isHovering.value !== hoverState) {
    isHovering.value = hoverState
  }
}

const debounce = (func, wait) => {
  let timeout
  return function (...args) {
    clearTimeout(timeout)
    timeout = setTimeout(() => func.apply(this, args), wait)
  }
}

const initLeaves = () => {
  leaves.value = []

  if (!imageContainerRef.value) return

  const containerWidth = imageContainerRef.value.clientWidth
  const containerHeight = imageContainerRef.value.clientHeight

  const isMobile = window.innerWidth <= 768
  const leafCount = isMobile ? 8 : 15

  for (let i = 0; i < leafCount; i++) {
    leaves.value.push({
      x: Math.random() * containerWidth,
      y: Math.random() * containerHeight,
      size: Math.random() * 70 + 8,
      speedX: (Math.random() - 0.5) * 1,
      speedY: (Math.random() - 0.5) * 1,
      opacity: Math.random() * 0.5 + 0.2,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 2,
      color: `rgb(${Math.floor(Math.random() * 40 + 40)}, ${Math.floor(Math.random() * 80 + 120)}, ${Math.floor(Math.random() * 40 + 30)})`,
    })
  }
}

const animate = () => {
  animationFrame.value = requestAnimationFrame(animate)

  if (!imageContainerRef.value) return

  const containerWidth = imageContainerRef.value.clientWidth
  const containerHeight = imageContainerRef.value.clientHeight

  leaves.value.forEach((leaf) => {
    leaf.x += leaf.speedX
    leaf.y += leaf.speedY
    leaf.rotation += leaf.rotationSpeed

    if (leaf.x <= 0 || leaf.x >= containerWidth) leaf.speedX *= -1
    if (leaf.y <= 0 || leaf.y >= containerHeight) leaf.speedY *= -1

    if (Math.random() > 0.99) {
      leaf.speedX += (Math.random() - 0.5) * 0.2
      leaf.speedY += (Math.random() - 0.5) * 0.2
      leaf.rotationSpeed += (Math.random() - 0.5) * 0.5
      leaf.speedX = Math.max(Math.min(leaf.speedX, 1.5), -1.5)
      leaf.speedY = Math.max(Math.min(leaf.speedY, 1.5), -1.5)
      leaf.rotationSpeed = Math.max(Math.min(leaf.rotationSpeed, 3), -3)
      leaf.opacity = Math.max(0.2, Math.min(leaf.opacity + (Math.random() - 0.5) * 0.1))
    }
  })
}

const getLeafStyle = (leaf) => {
  return {
    left: `${leaf.x}px`,
    top: `${leaf.y}px`,
    width: `${leaf.size}px`,
    height: `${leaf.size}px`,
    opacity: leaf.opacity,
    transform: `rotate(${leaf.rotation}deg)`,
  }
}

const getLeafSvgStyle = (leaf) => {
  return { color: leaf.color }
}

const handleResize = debounce(initLeaves, 150)

onMounted(() => {
  observer.value = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated')
          observer.value.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1 },
  )

  document.querySelectorAll('.product-header').forEach((el) => {
    if (observer.value) observer.value.observe(el)
  })

  initLeaves()
  animate()
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  if (observer.value) observer.value.disconnect()
  if (animationFrame.value) cancelAnimationFrame(animationFrame.value)
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped lang="scss">
.content-container {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;
  will-change: transform;

  @media (width <= 768px) {
    flex-direction: column;
    width: 95%;
  }
}

.text-content {
  flex: 1;
  max-width: 50%;

  @media (width <= 768px) {
    max-width: 100%;
    width: 100%;
  }
}

.product-header {
  line-height: 1.3;
  padding-bottom: 5px;
  color: $primary;
  display: inline-block;
  margin-top: 0;
  overflow: hidden;
  position: relative;

  .underline {
    background: linear-gradient(90deg, $primary, $primary-light);
    bottom: 0;
    height: 3px;
    left: 0;
    position: absolute;
    transition: width 1.2s cubic-bezier(0.17, 0.67, 0.83, 0.67);
    width: 0;
  }

  &.animated .underline {
    width: 100%;
  }
}

.product-description {
  color: $text-medium;
}

.image-content {
  display: flex;
  justify-content: center;
  align-items: center;
  flex: 1;
  max-width: 45%;
  overflow: hidden;
  transition: transform 0.3s ease;
  border-radius: $border-radius-sm;
  position: relative;
  will-change: transform;

  @media (width <= 768px) {
    max-width: 100%;
    width: 100%;
    margin-bottom: 1rem;
    order: -1;
  }

  &:hover {
    transform: translateY(-5px);
  }
}

.product-image {
  border-radius: $border-radius-sm;
  height: auto;
  width: 100%;
  position: relative;
  z-index: 2;
  will-change: opacity;
}

.image-placeholder {
  width: 100%;
  height: 200px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f5f5f5;
  border-radius: $border-radius-sm;
  z-index: 2;
}

.leaves-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: 1;
  pointer-events: none;
}

.leaf {
  position: absolute;
  z-index: 1;
  pointer-events: none;
  will-change: transform, opacity;
  transition: transform 0.1s ease-out;
}

/* Fade transition for swapping images */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
