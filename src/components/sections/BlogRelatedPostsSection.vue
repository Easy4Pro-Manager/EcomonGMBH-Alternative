<template>
  <div class="related-posts-section">
    <h2 class="related-posts-title">{{ $t('blogPage.related') }}</h2>
    <div class="related-posts-grid">
      <q-intersection
        v-for="relatedPost in posts"
        :key="relatedPost.title"
        once
        transition="scale"
        class="related-post-wrapper"
      >
        <div class="related-post-card" @click="$emit('navigate', relatedPost.link)">
          <div class="related-post-title">{{ relatedPost.title }}</div>
          <q-btn
            flat
            color="primary"
            label="Read"
            class="related-post-btn"
            padding="none"
            no-caps
            @click.stop="$emit('navigate', relatedPost.link)"
          >
            <q-icon name="arrow_forward" size="xs" class="q-ml-xs" />
          </q-btn>
        </div>
      </q-intersection>
    </div>
  </div>
</template>

<script setup>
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
  border-top: 1px solid #eee;
  margin-top: 60px;
  padding-top: 40px;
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
  background: #007bff;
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
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgb(0 0 0 / 5%);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 20px;
  transition: all 0.3s ease;
}

.related-post-card:hover {
  box-shadow: 0 8px 24px rgb(0 0 0 / 10%);
  transform: translateY(-5px);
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
}

.related-post-btn:hover {
  transform: translateX(5px);
}

@media (width <= 768px) {
  .related-posts-grid {
    grid-template-columns: 1fr;
  }
}
</style>
