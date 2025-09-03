<template>
  <div class="search-container">
    <div class="search-wrapper">
      <q-input
        :model-value="modelValue"
        @update:model-value="$emit('update:modelValue', $event)"
        :label="placeholder"
        outlined
        clearable
        class="search-input"
        @keyup.enter="$emit('search')"
        debounce="300"
      >
        <template v-slot:prepend>
          <q-icon name="search" class="search-icon" />
        </template>
      </q-input>
      <div v-if="modelValue && resultsCount !== null" class="search-results-count">
        {{ resultsCount }}
        {{ resultsCount === 1 ? 'post' : 'posts' }} found
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  placeholder: {
    type: String,
    default: 'Search posts...',
  },
  resultsCount: {
    type: Number,
    default: null,
  },
})

defineEmits(['update:modelValue', 'search'])
</script>

<style scoped>
.search-container {
  width: 100%;
  max-width: 600px;
  margin-bottom: 50px;
}

.search-wrapper {
  position: relative;
}

.search-input {
  width: 100%;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
}

.search-input :deep(.q-field__control) {
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border: 2px solid rgba(102, 126, 234, 0.2);
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  min-height: 56px;
}

.search-input :deep(.q-field__control:hover) {
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
  border-color: #667eea;
}

.search-input :deep(.q-field--focused .q-field__control) {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.search-icon {
  color: #667eea;
  font-size: 1.5rem;
}

.search-results-count {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  text-align: center;
  color: #64748b;
  font-size: 0.9rem;
  margin-top: 8px;
  font-weight: 500;
}

@media (max-width: 600px) {
  .search-container {
    max-width: 100%;
  }
  .search-input {
    width: calc(100% - 32px);
    margin: auto;
  }
}
</style>
