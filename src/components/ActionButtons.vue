<template>
  <div class="action-buttons">
    <q-btn
      v-for="(button, index) in buttons"
      :key="index"
      :to="getLocalizedPath(button.link)"
      :color="button.color"
      class="action-btn"
      rounded
      :outline="button.outline"
      :unelevated="!button.outline"
    >
      {{ button.text }}
      <q-icon v-if="button.icon" :name="button.icon" class="q-ml-sm" />
    </q-btn>
  </div>
</template>

<script setup>
import { getLocalizedPath } from 'src/utils/navigationUtils'

defineProps({
  buttons: {
    type: Array,
    required: true,
    validator: (value) => {
      return value.every(
        (button) =>
          button.text && button.link && button.color && typeof button.outline === 'boolean',
      )
    },
  },
})
</script>

<style scoped lang="scss">
.action-buttons {
  display: flex;
  gap: 16px;
  margin-top: 2rem;

  .action-btn {
    font-weight: 500;
    padding: 10px 24px;
    transition: all 0.3s ease;

    &:hover .q-icon {
      transform: translateX(3px);
    }

    .q-icon {
      transition: transform 0.2s ease;
    }
  }
}

@media (max-width: 768px) {
  .action-buttons {
    flex-direction: column;
    gap: 12px;
    width: 100%;

    .action-btn {
      width: 100%;
    }
  }
}
</style>
