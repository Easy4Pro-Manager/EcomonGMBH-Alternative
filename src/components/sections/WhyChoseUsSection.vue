<template>
  <section>
    <h2 class="section-title">{{ $t('whyChooseUs.title') }}</h2>

    <div class="features-container">
      <!-- First Row - Designed for Sustainability & AI-Enhanced -->
      <div class="features-row">
        <div class="feature-card">
          <div class="feature-icon-wrapper">
            <div class="icon-bg" :style="iconBgStyle"></div>
            <img
              :src="images.sustainability"
              alt="Designed for Sustainability"
              class="feature-icon"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="feature-content">
            <h3>{{ $t('whyChooseUs.sections[0].title') }}</h3>
            <p>{{ $t('whyChooseUs.sections[0].content') }}</p>
          </div>
        </div>

        <div class="feature-card">
          <div class="feature-icon-wrapper">
            <div class="icon-bg" :style="iconBgStyle"></div>
            <img
              :src="images.ai"
              alt="AI-Enhanced Decision-Making"
              class="feature-icon"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="feature-content">
            <h3>{{ $t('whyChooseUs.sections[1].title') }}</h3>
            <p>{{ $t('whyChooseUs.sections[1].content') }}</p>
          </div>
        </div>
      </div>

      <!-- Second Row - Clear Progress & Ease of Use -->
      <div class="features-row">
        <div class="feature-card">
          <div class="feature-icon-wrapper">
            <div class="icon-bg" :style="iconBgStyle"></div>
            <img
              :src="images.progress"
              alt="Clear, Measurable Progress"
              class="feature-icon"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="feature-content">
            <h3>{{ $t('whyChooseUs.sections[2].title') }}</h3>
            <p>{{ $t('whyChooseUs.sections[2].content') }}</p>
          </div>
        </div>

        <div class="feature-card">
          <div class="feature-icon-wrapper">
            <div class="icon-bg" :style="iconBgStyle"></div>
            <img
              :src="images.usability"
              alt="Ease of Use"
              class="feature-icon"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="feature-content">
            <h3>{{ $t('whyChooseUs.sections[3].title') }}</h3>
            <p>{{ $t('whyChooseUs.sections[3].content') }}</p>
          </div>
        </div>
      </div>

      <!-- Third Row - Adaptable & Image -->
      <div class="features-row">
        <div class="feature-card">
          <div class="feature-icon-wrapper">
            <div class="icon-bg" :style="iconBgStyle"></div>
            <img
              :src="images.adaptable"
              alt="Adaptable to Your Needs"
              class="feature-icon"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="feature-content">
            <h3>{{ $t('whyChooseUs.sections[4].title') }}</h3>
            <p>{{ $t('whyChooseUs.sections[4].content') }}</p>
          </div>
        </div>

        <div class="feature-image">
          <img
            :src="lightbulbSrc"
            alt="Innovation"
            class="main-visual"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>

      <!-- Support Separator -->
      <CustomSeparator :text="$t('whyChooseUs.supportSeparator') || 'Building Trust'" />

      <!-- Fourth Row - Accountability & Trusted Technology -->
      <div class="features-row">
        <div class="feature-card">
          <div class="feature-icon-wrapper">
            <div class="icon-bg" :style="iconBgStyle"></div>
            <img
              :src="images.accountability"
              alt="Building Accountability"
              class="feature-icon"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="feature-content">
            <h3>{{ $t('whyChooseUs.sections[5].title') }}</h3>
            <p>{{ $t('whyChooseUs.sections[5].content') }}</p>
          </div>
        </div>

        <div class="feature-card">
          <div class="feature-icon-wrapper">
            <div class="icon-bg" :style="iconBgStyle"></div>
            <img
              :src="images.security"
              alt="Trusted Technology"
              class="feature-icon"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="feature-content">
            <h3>{{ $t('whyChooseUs.sections[6].title') }}</h3>
            <p>{{ $t('whyChooseUs.sections[6].content') }}</p>
          </div>

          <!-- Decorative Element (now CSS-only) -->
          <div class="decorative-element">
            <div class="decorative-circles">
              <div class="circle circle-1"></div>
              <div class="circle circle-2"></div>
              <div class="circle circle-3"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useImageBundle, useImagePreloader } from '@/composables/useImageBundle'
import CustomSeparator from '../CustomSeparator.vue'

const { getCriticalImage, getLazyImage } = useImageBundle()
const { preloadImages } = useImagePreloader()

// Bundle all images into a single reactive object
const images = computed(() => ({
  iconBg: getCriticalImage('icon-bg.webp'),
  sustainability: getCriticalImage('sustainable.webp'),
  ai: getCriticalImage('ai.webp'),
  progress: getCriticalImage('progress.webp'),
  usability: getCriticalImage('usability.webp'),
  adaptable: getCriticalImage('adaptable.webp'),
  accountability: getCriticalImage('accountability.webp'),
  security: getCriticalImage('security.webp'),
  lightbulb: getCriticalImage('green_lightbulb.webp'),
}))

const lightbulbSrc = ref('')
// Use getLazyImage and handle the promise
getLazyImage('green_lightbulb.webp').then((src) => (lightbulbSrc.value = src))

const iconBgStyle = computed(() => ({
  backgroundImage: `url(${images.value.iconBg})`,
}))

// Preload critical images on component mount
onMounted(() => {
  const criticalImageSrcs = Object.values(images.value).filter(Boolean)
  preloadImages(criticalImageSrcs)
})
</script>

<style scoped>
.decorative-element {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 120px;
  height: 120px;
}

.decorative-circles {
  position: relative;
  width: 100%;
  height: 100%;
}

.circle {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  border: 2px solid;
  border-style: dashed;
}

.circle-1 {
  width: 100px;
  height: 100px;
  border-color: #10b981;
  border-width: 2px;
  animation: rotate 20s linear infinite;
}

.circle-2 {
  width: 70px;
  height: 70px;
  border-color: #34d399;
  border-width: 2px;
  animation: rotate 15s linear infinite reverse;
}

.circle-3 {
  width: 40px;
  height: 40px;
  border-color: #6ee7b7;
  border-width: 2px;
  animation: rotate 10s linear infinite;
}

@keyframes rotate {
  from {
    transform: translate(-50%, -50%) rotate(0deg);
  }
  to {
    transform: translate(-50%, -50%) rotate(360deg);
  }
}

.section-title {
  text-align: center;
}

.features-container {
  width: 85%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.features-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
}

.feature-card {
  background: white;
  border-radius: 1rem;
  padding: 2rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
  position: relative;
  overflow: hidden;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

.feature-image {
  background: white;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.main-visual {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.expanded {
  grid-column: 1 / -1;
}

.feature-icon-wrapper {
  width: 100px;
  height: 100px;
  position: relative;
}

.icon-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  opacity: 0.1;
  border-radius: 0.75rem;
}

.feature-icon {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  max-width: 60%;
  max-height: 60%;
}

.feature-content {
  position: relative;
  z-index: 1;
}

.feature-content h3 {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 1rem;
}

.feature-content p {
  color: #64748b;
  line-height: 1.6;
  margin: 0;
}

.decorative-element {
  position: absolute;
  bottom: -30px;
  right: -30px;
  opacity: 0.15;
  z-index: 0;
  transition: transform 0.3s ease;
}

.feature-card:hover .decorative-element {
  transform: rotate(15deg);
}

@media (max-width: 1024px) {
  .features-row {
    grid-template-columns: 1fr;
  }

  .feature-image {
    height: 300px;
  }
}

@media (max-width: 768px) {
  .features-container {
    width: 90%;
  }
  .feature-icon-wrapper {
    width: 80px;
    height: 80px;
  }

  .decorative-element {
    bottom: -20px;
    right: -20px;
    width: 80px;
    height: 80px;
  }
}
</style>
