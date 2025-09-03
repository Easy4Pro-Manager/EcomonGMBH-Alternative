<template>
  <section class="blog-section" v-if="allFetchedPosts.length > 0 || loading">
    <BlogSectionHeader :title="content.title" subtitle="Discover the latest insights and stories" />

    <BlogSkeletonLoader v-if="loading" :count="4" is-swiper class="loading-container-swiper" />

    <div v-else-if="visiblePosts.length > 0" class="swiper-outer-container">
      <div class="swiper-container" ref="swiperContainer">
        <div class="swiper-wrapper">
          <div v-for="post in visiblePosts" :key="post.id" class="swiper-slide">
            <BlogPostCard
              :post="post"
              :featured="false"
              :read-more-text="content.readMore || 'Read More'"
              @click="openPost(post)"
            />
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

    <div class="view-all-container" v-if="!loading && allFetchedPosts.length > 0">
      <q-btn
        color="primary"
        outline
        :label="content.viewAll || 'View All Posts'"
        @click="navigateToBlog"
        class="view-all-btn"
        no-caps
        size="lg"
      >
        <q-icon name="grid_view" class="q-ml-sm" />
      </q-btn>
    </div>
  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted, computed, shallowRef, watch, nextTick } from 'vue'
import Swiper from 'swiper'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import { useRouter } from 'vue-router'
import { getLocalizedPath } from 'src/utils/navigationUtils'

import BlogSectionHeader from './BlogSections/BlogSectionHeader.vue'
import BlogSkeletonLoader from './BlogSections/BlogSkeletonLoader.vue'
import BlogPostCard from './BlogSections/BlogPostCard.vue'
import { useBlogPosts } from 'src/composables/useBlogPosts'

defineProps({
  content: {
    type: Object,
    required: true,
  },
})

const router = useRouter()
const swiperContainer = shallowRef(null)
const swiperInstance = shallowRef(null)

const { allFetchedPosts, loading, initialLoadDone } = useBlogPosts()

const visiblePosts = computed(() => {
  if (!initialLoadDone.value || !allFetchedPosts.value.length) {
    return []
  }

  return (allFetchedPosts.value || [])
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 8)
})

const navigateToBlog = () => {
  router.push(getLocalizedPath('/blog'))
}

const openPost = (post) => {
  if (!post || !post.link) return
  router.push(getLocalizedPath(post.link))
}

const destroySwiper = () => {
  if (swiperInstance.value) {
    swiperInstance.value.destroy(true, true)
    swiperInstance.value = null
  }
}

const initSwiper = async () => {
  if (!swiperContainer.value || swiperInstance.value || !visiblePosts.value.length) {
    return
  }

  await nextTick()

  if (!visiblePosts.value.length) return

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
        1200: { slidesPerView: 4, spaceBetween: 32 },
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

watch(
  [visiblePosts, initialLoadDone],
  async ([newPosts, loadDone]) => {
    if (loadDone && newPosts && newPosts.length > 0) {
      destroySwiper()

      setTimeout(() => {
        initSwiper()
      }, 50)
    }
  },
  { immediate: true, flush: 'post' },
)

onMounted(() => {
  if (visiblePosts.value.length > 0) {
    initSwiper()
  }
})

onBeforeUnmount(() => {
  destroySwiper()
})
</script>

<style scoped>
.blog-section {
  width: 100%;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  position: relative;
  overflow: hidden;
  padding-bottom: 60px;
  padding-top: 0;
}

.loading-container-swiper {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px;
}

.swiper-outer-container {
  width: 80%;
  margin: 0 auto;
  position: relative;
  padding: 0 80px;
}

.swiper-container {
  width: 100%;
  position: relative;
  padding-bottom: 68px;
  padding-top: 10px;
  overflow: hidden;
}

.swiper-slide {
  height: auto;
  display: flex;
}

.swiper-button-prev,
.swiper-button-next {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 48px;
  height: 48px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  transition: all 0.3s ease;
  border: 2px solid rgba(102, 126, 234, 0.2);
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.swiper-button-prev {
  left: 16px;
}

.swiper-button-next {
  right: 16px;
}

.swiper-button-prev:hover,
.swiper-button-next:hover {
  background: #667eea;
  border-color: #667eea;
  transform: translateY(-50%) scale(1.1);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.3);
}

.swiper-button-prev:hover :deep(.q-icon),
.swiper-button-next:hover :deep(.q-icon) {
  color: white;
}

.swiper-button-prev :deep(.q-icon),
.swiper-button-next :deep(.q-icon) {
  color: #667eea;
  transition: color 0.3s ease;
}

@media (max-width: 480px) {
  .swiper-button-prev,
  .swiper-button-next {
    display: none;
  }
  .swiper-outer-container {
    padding: 5%;
  }
}

@media (max-width: 768px) {
  .swiper-outer-container {
    width: 100%;
  }
  .swiper-button-prev {
    left: 10px;
  }
  .swiper-button-next {
    right: 10px;
  }
  .swiper-button-prev,
  .swiper-button-next {
    width: 40px;
    height: 40px;
  }
  .swiper-button-prev :deep(.q-icon),
  .swiper-button-next :deep(.q-icon) {
    font-size: 20px;
  }
}

@media (max-width: 1400px) {
  .swiper-outer-container {
    width: 100%;
  }
}

@media (min-width: 1400px) {
  .swiper-button-prev {
    left: 20px;
  }
  .swiper-button-next {
    right: 20px;
  }
}

.view-all-container {
  display: flex;
  justify-content: center;
  margin-top: 40px;
}

.view-all-btn {
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  padding: 8px 12px;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border: 2px solid #667eea;
}

.view-all-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  background: #667eea;
  color: white;
}
</style>
