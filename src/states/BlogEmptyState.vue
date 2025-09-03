<template>
  <div class="empty-state">
    <q-icon :name="icon" size="4em" color="grey-5" />
    <h3>{{ title }}</h3>
    <p>{{ message }}</p>
    <q-btn
      v-if="showButton"
      outline
      color="primary"
      @click="$emit('action')"
      :label="buttonText"
      class="q-mt-md"
    />
  </div>
</template>

<script setup>
defineProps({
  icon: {
    type: String,
    default: 'article',
  },
  title: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  showButton: {
    type: Boolean,
    default: false,
  },
  buttonText: {
    type: String,
    default: 'Action',
  },
})

defineEmits(['action'])
</script>

<style scoped>
.empty-state {
  text-align: center;
  padding: 80px 40px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 20px;
  margin: 40px 0;
  backdrop-filter: blur(10px);
}

.empty-state h3 {
  color: #1e293b;
  margin: 24px 0 12px 0;
  font-size: 1.5rem;
  font-weight: 600;
}

.empty-state p {
  color: #64748b;
  margin: 0;
  font-size: 1.1rem;
}
</style>
