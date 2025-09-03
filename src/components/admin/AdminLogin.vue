<template>
  <div class="login-container">
    <div class="login-card">
      <div class="login-header">
        <h2 class="login-title">Admin Portal</h2>
        <p class="login-subtitle">Access your administration panel</p>
      </div>
      <div v-if="isRateLimited" class="rate-limit-warning">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
          />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
        <p>{{ rateLimitMessage }}</p>
      </div>
      <form @submit.prevent="handleLogin" class="login-form">
        <div class="input-group">
          <label class="input-label">Password</label>
          <input
            v-model="password"
            type="password"
            class="input-field"
            placeholder="Enter your password"
            :disabled="isRateLimited || isLoading"
            @keyup.enter="handleLogin"
          />
          <div v-if="attemptsRemaining" class="attempts-remaining">
            {{ attemptsRemaining }} attempt{{ attemptsRemaining !== 1 ? 's' : '' }} remaining
          </div>
        </div>
        <button
          type="submit"
          class="login-btn"
          :disabled="isRateLimited || isLoading"
          :class="{ 'rate-limited': isRateLimited }"
        >
          <div v-if="isLoading" class="spinner"></div>
          <span v-else>{{ buttonText }}</span>
          <svg
            v-if="!isLoading && !isRateLimited"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAdminApi } from '@/composables/useAdminApi'
import { useQuasar } from 'quasar'

const emit = defineEmits(['login-success'])
const { login } = useAdminApi()
const $q = useQuasar()
const password = ref('')
const isLoading = ref(false)
const isRateLimited = ref(false)
const rateLimitMessage = ref('')
const attemptsRemaining = ref(null)

const buttonText = computed(() => (isRateLimited.value ? 'Rate Limited' : 'Sign In'))

const handleLogin = async () => {
  if (isLoading.value || isRateLimited.value || !password.value) return
  isLoading.value = true
  attemptsRemaining.value = null
  isRateLimited.value = false
  try {
    await login(password.value)
    emit('login-success')
  } catch (error) {
    if (error.statusCode === 429) {
      isRateLimited.value = true
      rateLimitMessage.value = error.message
      $q.notify({ type: 'negative', message: error.message, timeout: 5000 })
    } else {
      attemptsRemaining.value = error.attemptsRemaining
      const message =
        attemptsRemaining.value !== undefined
          ? `Invalid password. ${attemptsRemaining.value} attempts remaining.`
          : 'Invalid password.'
      $q.notify({ type: 'negative', message })
    }
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 80vh;
}
.login-card {
  background: white;
  border-radius: 1rem;
  padding: 3rem;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
  border: 1px solid rgba(226, 232, 240, 0.8);
}
.login-header {
  text-align: center;
  margin-bottom: 2rem;
}
.login-title {
  font-size: 1.875rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 0.5rem 0;
}
.login-subtitle {
  color: #64748b;
  margin: 0;
}
.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.input-group {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.input-label {
  font-weight: 500;
  color: #374151;
  font-size: 0.875rem;
}
.input-field {
  padding: 0.75rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 1rem;
  transition: all 0.2s ease;
  background: white;
}
.input-field:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}
.login-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 0.5rem;
  padding: 0.75rem 1.5rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 1rem;
}
.login-btn:hover:not(:disabled) {
  background: #2563eb;
  transform: translateY(-1px);
}
.spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
.rate-limit-warning {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 0.5rem;
  padding: 1rem;
  margin-bottom: 1.5rem;
  color: #dc2626;
}
.rate-limit-warning svg {
  flex-shrink: 0;
}
.rate-limit-warning p {
  margin: 0;
  font-size: 0.875rem;
  font-weight: 500;
}
.attempts-remaining {
  font-size: 0.75rem;
  color: #f59e0b;
  font-weight: 500;
  margin-top: 0.25rem;
}
.login-btn.rate-limited {
  background: #9ca3af;
  cursor: not-allowed;
}
.login-btn.rate-limited:hover {
  background: #9ca3af;
  transform: none;
}
@media (max-width: 768px) {
  .login-card {
    padding: 2rem;
  }
}
</style>
