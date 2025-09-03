<template>
  <div class="info-column">
    <div class="logo-container">
      <img
        :src="logoSrc"
        loading="lazy"
        alt="Company Logo"
        class="logo-image"
        width="180"
        height="30"
      />
    </div>

    <!-- <div class="slogan-container">{{ $t('topBar.slogan') }}</div> -->

    <h2 class="info-title">{{ $t('contact.info.title') }}</h2>

    <div class="info-items">
      <!-- <ContactInfoItem
        icon="place"
        :title="$t('contact.info.company')"
        :lines="[$t('contact.info.city'), $t('contact.info.address')]"
      /> -->

      <ContactInfoItem
        icon="email"
        :title="$t('contact.info.email')"
        :lines="['projectmanager@ecomon.at']"
      />

      <ContactInfoItem
        icon="schedule"
        :title="$t('contact.info.hours')"
        :lines="[$t('contact.info.weekdays'), $t('contact.info.hoursRange')]"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ContactInfoItem from './ContactInfoItem.vue'
import { useImageBundle } from '@/composables/useImageBundle'

const { getLazyImage } = useImageBundle()
const logoSrc = ref('')

getLazyImage('ecomon_transparent_with_frame.svg').then((src) => (logoSrc.value = src))
</script>

<style scoped>
.info-column {
  flex: 1;
  min-width: 300px;
  padding: 3rem;
  background: rgba(248, 249, 250, 0.5);
}

.logo-container {
  text-align: center;
}

.logo-image {
  max-width: 100%;
  height: auto;
}

.slogan-container {
  margin-bottom: 1rem;
  font-size: 16px;
  font-style: italic;
  color: #666;
  text-align: center;
}

.info-title {
  color: #3f51b5;
  font-size: 1.8rem;
  font-weight: 600;
  margin-top: 0;
  margin-bottom: 1rem;
}

.info-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

@media (width <= 768px) {
  .info-column {
    padding: 2rem 1.5rem;
  }
}
</style>
