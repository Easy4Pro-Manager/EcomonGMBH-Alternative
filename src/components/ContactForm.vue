<template>
  <div class="contact-form rounded-borders">
    <q-form @submit.prevent="submitForm" ref="formRef">
      <!-- Logo & Slogan (Optional visibility control for mobile)
    <div class="logo-slogan-header">
        <div>
          <img
            :src="logoSrc"
            loading="lazy"
            alt="Company Logo"
            class="logo-image-2"
            width="100"
            height="30"
          />
        </div>
        <div class="slogan-container-2">{{ $t('topBar.slogan') }}</div>
      </div> -->

      <!-- Form Title -->
      <div class="form-title">
        <h2>{{ $t('contactForm.title') || 'Get in Touch' }}</h2>
        <div class="title-underline"></div>
      </div>

      <!-- Form Fields -->
      <div class="form-grid">
        <!-- Name & Email -->
        <div class="form-field-container">
          <FormField
            :label="$t('contactForm.nameLabel')"
            :inputLabel="$t('contactForm.nameInputLabel')"
            v-model="form.name"
            :rules="[(val) => !!val || $t('contactForm.nameRequired')]"
            prependIcon="person"
          />
        </div>

        <div class="form-field-container">
          <FormField
            :label="$t('contactForm.emailLabel')"
            :inputLabel="$t('contactForm.emailInputLabel')"
            v-model="form.email"
            :rules="[
              (val) => !!val || $t('contactForm.emailRequired'),
              (val) =>
                /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(val) ||
                $t('contactForm.emailInvalid'),
            ]"
            prependIcon="email"
          />
        </div>

        <!-- Company & Industry -->
        <div class="form-field-container">
          <FormField
            :label="$t('contactForm.companyLabel')"
            :inputLabel="$t('contactForm.companyInputLabel')"
            v-model="form.company"
            :rules="[(val) => !!val || $t('contactForm.companyRequired')]"
            prependIcon="business"
          />
        </div>

        <div class="form-field-container">
          <FormField
            :label="$t('contactForm.industryLabel')"
            :inputLabel="$t('contactForm.industryInputLabel')"
            v-model="form.industry"
            :rules="[(val) => !!val || $t('contactForm.industryRequired')]"
            prependIcon="domain"
          />
        </div>
      </div>

      <!-- Message -->
      <div class="message-field-container">
        <FormField
          :label="$t('contactForm.messageLabel')"
          :inputLabel="$t('contactForm.messageInputLabel')"
          v-model="form.message"
          :rules="[(val) => !!val || $t('contactForm.messageRequired')]"
          type="textarea"
          prependIcon="message"
        />
      </div>

      <!-- Submit Button -->
      <div class="button-container">
        <q-btn
          type="submit"
          :label="$t('contactForm.submitButtonLabel')"
          class="submit-button"
          :loading="isSubmitting"
        >
          <template v-slot:loading>
            <q-spinner-dots color="white" />
          </template>
        </q-btn>
      </div>
    </q-form>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import FormField from './FormField.vue'
import { Notify } from 'quasar'
import { useImageBundle } from '@/composables/useImageBundle'

const { getLazyImage } = useImageBundle()

const logoSrc = ref('')
getLazyImage('ecomon_transparent_with_frame.svg').then((src) => (logoSrc.value = src))
const form = reactive({
  name: '',
  email: '',
  company: '',
  industry: '',
  message: '',
})

const formRef = ref(null)
const isSubmitting = ref(false)
const emit = defineEmits(['submit'])

const submitForm = async () => {
  const isValid = await formRef.value?.validate()
  if (!isValid) {
    Notify.create({
      type: 'negative',
      message: 'Please fill in all required fields correctly.',
      position: 'top',
      timeout: 2500,
    })
    return
  }

  isSubmitting.value = true

  try {
    const apiUrl = '/api/submit-enquiry-form'

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(form),
    })

    if (response.ok) {
      await response.json()
      Notify.create({
        type: 'positive',
        message: `Thank you, ${form.name}! Your enquiry has been sent.`,
        position: 'top',
        timeout: 4000,
      })

      Object.keys(form).forEach((key) => (form[key] = ''))
      formRef.value?.resetValidation()
      emit('submit')
    } else {
      let errorData = { message: 'Unknown error occurred' }
      try {
        errorData = await response.json()
      } catch (jsonError) {
        console.error('Error parsing error response JSON:', jsonError)
        errorData.message = `Server returned ${response.status}: ${response.statusText}`
      }
      console.error('Enquiry submission error:', errorData.message)
      Notify.create({
        type: 'negative',
        message:
          errorData.message || 'There was an error submitting your enquiry. Please try again.',
        position: 'top',
        timeout: 5000,
      })
    }
  } catch (error) {
    console.error('Network or unexpected error:', error)
    Notify.create({
      type: 'negative',
      message: 'A network error occurred. Please check your internet connection and try again.',
      position: 'top',
      timeout: 5000,
    })
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.contact-form {
  background-color: white;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 30px 25px;
  width: 100%;
  animation: cardFadeIn 0.6s ease-out forwards;
  overflow: hidden;
}

.logo-slogan-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  margin-bottom: 20px;
}

.logo-image-2 {
  display: block;
  max-height: 30px;
  width: auto;
}
.slogan-container-2 {
  font-size: 0.9em;
  color: #666;
  font-style: italic;
}

.form-title {
  margin-bottom: 25px;
  text-align: center;
}

.form-title h2 {
  color: #1d165c;
  font-size: 24px;
  font-weight: 700;
  margin: 0 0 8px 0;
}

.title-underline {
  background: linear-gradient(90deg, transparent, #2bbbad, transparent);
  height: 3px;
  margin: 0 auto;
  width: 80px;
}

.form-grid {
  display: grid;
  gap: 20px;
  grid-template-columns: 1fr 1fr;
  margin-bottom: 10px;
  align-items: start;
}

.form-field-container {
  display: flex;
  flex-direction: column;
}

.message-field-container {
  margin: 10px 0 25px 0;
}

.button-container {
  display: flex;
  justify-content: center;
}

.submit-button {
  background: linear-gradient(135deg, #2bbbad, #1d9b8f);
  border-radius: 50px;
  font-size: 16px;
  font-weight: 600;
  padding: 10px 35px;
  text-transform: none;
  transition: all 0.3s ease;
  color: white;
}

.submit-button:hover {
  box-shadow: 0 5px 15px rgba(43, 187, 173, 0.3);
  transform: translateY(-3px);
}

.submit-button:active {
  transform: translateY(-1px);
}

/* Animation */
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

@media (width <= 600px) {
  .contact-form {
    padding: 20px 15px;
    gap: 12px;
  }

  .logo-slogan-header {
    margin-bottom: 15px;
  }

  .form-title {
    margin-bottom: 20px;
  }

  .form-title h2 {
    font-size: 20px;
  }

  .form-grid {
    grid-template-columns: 1fr; /* Single column */
    gap: 15px;
    margin-bottom: 5px;
  }

  .message-field-container {
    margin: 8px 0 15px 0;
  }

  :deep(.q-textarea .q-field__native) {
    min-height: 80px;
  }

  .submit-button {
    width: 100%;
    padding: 12px 20px;
    font-size: 15px;
  }

  .slogan-container-2 {
    display: none;
  }
}
</style>
