<template>
  <article class="blog-post" :class="{ featured: featured }" @click="handleClick">
    <!-- Post Header -->
    <div class="post-header">
      <div class="post-category" v-if="post.category">
        {{ post.category }}
      </div>
      <div class="post-date">
        {{ formattedDate }}
      </div>
    </div>

    <!-- Post Content -->
    <div class="post-content">
      <h3 class="post-title">{{ post.title }}</h3>
      <div class="post-description" v-if="post.description" v-html="post.description"></div>
    </div>

    <!-- Post Footer -->
    <div class="post-footer">
      <q-btn
        flat
        class="read-more-btn"
        @click.stop="handleClick"
        :label="readMoreText"
        color="primary"
        padding="none"
        no-caps
      >
        <q-icon name="arrow_forward" class="read-more-icon" />
      </q-btn>
    </div>

    <!-- Decorative elements -->
    <div class="post-decoration"></div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { locale as globalLocale } from 'src/store/locale'

const props = defineProps({
  post: {
    type: Object,
    required: true,
  },
  featured: {
    type: Boolean,
    default: false,
  },
  readMoreText: {
    type: String,
    default: 'Read More',
  },
})

const emit = defineEmits(['click'])

const formattedDate = computed(() => {
  return new Date(props.post.createdAt).toLocaleDateString(globalLocale.value, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
})

const handleClick = () => {
  emit('click', props.post)
}
</script>

<style scoped>
.blog-post {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 20px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  padding: 32px;
  position: relative;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
  overflow: hidden;
}

.blog-post.featured {
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%);
  border: 2px solid rgba(102, 126, 234, 0.2);
}

.blog-post:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
  background: rgba(255, 255, 255, 0.95);
}

.post-decoration {
  position: absolute;
  top: 0;
  right: 0;
  width: 100px;
  height: 100px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  opacity: 0.05;
  border-radius: 0 20px 0 100px;
  transition: opacity 0.3s ease;
}

.blog-post:hover .post-decoration {
  opacity: 0.1;
}

.post-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
  gap: 12px;
}

.post-category {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  flex-shrink: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 120px;
}

.post-date {
  color: #94a3b8;
  font-size: 0.85rem;
  font-weight: 500;
  flex-shrink: 0;
  text-align: right;
  white-space: nowrap;
}

.post-content {
  flex-grow: 1;
  margin-bottom: 24px;
}

.post-title {
  font-size: 1.25rem;
  line-height: 1.4;
  margin: 0 0 12px 0;
  color: #1e293b;
  font-weight: 700;
  transition: color 0.3s ease;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.blog-post:hover .post-title {
  color: #667eea;
}

.post-description {
  color: #64748b;
  font-size: 0.95rem !important;
  line-height: 1.5 !important;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Force consistent styling for all HTML elements inside description */
.post-description :deep(*) {
  font-size: 0.95rem !important;
  line-height: 1.5 !important;
  margin: 0 !important;
  padding: 0 !important;
  color: #64748b !important;
  font-weight: normal !important;
  font-style: normal !important;
  text-decoration: none !important;
}

/* Specific overrides for common HTML elements */
.post-description :deep(p) {
  display: inline !important;
  margin: 0 !important;
}

.post-description :deep(br) {
  display: none !important;
}

.post-description :deep(strong),
.post-description :deep(b) {
  font-weight: 600 !important;
}

.post-description :deep(em),
.post-description :deep(i) {
  font-style: italic !important;
}

.post-description :deep(h1),
.post-description :deep(h2),
.post-description :deep(h3),
.post-description :deep(h4),
.post-description :deep(h5),
.post-description :deep(h6) {
  font-size: 0.95rem !important;
  font-weight: 600 !important;
  display: inline !important;
}

.post-description :deep(ul),
.post-description :deep(ol) {
  display: inline !important;
  list-style: none !important;
}

.post-description :deep(li) {
  display: inline !important;
}

.post-description :deep(li:not(:last-child):after) {
  content: ', ';
}

.post-footer {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  margin-top: auto;
}

.read-more-btn {
  font-weight: 600;
  padding: 8px 0;
  border-radius: 8px;
  transition: all 0.3s ease;
  color: #667eea;
}

.read-more-btn:hover {
  transform: translateX(4px);
}

.read-more-icon {
  margin-left: 8px;
  transition: transform 0.3s ease;
}

.read-more-btn:hover .read-more-icon {
  transform: translateX(4px);
}

.post-description {
  color: #64748b;
  font-size: 0.95rem !important;
  line-height: 1.5 !important;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Adjust deep selectors to respect <p> as block elements */
.post-description :deep(p) {
  font-size: 0.95rem !important;
  line-height: 1.5 !important;
  color: #64748b !important;
  margin: 0 0 8px 0 !important; /* Add margin to separate paragraphs */
  display: block !important; /* Ensure paragraphs are block-level */
}

/* Keep other elements inline or controlled */
.post-description :deep(*:not(p)) {
  font-size: 0.95rem !important;
  line-height: 1.5 !important;
  color: #64748b !important;
  font-weight: normal !important;
  font-style: normal !important;
  text-decoration: none !important;
  margin: 0 !important;
  padding: 0 !important;
  display: inline !important;
}

.post-description :deep(strong),
.post-description :deep(b) {
  font-weight: 600 !important;
}

.post-description :deep(em),
.post-description :deep(i) {
  font-style: italic !important;
}

.post-description :deep(h1),
.post-description :deep(h2),
.post-description :deep(h3),
.post-description :deep(h4),
.post-description :deep(h5),
.post-description :deep(h6) {
  font-size: 0.95rem !important;
  font-weight: 600 !important;
  display: inline !important;
}

.post-description :deep(ul),
.post-description :deep(ol) {
  display: inline !important;
  list-style: none !important;
  padding: 0 !important;
}

.post-description :deep(li) {
  display: inline !important;
}

.post-description :deep(li:not(:last-child):after) {
  content: ', ';
}

.post-description :deep(br) {
  display: none !important;
}

@media (max-width: 768px) {
  .blog-post {
    padding: 24px;
  }
  .post-title {
    font-size: 1.1rem;
  }
  .post-description {
    font-size: 0.9rem !important;
  }
  .post-description :deep(*) {
    font-size: 0.9rem !important;
  }
}

@media (max-width: 480px) {
  .blog-post {
    padding: 20px;
  }
  .post-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
}
</style>
