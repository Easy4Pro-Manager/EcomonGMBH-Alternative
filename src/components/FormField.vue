<template>
  <div class="form-field">
    <div class="field-label">{{ label }}</div>

    <q-input
      :model-value="modelValue"
      :label="inputLabel"
      :rules="rules"
      :type="type"
      class="styled-input"
      filled
      :autogrow="type === 'textarea'"
      :rows="type === 'textarea' ? 5 : undefined"
      @update:model-value="(value) => $emit('update:modelValue', value)"
    >
      <template v-if="prependIcon" v-slot:prepend>
        <q-icon :name="prependIcon" class="input-icon" />
      </template>
    </q-input>
  </div>
</template>

<script>
export default {
  name: 'FormField',
  props: {
    label: {
      type: String,
      required: true,
    },
    inputLabel: {
      type: String,
      required: true,
    },
    modelValue: {
      type: [String, Number],
      required: true,
    },
    rules: {
      type: Array,
      default: () => [],
    },
    type: {
      type: String,
      default: 'text',
    },
    prependIcon: {
      type: String,
      default: '',
    },
  },
  emits: ['update:modelValue'],
}
</script>

<style scoped>
.form-field {
  margin-bottom: 20px;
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
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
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
  border: 2px solid #2bbbad;
  box-shadow: 0 0 0 4px rgba(43, 187, 173, 0.1);
}

.styled-input :deep(.q-field__label) {
  color: #475569;
  font-weight: 500;
}

.input-icon {
  color: #1d165c;
  opacity: 0.7;
}

/* For textarea type */
.styled-input:has(:deep(textarea)) :deep(.q-field__control) {
  height: auto;
}

.styled-input :deep(textarea) {
  min-height: 120px;
  resize: vertical;
}
</style>
