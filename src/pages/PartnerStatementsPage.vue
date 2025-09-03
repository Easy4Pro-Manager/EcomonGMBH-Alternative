<template>
  <q-page class="page-section">
    <TitleSection :title="$t('testimonials.header')" />

    <section class="testimonials-section">
      <div class="auto-container">
        <div class="section-header">
          <h2 class="section-title">{{ $t('testimonials.title') }}</h2>
          <p style="text-align: center">Trusted by leading companies worldwide</p>
          <div class="section-header-accent"></div>
        </div>

        <!-- Featured Testimonials (First 3) -->
        <div class="featured-testimonials">
          <div
            v-for="(testimonial, index) in featuredTestimonials"
            :key="'featured-' + index"
            class="featured-testimonial"
            :class="{ 'align-right': index % 2 === 1 }"
            :style="{ animationDelay: `${index * 0.3}s` }"
          >
            <div class="testimonial-content-wrapper">
              <!-- First Row: Empty cell + Quote text -->
              <div class="testimonial-row">
                <div class="testimonial-cell empty-cell"></div>
                <div class="testimonial-cell quote-cell">
                  <div class="quote-text">
                    <p>{{ testimonial.quote }}</p>
                  </div>
                </div>
              </div>

              <!-- Second Row: Author avatar + Author info -->
              <div class="testimonial-row">
                <div class="testimonial-cell avatar-cell">
                  <div class="author-avatar">
                    <q-avatar size="50px" color="primary" text-color="white">
                      {{ getInitials(testimonial.author) }}
                    </q-avatar>
                  </div>
                </div>
                <div class="testimonial-cell author-info-cell">
                  <div class="author-details">
                    <h3 class="author-name">{{ testimonial.author }}</h3>
                    <p class="author-position">{{ testimonial.position }}</p>
                    <p class="author-company">{{ testimonial.company }}</p>
                    <div class="company-info">
                      <div class="logo-container-2" v-if="testimonial.logo">
                        <img
                          :src="testimonial.logo"
                          :alt="testimonial.company"
                          class="logo-image-2"
                          loading="lazy"
                        />
                      </div>
                      <div class="slogan-container-2">
                        <p class="slogan-text">{{ testimonial.slogan }}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Slider Section for Additional Testimonials -->
        <div v-if="additionalTestimonials.length > 0" class="slider-section">
          <div class="slider-header">
            <h3>More Success Stories</h3>
            <p style="text-align: center">Discover what other partners are saying</p>
          </div>

          <div class="swiper-outer-container">
            <div class="swiper-container" ref="swiperContainer">
              <div class="swiper-wrapper">
                <div
                  v-for="(testimonial, index) in additionalTestimonials"
                  :key="'slider-' + index"
                  class="swiper-slide"
                >
                  <div class="slider-testimonial-card">
                    <div class="slider-quote-icon">
                      <q-icon name="format_quote" size="1.2rem" />
                    </div>

                    <div class="slider-rating">
                      <q-rating
                        v-model="testimonial.rating"
                        readonly
                        size="0.9rem"
                        color="amber"
                        icon="star"
                      />
                    </div>

                    <div class="slider-quote-text">
                      <p>{{ testimonial.quote }}</p>
                    </div>

                    <div class="slider-author-section">
                      <div class="slider-author-avatar">
                        <q-avatar size="40px" color="primary" text-color="white">
                          {{ getInitials(testimonial.author) }}
                        </q-avatar>
                      </div>
                      <div class="slider-author-details">
                        <h4 class="slider-author-name">{{ testimonial.author }}</h4>
                        <p class="slider-author-position">{{ testimonial.position }}</p>
                        <p class="slider-author-company">{{ testimonial.company }}</p>
                      </div>
                    </div>

                    <div class="slider-company-info">
                      <div class="logo-container-2" v-if="testimonial.logo">
                        <img
                          :src="testimonial.logo"
                          :alt="testimonial.company"
                          class="logo-image-2"
                          loading="lazy"
                        />
                      </div>
                      <div class="slogan-container-2">
                        <p class="slogan-text">{{ testimonial.slogan }}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="swiper-button-prev">
              <q-icon name="chevron_left" size="24px" />
            </div>
            <div class="swiper-button-next">
              <q-icon name="chevron_right" size="24px" />
            </div>
          </div>
        </div>

        <!-- Call to Action -->
        <div class="cta-section">
          <h3>Join Our Success Stories</h3>
          <p style="text-align: center">Ready to transform your logistics operations?</p>
          <q-btn color="primary" size="lg" rounded no-caps class="cta-button">
            Get Started Today
            <q-icon name="arrow_forward" class="q-ml-sm" />
          </q-btn>
        </div>
      </div>
    </section>
  </q-page>
</template>

<script setup>
import { ref, computed, watchEffect, onMounted, onBeforeUnmount, nextTick, shallowRef } from 'vue'
import { useI18n } from 'vue-i18n'
import Swiper from 'swiper'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import { useImageBundle } from '@/composables/useImageBundle'
import TitleSection from 'src/components/sections/TitleSection.vue'

const { tm } = useI18n()
const { getLazyImage } = useImageBundle()
const swiperContainer = shallowRef(null)
const swiperInstance = shallowRef(null)

// Get testimonials from translation
const testimonials = computed(() => {
  const partners = tm('testimonials.partners', {}, { returnObjects: true })
  return Array.isArray(partners) ? partners : []
})

// Split testimonials into featured (first 3) and additional (rest)
const featuredTestimonials = computed(() => testimonials.value.slice(0, 3))
const additionalTestimonials = computed(() => testimonials.value.slice(3))

// Helper function to get initials
const getInitials = (name) => {
  return name
    .split(' ')
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase()
}

// Resolve logo images
watchEffect(() => {
  testimonials.value.forEach((testimonial, index) => {
    if (testimonial.logoName) {
      getLazyImage(testimonial.logoName)
        .then((src) => {
          testimonials.value[index].logo = src
        })
        .catch(() => {
          testimonials.value[index].logo = ''
        })
    }
  })
})

// Swiper functionality
const destroySwiper = () => {
  if (swiperInstance.value) {
    swiperInstance.value.destroy(true, true)
    swiperInstance.value = null
  }
}

const initSwiper = async () => {
  if (!swiperContainer.value || swiperInstance.value || !additionalTestimonials.value.length) {
    return
  }

  await nextTick()

  try {
    swiperInstance.value = new Swiper(swiperContainer.value, {
      modules: [Navigation],
      slidesPerView: 1,
      spaceBetween: 32,
      loop: false,
      grabCursor: true,
      observer: true,
      observeParents: true,
      speed: 600,
      initialSlide: 0,
      watchSlidesProgress: true,
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      breakpoints: {
        320: { slidesPerView: 1, spaceBetween: 16 },
        768: { slidesPerView: 2, spaceBetween: 24 },
        1024: { slidesPerView: 3, spaceBetween: 32 },
      },
      on: {
        init: function () {
          this.slides.forEach((slide, index) => {
            slide.style.opacity = '0'
            slide.style.transform = 'translateY(30px)'
            setTimeout(() => {
              slide.style.transition = 'all 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)'
              slide.style.opacity = '1'
              slide.style.transform = 'translateY(0)'
            }, index * 100)
          })
        },
      },
    })
  } catch (error) {
    console.error('Error initializing Swiper:', error)
  }
}

onMounted(() => {
  if (additionalTestimonials.value.length > 0) {
    setTimeout(() => {
      initSwiper()
    }, 100)
  }
})

onBeforeUnmount(() => {
  destroySwiper()
})
</script>

<style scoped lang="scss">
// Color Variables
$primary: #0066cc;
$primary-dark: #004499;
$primary-light: #4d94ff;
$white: #ffffff;
$dark: #333333;
$light-gray: #f5f5f5;
$text-medium: #666666;
$border-radius-sm: 8px;
$border-radius-md: 12px;
$border-radius-lg: 16px;
$shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.1);
$shadow-md: 0 4px 16px rgba(0, 0, 0, 0.12);
$shadow-lg: 0 8px 32px rgba(0, 0, 0, 0.16);
$transition-base: all 0.3s ease;

.testimonials-section {
  padding: 4rem 0;
  background:
    radial-gradient(circle at 20% 20%, rgba(0, 102, 204, 0.03) 0%, transparent 50%),
    radial-gradient(circle at 80% 80%, rgba(0, 102, 204, 0.05) 0%, transparent 50%), $white;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23#{str-slice(inspect($primary), 2)}' fill-opacity='0.02' fill-rule='evenodd'%3E%3Cpath d='m0 40l40-40h-40v40zm40 0v-40h-40l40 40z'/%3E%3C/g%3E%3C/svg%3E")
      repeat;
    z-index: 1;
  }
}

.auto-container {
  display: flex;
  flex-direction: column;
  width: 85%;
  margin: 0 auto;
  position: relative;
  z-index: 2;

  @media (max-width: 768px) {
    width: 95%;
  }
}

.featured-testimonials {
  margin-bottom: 4rem;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 2rem; // Reduced gap since cards are shorter
  position: relative;
}

.featured-testimonial {
  width: 45%;
  opacity: 0;
  transform: translateX(-50px);
  animation: slideInLeft 0.8s ease forwards;
  position: relative;

  &:nth-child(1) {
    align-self: flex-start;
    margin-left: 0;
  }

  &:nth-child(2) {
    align-self: flex-end;
    margin-right: 0;
    transform: translateX(50px);
    animation: slideInRight 0.8s ease forwards;

    .testimonial-content-wrapper {
      margin-left: 2rem;
      margin-right: 0;
    }
  }
  &:nth-child(3) {
    align-self: flex-start;
    margin-left: 0;
  }

  .testimonial-content-wrapper {
    flex: 1;
    background: $white;
    border-radius: $border-radius-md;
    padding-top: 1.5rem;
    padding-bottom: 0.5rem;
    padding-left: 1.5rem;
    padding-right: 1.5rem;
    box-shadow: $shadow-sm;
    border: 1px solid rgba($primary, 0.1);
    margin-right: 2rem;
    transition: $transition-base;
    min-height: 140px;
    display: flex;
    flex-direction: column;

    &:hover {
      transform: translateY(-2px);
      box-shadow: $shadow-md;
    }
  }

  .testimonial-row {
    display: flex;
    width: 100%;
    flex: 1;
    align-items: center;

    &:first-child {
      margin-bottom: 1rem;
    }
  }

  .testimonial-cell {
    display: flex;
    align-items: center;

    &.empty-cell {
      width: 15%;
      flex-shrink: 0;
    }

    &.quote-cell {
      width: 85%;
      flex: 1;
    }

    &.avatar-cell {
      width: 15%;
      flex-shrink: 0;
      justify-content: center;
    }

    &.author-info-cell {
      width: 85%;
      flex: 1;
      padding-left: 1rem;
    }
  }

  .quote-text {
    p {
      line-height: 1.5;
      color: $text-medium;
      font-style: italic;
      margin: 0;
      font-size: 0.95rem;
    }
  }

  .author-details {
    .author-name {
      color: $dark;
      margin-bottom: 0.2rem;
      font-size: 1rem;
      font-weight: 600;
    }

    .author-position {
      color: $primary;
      margin-bottom: 0.1rem;
      font-size: 0.85rem;
    }

    .author-company {
      color: $text-medium;
      margin-bottom: 0.3rem;
      font-size: 0.85rem;
    }

    .company-info {
      .slogan-text {
        color: $text-medium;
        font-style: italic;
        opacity: 0.8;
        font-size: 0.8rem;
        margin: 0;
      }
    }
  }
}

@keyframes slideInLeft {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideInRight {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

// Slider Section - Fixed uniform card heights and styling
.slider-section {
  margin-bottom: 4rem;

  .slider-header {
    text-align: center;
    margin-bottom: 3rem;

    h3 {
      color: $dark;
      margin-bottom: 1rem;
    }

    p {
      color: $text-medium;
    }
  }
}

.swiper-outer-container {
  position: relative;
  padding: 0 80px 20px;

  .swiper-container {
    width: 100%;
    position: relative;
    overflow: visible;
  }

  .swiper-slide {
    height: auto;
    display: flex;
    padding-bottom: 10px;
  }
}

.slider-testimonial-card {
  background: $white;
  border-radius: $border-radius-md;
  padding: 1.5rem;
  box-shadow: $shadow-sm;
  border: 1px solid rgba($primary, 0.1);
  height: 400px; // Fixed height for all cards
  display: flex;
  flex-direction: column;
  transition: $transition-base;

  &:hover {
    transform: translateY(-3px);
    box-shadow: $shadow-md;
  }

  .slider-quote-icon {
    width: 40px;
    height: 40px;
    background: rgba($primary, 0.1);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: $primary;
    margin-bottom: 0.8rem;
    flex-shrink: 0;
  }

  .slider-rating {
    margin-bottom: 0.8rem;
    flex-shrink: 0;
  }

  .slider-quote-text {
    flex: 1;
    margin-bottom: 1rem;
    display: flex;
    align-items: flex-start;

    p {
      color: $text-medium;
      font-style: italic;
      line-height: 1.5;
      display: -webkit-box;
      -webkit-line-clamp: 4; // Limit to 4 lines for consistency
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

  .slider-author-section {
    display: flex;
    align-items: flex-start;
    margin-bottom: 1rem;
    flex-shrink: 0;
    min-height: 60px; // Fixed height for author section

    .slider-author-avatar {
      flex-shrink: 0;
      margin-right: 0.8rem;
    }

    .slider-author-details {
      flex: 1;
      overflow: hidden;

      .slider-author-name {
        color: $dark;
        margin-bottom: 0.2rem;
        font-size: 0.9rem;
        font-weight: 600;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .slider-author-position {
        color: $primary;
        margin-bottom: 0.1rem;
        font-size: 0.8rem;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .slider-author-company {
        color: $text-medium;
        margin-bottom: 0;
        font-size: 0.8rem;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    }
  }

  .slider-company-info {
    text-align: center;
    border-top: 1px solid rgba($primary, 0.1);
    padding-top: 0.8rem;
    margin-top: auto;
    flex-shrink: 0;
    height: 50px; // Fixed height for company info
    display: flex;
    align-items: center;
    justify-content: center;

    .slogan-text {
      color: $text-medium;
      font-style: italic;
      opacity: 0.8;
      font-size: 0.8rem;
      line-height: 1.2;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }
}

// Swiper Navigation
.swiper-button-prev,
.swiper-button-next {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 48px;
  height: 48px;
  background: rgba($white, 0.95);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  transition: $transition-base;
  border: 2px solid rgba($primary, 0.2);
  backdrop-filter: blur(10px);
  box-shadow: $shadow-sm;

  &:hover {
    background: $primary;
    border-color: $primary;
    transform: translateY(-50%) scale(1.1);
    box-shadow: $shadow-md;

    :deep(.q-icon) {
      color: $white;
    }
  }

  :deep(.q-icon) {
    color: $primary;
    transition: color 0.3s ease;
  }
}

.swiper-button-prev {
  left: 16px;
}

.swiper-button-next {
  right: 16px;
}

// Call to Action
.cta-section {
  text-align: center;
  padding: 3rem 2rem;
  background: linear-gradient(135deg, rgba($primary, 0.05), rgba($primary, 0.1));
  border-radius: $border-radius-lg;
  margin-top: 4rem;

  h3 {
    color: $dark;
    margin-bottom: 1rem;
  }

  p {
    color: $text-medium;
    margin-bottom: 2rem;
  }

  .cta-button {
    padding: 1rem 2rem;
    transition: $transition-base;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba($primary, 0.3);
    }
  }
}

// Responsive adjustments
@media (max-width: 1024px) {
  .featured-testimonial {
    width: 100% !important;

    &:nth-child(1),
    &:nth-child(2),
    &:nth-child(3) {
      align-self: stretch;
      margin-left: 0;
      margin-right: 0;
    }

    &:nth-child(2) {
      .testimonial-content-wrapper {
        margin-left: 0;
        margin-right: 0;
      }
    }

    .testimonial-content-wrapper {
      margin-left: 0;
      margin-right: 0;
      margin-bottom: 1rem;
      width: 100%;
    }
  }

  .swiper-outer-container {
    padding: 0 60px 20px;
  }

  .slider-testimonial-card {
    height: 380px;
  }
}

@media (max-width: 768px) {
  .testimonials-section {
    padding: 3rem 0;
  }

  .featured-testimonials {
    gap: 1.5rem;
  }

  .featured-testimonial {
    .testimonial-content-wrapper {
      padding-top: 1.2rem;
      padding-bottom: 0.5rem;
      padding-left: 1.2rem;
      padding-right: 1.2rem;
      min-height: 120px;
    }

    .testimonial-row {
      &:first-child {
        margin-bottom: 0.8rem;
      }
    }

    .author-avatar {
      q-avatar {
        --q-avatar-size: 40px;
      }
    }
  }

  .swiper-outer-container {
    padding: 0 50px 20px;
  }

  .swiper-button-prev,
  .swiper-button-next {
    width: 40px;
    height: 40px;

    :deep(.q-icon) {
      font-size: 20px;
    }
  }

  .slider-testimonial-card {
    height: 360px;
    padding: 1.2rem;
  }
}

@media (max-width: 480px) {
  .swiper-button-prev,
  .swiper-button-next {
    display: none;
  }

  .swiper-outer-container {
    padding: 0 1rem 20px;
  }

  .featured-testimonials {
    gap: 1.5rem;
  }

  .featured-testimonial {
    .testimonial-content-wrapper {
      padding-top: 1rem;
      padding-bottom: 0rem;
      padding-left: 1rem;
      padding-right: 1rem;
      min-height: 100px;
    }

    .testimonial-row {
      flex-direction: column;
      text-align: center;

      &:first-child {
        margin-bottom: 0.5rem;
      }
    }
    .testimonial-cell {
      width: 100% !important;

      &.empty-cell {
        display: none;
      }

      &.avatar-cell {
        margin-bottom: 0.5rem;
      }

      &.author-info-cell {
        padding-left: 0;
        justify-content: center;
        p {
          text-align: center;
        }
      }
    }
  }

  .slider-testimonial-card {
    padding: 1rem;
    height: 320px;
  }
}

// Accessibility
@media (prefers-reduced-motion: reduce) {
  .featured-testimonial,
  .slider-testimonial-card,
  .cta-button {
    animation: none;
    transition: none;
  }
}

@media (prefers-contrast: high) {
  .featured-testimonial .testimonial-content-wrapper,
  .slider-testimonial-card {
    border: 2px solid $primary;
  }
}
</style>
