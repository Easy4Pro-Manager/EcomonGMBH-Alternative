<template>
  <section class="section">
    <div class="row items-center q-col-gutter-md">
      <!-- Image Section -->
      <div class="col-12 col-md-7 flex justify-center q-mb-md">
        <figure class="image">
          <img
            :src="mainImageSrc"
            alt="AI Head"
            fetchpriority="high"
            class="logo-image"
            height="100%"
            width="100%"
            @mouseenter="enableMouseEffect"
            @mouseleave="disableMouseEffect"
            @mousemove="handleMouseMove"
            :style="logoStyle"
          />
        </figure>
      </div>

      <!-- Text Section -->
      <div class="col-12 col-md-5 about-text q-pa-md">
        <h2 class="section-title">{{ title }}</h2>
        <p v-for="(paragraph, index) in description" :key="index" class="paragraph">
          {{ paragraph }}
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onBeforeUnmount, shallowRef } from 'vue'
import { useImageBundle } from '@/composables/useImageBundle'

const { getLazyImage } = useImageBundle()
const mainImageSrc = ref('')

getLazyImage('about.webp').then((src) => (mainImageSrc.value = src))

defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: Array,
    required: true,
  },
})

const logoStyle = ref({})
const rafId = shallowRef(null)
const lastMoveTime = ref(0)
const mouseEffectEnabled = ref(false)

const enableMouseEffect = () => {
  if (window.innerWidth >= 1024) {
    mouseEffectEnabled.value = true
  }
}

const disableMouseEffect = () => {
  mouseEffectEnabled.value = false
  logoStyle.value = {}
}

const handleMouseMove = (event) => {
  if (!mouseEffectEnabled.value) return

  const now = Date.now()
  if (now - lastMoveTime.value < 50) return

  lastMoveTime.value = now

  if (rafId.value === null) {
    rafId.value = requestAnimationFrame(() => {
      const { offsetX, offsetY, target } = event
      const { clientWidth, clientHeight } = target

      const moveX = (offsetX / clientWidth) * 10
      const moveY = (offsetY / clientHeight) * 10

      logoStyle.value = {
        transform: `translate(-${moveX}%, -${moveY}%)`,
      }

      rafId.value = null
    })
  }
}

onBeforeUnmount(() => {
  if (rafId.value !== null) {
    cancelAnimationFrame(rafId.value)
    rafId.value = null
  }
})
</script>

<style scoped>
.about-text {
  padding: 0 32px;
}
.section-title {
  text-align: center;
  margin-bottom: 20px;
}

.paragraph {
  line-height: 1.6;
  text-align: justify;
}

.image {
  background-image: url('@/assets/patterns/about_pattern.webp');
  background-position: center;
  background-repeat: no-repeat;
  background-size: contain;
  max-width: 500px;
  min-height: 300px;
  position: relative;
  width: 100%;
}

.logo-image {
  contain: layout paint;
  height: auto;
  max-width: 100%;
  transition: transform 0.05s ease-out;
  will-change: transform;
}

.about-text {
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
}

@media (max-width: 768px) {
  .about-text {
    padding-left: 32px;
    padding-right: 32px;
    padding-top: 0;
    text-align: left;
  }

  .logo-image {
    padding-top: 20px;
    transition: none;
    will-change: auto;
  }

  .section {
    padding: 10px 20px;
  }
}
</style>
