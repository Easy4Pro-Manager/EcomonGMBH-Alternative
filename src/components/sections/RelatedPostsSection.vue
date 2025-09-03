<template>
  <q-page class="q-pa-xl blog-post-page">
    <!-- Back Button with animation -->
    <q-btn
      color="primary"
      icon="arrow_back"
      label="Back to Blog"
      :to="getLocalizedPath('/blog')"
      class="back-button q-mb-lg"
      flat
      no-caps
    />

    <!-- Blog Post Content -->
    <transition appear enter-active-class="animated fadeIn" leave-active-class="animated fadeOut">
      <div v-if="post" class="post-container">
        <!-- Header Section -->
        <div class="post-header">
          <div class="post-meta">
            <q-chip
              color="primary"
              text-color="white"
              class="category-chip"
              :to="getLocalizedPath(`/category/${post.category.toLowerCase()}`)"
            >
              {{ post.category }}
            </q-chip>
            <div class="post-date">{{ post.date }} {{ post.month }}</div>
          </div>
          <h1 class="post-title">{{ post.title }}</h1>
        </div>

        <!-- Content Section -->
        <div class="post-content">
          <!-- Summary -->
          <div class="post-summary">
            <p>{{ post.description }}</p>
          </div>

          <!-- Divider with animation -->
          <div class="fancy-divider">
            <div class="divider-line"></div>
            <div class="divider-dot"></div>
            <div class="divider-line"></div>
          </div>

          <!-- Main Content -->
          <div class="post-body" v-html="formattedContent"></div>

          <!-- Tags Section -->
          <div class="post-tags" v-if="post.tags">
            <div class="tags-label">Related Topics:</div>
            <div class="tags-list">
              <q-chip
                v-for="tag in post.tags"
                :key="tag"
                outline
                color="primary"
                size="sm"
                class="tag-chip"
              >
                {{ tag }}
              </q-chip>
            </div>
          </div>

          <!-- Share Section -->
          <div class="share-section">
            <div class="share-label">Share this article:</div>
            <div class="share-buttons">
              <q-btn round flat color="primary" icon="mdi-twitter" class="share-btn" />
              <q-btn round flat color="primary" icon="mdi-linkedin" class="share-btn" />
              <q-btn round flat color="primary" icon="mdi-facebook" class="share-btn" />
              <q-btn round flat color="primary" icon="mdi-email" class="share-btn" />
            </div>
          </div>
        </div>
      </div>
    </transition>

    <!-- Loading State with optimized animation -->
    <div v-if="!post && loading" class="loading-container">
      <q-spinner-dots color="primary" size="3em" class="loading-spinner" />
      <p class="loading-text">Loading article...</p>
    </div>

    <!-- Related Articles - Fixed transition -->
    <transition name="fade">
      <RelatedPostsSection
        v-if="post && relatedPosts.length > 0 && showRelatedPosts"
        :posts="relatedPosts"
        @navigate="navigateToPost"
      />
    </transition>
  </q-page>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

defineProps({
  posts: {
    type: Array,
    required: true,
  },
})

defineEmits(['navigate'])
</script>

<style scoped>
.related-posts-section {
  animation: fadeInUp 1s ease-out;
  border-top: 1px solid #eee;
  contain: content;
  margin-top: 80px;
  padding-top: 60px;
}

.related-posts-title {
  color: #333;
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 30px;
  position: relative;
  text-align: center;
}

.related-posts-title::after {
  background: linear-gradient(to right, #007bff, #00bcd4);
  border-radius: 3px;
  bottom: -10px;
  content: '';
  height: 3px;
  left: 50%;
  position: absolute;
  transform: translateX(-50%);
  width: 60px;
}

.related-posts-grid {
  display: grid;
  gap: 20px;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  margin-top: 30px;
}

.related-post-wrapper {
  width: 100%;
}

.related-post-card {
  animation: fadeInUp 0.5s ease-out forwards;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgb(0 0 0 / 5%);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 20px;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  will-change: transform, opacity;
}

.related-post-card:hover {
  box-shadow: 0 8px 24px rgb(0 0 0 / 10%);
  transform: translateY(-5px);
}

.related-post-date {
  color: #666;
  font-size: 14px;
  margin-bottom: 10px;
}

.related-post-title {
  color: #333;
  flex-grow: 1;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.4;
  margin-bottom: 15px;
}

.related-post-btn {
  align-self: flex-start;
  font-weight: 500;
  margin: 0;
  min-height: auto;
  padding: 0;
  transition: transform 0.3s ease;
  will-change: transform;
}

.related-post-btn:hover {
  transform: translateX(5px);
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (width <= 768px) {
  .related-posts-grid {
    grid-template-columns: 1fr;
  }
}
</style>
