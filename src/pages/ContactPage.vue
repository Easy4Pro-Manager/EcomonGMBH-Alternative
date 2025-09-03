<template>
  <q-page class="page-container">
    <!-- ESG Particles Background -->
    <div class="animated-background">
      <ESGParticles :particle-density="30000" :content-padding="100" :corner-bias="0" />
    </div>

    <div class="contact-wrapper">
      <div class="contact-card">
        <ContactHeader />
        <InfoBanner />

        <div class="contact-columns">
          <ContactForm @submit="handleFormSubmit" :is-submitting="isSubmitting" />
          <ContactInfo />
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { Notify } from 'quasar'
import ESGParticles from 'src/components/animation/ESGParticles.vue'
import ContactHeader from 'src/components/contact/ContactHeader.vue'
import InfoBanner from 'src/components/contact/InfoBanner.vue'
import ContactForm from 'src/components/contact/ContactForm.vue'
import ContactInfo from 'src/components/contact/ContactInfo.vue'
import { submitContactForm } from 'src/composables/useContactApi'

const isSubmitting = ref(false)

const handleFormSubmit = async (formData) => {
  isSubmitting.value = true

  try {
    await submitContactForm(formData)

    Notify.create({
      type: 'positive',
      message: `Thank you, ${formData.name}! Your message has been sent. We'll get back to you shortly.`,
      position: 'top',
      timeout: 4000,
    })
  } catch (error) {
    console.error('Form submission error:', error)

    Notify.create({
      type: 'negative',
      message: error.message || 'There was an error submitting your form. Please try again.',
      position: 'top',
      timeout: 5000,
    })
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.page-container {
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7eb 100%);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  position: relative;
  overflow: hidden;
}

.animated-background {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
}

.contact-wrapper {
  width: 100%;
  max-width: 1200px;
  position: relative;
  z-index: 1;
}

.contact-card {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: all 0.3s ease;
  animation: cardFadeIn 0.6s ease-out;
}

.contact-card:hover {
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
  transform: translateY(-5px);
}

.contact-columns {
  display: flex;
  flex-wrap: wrap;
}

@keyframes cardFadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (width <= 768px) {
  .page-container {
    padding: 1rem;
  }

  .contact-columns {
    flex-direction: column;
  }
}
</style>
