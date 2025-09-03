<template>
  <section class="blog-post-page-section">
    <BlogSectionHeader
      :title="content.sectionTitle || $t('blogPage.sectionTitle')"
      :subtitle="$t('blogPage.sectionDescription')"
    />

    <BlogSearchInput
      v-model="searchQuery"
      :placeholder="content.searchPosts || $t('blogPage.filterByTitle')"
      :results-count="searchQuery ? filteredAndSortedPosts.length : null"
    />

    <div class="blog-posts-container" ref="postsContainer">
      <transition-group name="blog-post-transition" tag="div" class="posts-grid">
        <BlogPostCard
          v-for="(post, index) in visiblePosts"
          :key="post.id"
          :post="post"
          :featured="index === 0 && !searchQuery"
          :read-more-text="content.readMore || $t('blogPage.readMore')"
          @click="navigateToPost(post)"
        />
      </transition-group>

      <BlogEmptyState
        v-if="!loading && initialLoadDone && filteredAndSortedPosts.length === 0 && searchQuery"
        icon="search_off"
        title="No posts found"
        message="Try adjusting your search terms or browse all posts"
        :show-button="true"
        button-text="Clear Search"
        @action="searchQuery = ''"
      />

      <BlogEmptyState
        v-if="!loading && initialLoadDone && allFetchedPosts.length === 0 && !searchQuery"
        icon="article"
        title="No posts yet"
        message="Check back soon for new content!"
      />
    </div>

    <BlogSkeletonLoader
      v-if="loading && visiblePosts.length === 0"
      :count="3"
      class="page-skeleton-loader"
    />

    <BlogLoadMore
      v-if="
        initialLoadDone &&
        filteredAndSortedPosts.length > initialPostsCount &&
        filteredAndSortedPosts.length > visiblePosts.length
      "
      :button-text="content.loadMore || $t('blogPage.loadMore') || 'Load More'"
      :loading="loadingMore"
      :show-progress="true"
      :current-count="visiblePosts.length"
      :total-count="filteredAndSortedPosts.length"
      @load-more="loadMorePosts"
    />
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { getLocalizedPath } from 'src/utils/navigationUtils'

import BlogSectionHeader from './BlogSections/BlogSectionHeader.vue'
import BlogSearchInput from './BlogSections/BlogSearchInput.vue'
import BlogPostCard from './BlogSections/BlogPostCard.vue'
import BlogEmptyState from 'src/states/BlogEmptyState.vue'
import BlogSkeletonLoader from './BlogSections/BlogSkeletonLoader.vue'
import BlogLoadMore from './BlogSections/BlogLoadMore.vue'

import { useBlogPosts } from 'src/composables/useBlogPosts'

defineProps({
  content: {
    type: Object,
    required: true,
  },
})
const router = useRouter()

const {
  searchQuery,
  visiblePosts,
  filteredAndSortedPosts,
  allFetchedPosts,
  loading,
  loadingMore,
  initialLoadDone,
  initialPostsCount,
  loadMorePosts,
} = useBlogPosts()

const postsContainer = ref(null)

const navigateToPost = (post) => {
  if (!post?.link) return
  router.push(getLocalizedPath(post.link))
}

const handleScroll = () => {
  if (loadingMore.value || !initialLoadDone.value) return
  if (
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 200 &&
    visiblePosts.value.length < filteredAndSortedPosts.length
  ) {
    loadMorePosts()
  }
}

function throttle(func, limit) {
  let inThrottle
  return function () {
    const args = arguments
    const context = this
    if (!inThrottle) {
      func.apply(context, args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

let throttledScrollHandler = null
onMounted(() => {
  throttledScrollHandler = throttle(handleScroll, 200)
  window.addEventListener('scroll', throttledScrollHandler, { passive: true })
})

onUnmounted(() => {
  if (throttledScrollHandler) {
    window.removeEventListener('scroll', throttledScrollHandler)
  }
})
</script>

<style scoped>
.blog-post-page-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  padding-bottom: 60px;
}

.blog-posts-container {
  width: 100%;
  max-width: 1200px;
  margin-bottom: 60px;
  padding: 0 16px;
}

.posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
  gap: 32px;
  width: 100%;
}

.page-skeleton-loader {
  width: 100%;
  max-width: 1200px;
  margin: 40px auto;
  padding: 0 16px;
}

.posts-grid .blog-post.featured {
  grid-column: 1 / -1;
}
@media (max-width: 768px) {
  .posts-grid .blog-post.featured {
    grid-column: 1;
  }
}

.blog-post-transition-enter-active {
  transition: all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.blog-post-transition-enter-from {
  opacity: 0;
  transform: translateY(30px) scale(0.95);
}

.blog-post-transition-enter-to {
  opacity: 1;
  transform: translateY(0) scale(1);
}

@media (max-width: 768px) {
  .posts-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .blog-posts-container {
    padding: 0 20px;
  }
}

@media (max-width: 480px) {
  .blog-posts-container {
    padding: 0 16px;
  }
}
</style>
