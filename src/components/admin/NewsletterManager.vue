<template>
  <div class="content-panel">
    <div class="panel-section">
      <h2 class="section-title">Send Newsletter</h2>
      <form @submit.prevent="handleSend" class="admin-form">
        <div class="form-section">
          <div class="form-grid single-col">
            <div class="form-group col-span-2">
              <label class="form-label">Subject</label>
              <input
                v-model="newsletter.subject"
                type="text"
                class="form-input"
                placeholder="Newsletter subject"
                required
              />
            </div>
            <div class="form-group col-span-2">
              <label class="form-label">Email Content</label>
              <q-editor
                v-model="newsletter.htmlContent"
                min-height="15rem"
                :toolbar="editorToolbar"
                class="modern-editor"
              />
            </div>
          </div>
        </div>
        <div class="form-actions">
          <button type="submit" :disabled="isSending" class="action-btn primary">
            <IconSend v-if="!isSending" />
            <div v-else class="spinner"></div>
            <span>{{ isSending ? 'Sending...' : 'Send Newsletter' }}</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useAdminApi } from '@/composables/useAdminApi'
import { useQuasar } from 'quasar'
import IconSend from './icons/IconSend.vue'

const $q = useQuasar()
const { sendNewsletter } = useAdminApi()
const isSending = ref(false)
const newsletter = reactive({ subject: '', htmlContent: '' })
const editorToolbar = [
  ['bold', 'italic', 'strike', 'underline'],
  ['link'],
  ['hr', 'quote'],
  ['unordered', 'ordered'],
  ['viewsource'],
]

const resetForm = () => {
  newsletter.subject = ''
  newsletter.htmlContent = ''
}

const handleSend = async () => {
  if (!newsletter.subject || !newsletter.htmlContent) {
    return $q.notify({ type: 'negative', message: 'Please provide both subject and content.' })
  }
  isSending.value = true
  try {
    await sendNewsletter({ ...newsletter })
    resetForm()
  } finally {
    isSending.value = false
  }
}
</script>

<style scoped>
.content-panel {
  padding: 2rem;
}
.panel-section {
  max-width: 800px;
  margin: 0 auto;
}
.section-title {
  font-size: 1.875rem;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 2rem 0;
  text-align: center;
}
.admin-form {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}
.form-section {
  background: #f8fafc;
  border-radius: 0.75rem;
  padding: 1.5rem;
  border: 1px solid #e2e8f0;
}
.form-grid.single-col {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}
.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.form-label {
  font-weight: 500;
  color: #374151;
  font-size: 0.875rem;
}
.form-input {
  padding: 0.75rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 1rem;
  transition: all 0.2s ease;
  background: white;
}
.form-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}
.modern-editor {
  border-radius: 0.5rem;
  overflow: hidden;
  border: 1px solid #d1d5db;
}
.action-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 0.5rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 1rem;
}
.action-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.action-btn.primary {
  background: #3b82f6;
  color: white;
}
.action-btn.primary:hover:not(:disabled) {
  background: #2563eb;
  transform: translateY(-1px);
}
.form-actions {
  display: flex;
  justify-content: center;
  padding-top: 1rem;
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
@media (max-width: 768px) {
  .content-panel {
    padding: 1rem;
  }
}
</style>
