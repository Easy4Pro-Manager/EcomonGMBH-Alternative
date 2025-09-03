<template>
  <div class="info-banner">
    <p class="info-text">
      {{ $t('contact.info.tailoredDescription') }}
    </p>
  </div>
</template>

<style scoped>
.info-banner {
  background-color: #e8eaf6;
  padding: 1rem 2rem;
  text-align: center;
  border-bottom: 1px solid #c5cae9;
}

.info-text {
  margin: 0;
  color: #3f51b5;
  font-weight: 500;
  font-size: 1.1rem;
}

@media (width <= 768px) {
  .info-banner {
    padding: 1rem;
  }

  .info-text {
    font-size: 1rem;
  }
}
</style>
