<template>
  <div class="info-item">
    <div class="info-icon-wrapper">
      <q-icon :name="icon" class="info-icon" />
    </div>
    <div class="info-content">
      <h3 class="info-label">{{ title }}</h3>
      <p v-for="(line, index) in lines" :key="index">{{ line }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  icon: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  lines: {
    type: Array,
    required: true,
  },
})
</script>

<style scoped>
.info-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  transition: transform 0.3s ease;
}

.info-item:hover {
  transform: translateX(5px);
}

.info-icon-wrapper {
  background: #e8eaf6;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
  transition: background-color 0.3s ease;
}

.info-item:hover .info-icon-wrapper {
  background: #c5cae9;
}

.info-icon {
  color: #3f51b5;
  font-size: 24px;
}

.info-content {
  flex: 1;
}

.info-label {
  color: #3f51b5;
  font-size: 1.1rem;
  font-weight: 600;
  margin: 0 0 0.5rem 0;
}

.info-content p {
  margin: 0.3rem 0;
  color: #505050;
}
</style>
