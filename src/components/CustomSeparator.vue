<template>
  <div class="support-separator">
    <div class="separator-line"></div>
    <div class="separator-content">
      <span class="separator-text">
        {{ text }}
      </span>
    </div>
    <div class="separator-line"></div>
  </div>
</template>

<script setup>
defineProps({
  text: {
    type: String,
    default: 'Support',
  },
})
</script>

<style scoped>
.support-separator {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.separator-line {
  flex: 1;
  height: 2px;
  background: linear-gradient(90deg, transparent 0%, #10b981 50%, transparent 100%);
  opacity: 0.3;
}

.separator-content {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: white;
  padding: 1rem 2rem;
  border-radius: 2rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  border: 2px solid rgba(16, 185, 129, 0.1);
  position: relative;
  z-index: 1;
  transition: all 0.2s ease;
}

.separator-text {
  font-size: 1rem;
  font-weight: 600;
  color: #1e293b;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* Hover effects */
.separator-content:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 15px -3px rgba(0, 0, 0, 0.1);
  border-color: rgba(16, 185, 129, 0.2);
}

@media (max-width: 768px) {
  .support-separator {
    margin: 2rem 0;
  }

  .separator-content {
    padding: 0.75rem 1.5rem;
  }

  .separator-text {
    font-size: 0.875rem;
  }
}
</style>
