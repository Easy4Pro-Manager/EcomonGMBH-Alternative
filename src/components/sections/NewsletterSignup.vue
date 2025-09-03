<template>
  <section class="newsletter-signup-section">
    <div class="newsletter-content row justify-center q-pa-md">
      <div class="col-12 col-md-10 col-lg-8 text-center">
        <h3 class="section-title">{{ $t('newsletter.title') }}</h3>
        <q-form @submit.prevent="submitNewsletter" class="newsletter-form">
          <div class="input-container">
            <q-input
              v-model="email"
              type="email"
              :placeholder="$t('newsletter.emailPlaceholder')"
              outlined
              class="newsletter-input"
              :rules="[(val) => validateEmail(val) || $t('newsletter.invalidEmail')]"
              lazy-rules
              dense
            >
              <template v-slot:prepend>
                <q-icon name="email" color="primary" />
              </template>
            </q-input>
            <q-btn
              type="submit"
              color="primary"
              class="subscribe-btn"
              :label="$t('newsletter.subscribe')"
              :loading="loading"
              unelevated
            />
          </div>
          <div class="privacy-consent">
            <q-checkbox v-model="consent" class="consent-checkbox" dense />
            <span class="consent-text">
              {{ $t('newsletter.consent') }}
            </span>
          </div>
        </q-form>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onUnmounted } from 'vue'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
const { t: $t } = useI18n()

const $q = useQuasar()
const email = ref('')
const consent = ref(false)
const loading = ref(false)

const apiEndpoint = '/api/subscribe-newsletter'

onUnmounted(() => {
  email.value = ''
  consent.value = false
})

const validateEmail = (emailVal) => {
  if (!emailVal) return false
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(emailVal)
}

const submitNewsletter = async () => {
  if (!validateEmail(email.value)) {
    $q.notify({
      type: 'negative',
      message: $t('newsletter.invalidEmail'),
      position: 'top',
    })
    return
  }
  if (!consent.value) {
    $q.notify({
      type: 'negative',
      message: $t('newsletter.consentRequired') || 'Please agree to the terms to subscribe.',
      position: 'top',
    })
    return
  }

  loading.value = true

  try {
    const response = await fetch(apiEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email: email.value }),
    })

    const data = await response.json()

    if (response.ok) {
      $q.notify({
        type: 'positive',
        message: data.message || $t('newsletter.successMessage') || 'Successfully subscribed!',
        position: 'top',
      })
      email.value = ''
      consent.value = false
    } else {
      $q.notify({
        type: 'negative',
        message:
          data.message || $t('newsletter.errorMessage') || 'Subscription failed. Please try again.',
        position: 'top',
      })
    }
  } catch (error) {
    console.error('Newsletter subscription failed:', error)
    $q.notify({
      type: 'negative',
      message: $t('newsletter.errorMessage') || 'An error occurred. Please try again.',
      position: 'top',
    })
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.newsletter-signup-section {
  padding: 30px 0;
  background-color: #f8f9fa;
  color: #333;
  width: 100%;
}

.section-title {
  font-size: 22px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 24px;
  line-height: 1.3;
}

.newsletter-content {
  max-width: 700px;
  margin: 0 auto;
}

.newsletter-form {
  width: 100%;
  max-width: 550px;
  margin: 0 auto;
}

.input-container {
  display: flex;
  width: 100%;
  border-radius: 8px;
}

.newsletter-input {
  flex: 1;
}

.newsletter-input :deep(.q-field__control) {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  height: 50px;
  background-color: white;
}

.newsletter-input :deep(.q-field__native) {
  padding-left: 8px;
}

.subscribe-btn {
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  height: 50px;
  font-weight: 500;
  padding: 0 20px;
  transition: all 0.2s ease;
}

.subscribe-btn:hover {
  background-color: var(--q-primary-dark, #1565c0) !important;
}

.privacy-consent {
  display: flex;
  align-items: flex-start;
  margin-top: 16px;
  text-align: left;
  padding: 0 4px;
}

.consent-checkbox {
  margin-right: 8px;
  margin-top: 1px;
}

.consent-text {
  font-size: 13px;
  color: #607d8b;
  line-height: 1.5;
}

@media (width <= 768px) {
  .input-container {
    flex-direction: column;
  }

  .newsletter-input :deep(.q-field__control) {
    border-radius: 8px;
  }

  .subscribe-btn {
    margin-top: 12px;
    border-radius: 8px;
    width: 100%;
    height: 48px;
  }
  .section-title {
    font-size: 20px;
  }
}
</style>
