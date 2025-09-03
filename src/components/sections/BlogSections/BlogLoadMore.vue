<template>
  <div class="load-more-container">
    <q-btn
      color="primary"
      outline
      :label="buttonText"
      @click="$emit('load-more')"
      class="load-more-btn"
      no-caps
      :loading="loading"
      :disable="loading"
    >
      <template v-slot:loading>
        <q-spinner-dots />
      </template>
    </q-btn>
    <div v-if="showProgress" class="load-progress">
      <div class="progress-text">{{ currentCount }} of {{ totalCount }} posts</div>
      <q-linear-progress :value="currentCount / totalCount" color="primary" class="progress-bar" />
    </div>
  </div>
</template>

<script setup>
defineProps({
  buttonText: {
    type: String,
    default: 'Load More',
  },
  loading: {
    type: Boolean,
    default: false,
  },
  showProgress: {
    type: Boolean,
    default: false,
  },
  currentCount: {
    type: Number,
    default: 0,
  },
  totalCount: {
    type: Number,
    default: 0,
  },
})

defineEmits(['load-more'])
</script>

<style scoped>
.load-more-container {
  text-align: center;
  width: 100%;
  max-width: 400px;
  margin: 40px 0;
}

.load-more-btn {
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  padding: 12px 32px;
  margin-bottom: 20px;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
}

.load-more-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.load-progress {
  width: 100%;
}

.progress-text {
  color: #64748b;
  font-size: 0.9rem;
  margin-bottom: 8px;
  font-weight: 500;
}

.progress-bar {
  height: 6px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.5);
}
</style>
