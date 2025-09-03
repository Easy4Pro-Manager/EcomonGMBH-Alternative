<template>
  <div class="contact-header">
    <h1 class="contact-title">{{ $t('contact.title') }}</h1>
    <p class="contact-subtitle">{{ $t('contact.info.description') }}</p>
  </div>
</template>

<style scoped>
.contact-header {
  padding: 2.5rem;
  background: linear-gradient(135deg, #3f51b5 0%, #1a237e 100%);
  color: white;
  text-align: center;
}

.contact-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin: 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.contact-subtitle {
  font-size: 1.2rem;
  margin-top: 1rem;
  opacity: 0.9;
}

@media (width <= 768px) {
  .contact-header {
    padding: 2rem 1.5rem;
  }

  .contact-title {
    font-size: 2rem;
  }
}
</style>
