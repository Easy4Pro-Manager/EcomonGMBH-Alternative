<template>
  <div class="section-header">
    <div class="header-background"></div>
    <h2 class="section-title">{{ title }}</h2>
    <div class="header-subtitle">{{ subtitle }}</div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    default: 'Discover the latest insights and stories',
  },
})
</script>

<style scoped>
.section-header {
  position: relative;
  width: 100%;
  max-width: 1200px;
  margin-bottom: 60px;
  text-align: center;
  overflow: hidden;
  border-radius: 20px;
  margin-left: auto;
  margin-right: auto;
}

.header-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  opacity: 0.9;
  z-index: -1;
}

.header-background::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
  animation: float 20s ease-in-out infinite;
}

.section-title {
  font-size: clamp(2rem, 4vw, 3.5rem);
  margin-bottom: 16px;
  font-size: 32px;
  font-weight: 700;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  letter-spacing: -0.02em;
}

.header-subtitle {
  font-size: 1.2rem;
  font-weight: 400;
  opacity: 0.9;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

@media (max-width: 768px) {
  .section-header {
    padding: 40px 20px;
  }
  .section-title {
    font-size: 2rem;
  }
}

@media (max-width: 480px) {
  .section-header {
    padding: 30px 20px;
  }
  .section-title {
    font-size: 1.8rem;
  }
  .header-subtitle {
    font-size: 1rem;
  }
}
</style>
