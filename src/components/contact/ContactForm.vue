<template>
  <div class="form-column">
    <q-form @submit.prevent="handleSubmit" class="contact-form" ref="formRef">
      <div class="form-grid">
        <div class="form-field-container">
          <FormField
            :label="$t('contact.form.name')"
            :input-label="$t('contact.form.name')"
            v-model="form.name"
            :rules="nameRules"
            prepend-icon="person"
          />
        </div>

        <div class="form-field-container">
          <FormField
            :label="$t('contact.form.email')"
            :input-label="$t('contact.form.email')"
            v-model="form.email"
            type="email"
            :rules="emailRules"
            prepend-icon="email"
          />
        </div>

        <div class="form-field-container">
          <div class="form-field">
            <div class="field-label">{{ $t('contact.form.subject') }}</div>
            <q-select
              v-model="form.subject"
              :options="subjectOptions"
              :label="$t('contact.form.subject')"
              filled
              class="styled-input"
              :rules="requiredRules"
              emit-value
              map-options
            >
              <template #prepend>
                <q-icon name="subject" class="input-icon" />
              </template>
            </q-select>
          </div>
        </div>

        <div class="form-field-container">
          <FormField
            :label="$t('contactForm.companyLabel') || 'Company'"
            :input-label="$t('contactForm.companyInputLabel') || 'Your company'"
            v-model="form.company"
            :rules="requiredRules"
            prepend-icon="business"
          />
        </div>
      </div>

      <div class="message-field-container">
        <FormField
          :label="$t('contact.form.message')"
          :input-label="$t('contact.form.message')"
          v-model="form.message"
          :rules="requiredRules"
          type="textarea"
          prepend-icon="message"
        />
      </div>

      <div class="interest-options">
        <q-checkbox
          v-model="form.customSolution"
          :label="$t('contact.info.tailoredCheckBox')"
          class="interest-checkbox"
        />
      </div>

      <div class="button-container">
        <q-btn
          type="submit"
          :label="$t('contact.form.submit')"
          class="submit-button"
          :loading="isSubmitting"
          icon-right="send"
        >
          <template #loading>
            <q-spinner-dots color="white" />
          </template>
        </q-btn>
      </div>
    </q-form>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { Notify } from 'quasar'
import FormField from 'src/components/FormField.vue'

const props = defineProps({
  isSubmitting: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['submit'])

const { t } = useI18n()

const form = reactive({
  name: '',
  email: '',
  subject: '',
  company: '',
  message: '',
  customSolution: false,
})

const formRef = ref(null)

// Memoized validation rules
const requiredRules = computed(() => [(val) => !!val || t('contact.form.required')])

const nameRules = computed(() => [(val) => !!val || t('contact.form.required')])

const emailRules = computed(() => [
  (val) => !!val || t('contact.form.required'),
  (val) => /.+@.+\..+/.test(val) || t('contact.form.emailInvalid'),
])

// Memoized subject options
const subjectOptions = computed(() => [
  { label: 'General Enquiry', value: 'General Enquiry' },
  { label: 'Product Support', value: 'Support' },
  { label: 'Partnerships', value: 'Partnerships' },
  { label: 'Custom Solution', value: 'Custom Solution' },
  { label: 'Free Trial', value: 'Trial' },
  { label: 'Other', value: 'Other' },
])

const resetForm = () => {
  Object.keys(form).forEach((key) => {
    form[key] = typeof form[key] === 'boolean' ? false : ''
  })

  nextTick(() => {
    formRef.value?.resetValidation()
  })
}

const handleSubmit = async () => {
  const isValid = await formRef.value.validate()

  if (!isValid) {
    Notify.create({
      type: 'negative',
      message: 'Please fill in all required fields correctly.',
      position: 'top',
      timeout: 2500,
    })
    return
  }

  emit('submit', { ...form })
}

// Watch for successful submission (when isSubmitting changes from true to false)
// and reset form only after submission is complete
watch(
  () => props.isSubmitting,
  (newVal, oldVal) => {
    if (oldVal === true && newVal === false) {
      // Wait a small delay to ensure the success notification shows first
      setTimeout(() => {
        resetForm()
      }, 100)
    }
  },
)
</script>

<style scoped>
.form-column {
  flex: 1;
  min-width: 300px;
  padding: 3rem;
}

.contact-form {
  width: 100%;
}

.form-grid {
  display: grid;
  gap: 24px;
  grid-template-columns: repeat(2, 1fr);
  margin-bottom: 16px;
  align-items: start;
}

.form-field-container {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.message-field-container {
  margin: 16px 0 32px 0;
}

.interest-options {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.interest-checkbox {
  font-size: 0.95rem;
}

.button-container {
  display: flex;
  justify-content: center;
  margin-top: 1.5rem;
}

.submit-button {
  background: linear-gradient(135deg, #3f51b5 0%, #1a237e 100%);
  color: white;
  font-weight: 600;
  padding: 0.7rem 2rem;
  border-radius: 50px;
  transition: all 0.3s ease;
  text-transform: none;
}

.submit-button:hover {
  box-shadow: 0 5px 15px rgba(63, 81, 181, 0.3);
  transform: translateY(-3px);
}

.submit-button:active {
  transform: translateY(-1px);
}

.form-field {
  margin-bottom: 0;
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.field-label {
  color: #1d165c;
  font-weight: 600;
  margin-bottom: 6px;
  transition: all 0.3s ease;
  transform-origin: left;
  min-height: 1.8rem;
  display: flex;
  align-items: center;
}

.styled-input {
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s ease;
  flex: 1;
}

.styled-input:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.07);
}

.styled-input :deep(.q-field__control) {
  background-color: rgba(255, 255, 255, 0.9);
  min-height: 50px;
  border-radius: 12px;
  border: 1px solid rgba(29, 22, 92, 0.1);
}

.styled-input :deep(.q-field__control:focus-within) {
  border: 2px solid #3f51b5;
  box-shadow: 0 0 0 4px rgba(63, 81, 181, 0.1);
}

.styled-input :deep(.q-field__label) {
  color: #475569;
  font-weight: 500;
}

.input-icon {
  color: #1d165c;
  opacity: 0.7;
}

@media (width <= 768px) {
  .form-column {
    padding: 2rem 1.5rem;
  }

  .form-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .submit-button {
    width: 100%;
  }
}
</style>
