<template>
  <section>
    <div class="link-container q-mx-auto">
      <div class="link-content">
        <h3 class="link-title">
          <span class="title-text">{{ $t('useCaseLink.title') }}</span>
          <div class="title-underline"></div>
        </h3>
        <p class="link-description">{{ $t('useCaseLink.description') }}</p>
        <q-btn
          color="primary"
          :label="$t('useCaseLink.buttonText')"
          @click="handleUseCaseClick"
          class="link-button"
          unelevated
          no-caps
        >
          <q-icon name="arrow_forward" class="q-ml-sm" />
        </q-btn>
      </div>
      <div class="link-decoration">
        <div class="decoration-circle"></div>
        <div class="decoration-dots"></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const emit = defineEmits(['open-use-case'])

const props = defineProps({
  productKey: {
    type: String,
    default: null,
  },
})

const handleUseCaseClick = () => {
  // If we have a specific product key (like 'ecomon'), emit event to open dialog
  if (props.productKey) {
    emit('open-use-case', props.productKey)
  } else {
    // Otherwise, navigate to use cases page (for general cases)
    router.push('/use-cases')
  }
}
</script>

<style scoped lang="scss">
.link-container {
  max-width: 900px;
  padding: 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  z-index: 2;
}

.link-content {
  flex: 1;
  text-align: left;
  padding-right: 2rem;
}

.link-title {
  color: $primary;
  margin-bottom: 1.5rem;
  position: relative;
  display: inline-block;

  .title-text {
    position: relative;
    z-index: 2;
  }

  .title-underline {
    position: absolute;
    bottom: 5px;
    left: 0;
    width: 100%;
    height: 12px;
    background: rgba($primary, 0.15);
    z-index: 1;
    border-radius: 6px;
    transform-origin: left;
    transition: transform 0.6s cubic-bezier(0.65, 0, 0.35, 1);
  }

  &:hover .title-underline {
    transform: scaleX(0.9) translateX(5%);
    background: rgba($primary, 0.25);
  }
}

.link-description {
  color: $text-dark;
  max-width: 90%;
}

.link-button {
  padding: 0.875rem 2.25rem;
  font-weight: 600;
  border-radius: 10px;
  transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba($primary, 0.3);

    .q-icon {
      animation: arrowBounce 0.6s ease infinite;
    }
  }

  .q-icon {
    transition: transform 0.3s ease;
  }
}

.link-decoration {
  position: relative;
  width: 200px;
  height: 200px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;

  .decoration-circle {
    width: 150px;
    height: 150px;
    border-radius: 50%;
    background: linear-gradient(135deg, rgba($primary, 0.08) 0%, rgba($primary, 0.03) 100%);
    position: absolute;
    animation: pulse 8s ease-in-out infinite;
  }

  .decoration-dots {
    width: 100%;
    height: 100%;
    background-image: radial-gradient(circle, $primary 1px, transparent 1px);
    background-size: 15px 15px;
    opacity: 0.1;
    position: absolute;
  }
}

@keyframes arrowBounce {
  0%,
  100% {
    transform: translateX(0);
  }
  50% {
    transform: translateX(4px);
  }
}

@keyframes pulse {
  0%,
  100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.8;
  }
}

@media (width <= 992px) {
  .link-container {
    flex-direction: column;
  }

  .link-content {
    text-align: center;
    padding-right: 0;
    margin-bottom: 3rem;
  }

  .link-description {
    max-width: 100%;
  }

  .link-decoration {
    width: 150px;
    height: 150px;
    margin-top: 1rem;

    .decoration-circle {
      width: 120px;
      height: 120px;
    }
  }
}

@media (width <= 768px) {
  .use-case-link-section {
    padding: 4rem 0;
  }

  .link-button {
    padding: 0.75rem 2rem;
  }
}

@media (width <= 480px) {
  .link-decoration {
    width: 120px;
    height: 120px;

    .decoration-circle {
      width: 90px;
      height: 90px;
    }
  }
}
</style>
