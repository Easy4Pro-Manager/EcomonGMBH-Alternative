<template>
  <div class="skeleton-container">
    <div class="skeleton-posts" :class="{ swiper: isSwiper }">
      <div v-for="n in count" :key="n" class="skeleton-post">
        <div class="skeleton-header">
          <q-skeleton type="rect" width="80px" height="20px" />
          <q-skeleton type="rect" width="100px" height="16px" />
        </div>
        <q-skeleton type="text" width="90%" height="20px" class="q-mb-sm" />
        <q-skeleton type="text" width="100%" height="16px" class="q-mb-xs" />
        <q-skeleton type="text" width="70%" height="16px" class="q-mb-md" />
        <q-skeleton type="rect" width="120px" height="32px" />
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  count: {
    type: Number,
    default: 4,
  },
  isSwiper: {
    type: Boolean,
    default: false,
  },
})
</script>

<style scoped>
.skeleton-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

.skeleton-posts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px;
}

.skeleton-posts.swiper {
  display: flex;
  gap: 32px;
}

.skeleton-post {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 20px;
  padding: 32px;
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
}

.skeleton-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

@media (max-width: 768px) {
  .skeleton-posts {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}
</style>
