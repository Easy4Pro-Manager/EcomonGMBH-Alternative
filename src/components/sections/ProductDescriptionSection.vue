<template>
  <section>
    <!-- Main content container -->
    <ProductContainerSection
      :header="product.header"
      :description="product.productDescription"
      :image-name="product.imageSrc"
      :hover-image-name="product.hoverImageSrc"
      :image-alt="product.imageAlt"
    />

    <!-- Additional Paragraphs Section -->
    <q-slide-transition v-if="product.additionalParagraphs" appear :duration="500">
      <div class="additional-container q-mx-auto q-mb-lg">
        <div class="additional-accent"></div>
        <p class="additional-text" v-html="joinedAdditionalParagraphs"></p>
      </div>
    </q-slide-transition>

    <UseCaseLinkSection
      style="padding: 0"
      :product-key="productKey"
      @open-use-case="handleOpenUseCase"
    />
  </section>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import ProductContainerSection from './ProductContainerSection.vue'
import UseCaseLinkSection from './UseCaseLinkSection.vue'

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
  productKey: {
    type: String,
    default: null,
  },
})

const emit = defineEmits(['open-use-case'])

const joinedAdditionalParagraphs = computed(() => {
  return props.product.additionalParagraphs?.join('<br><br>') || ''
})

const handleOpenUseCase = (productKey) => {
  emit('open-use-case', productKey)
}

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1 },
  )

  document.querySelectorAll('.additional-accent').forEach((el) => {
    observer.observe(el)
  })
})
</script>

<style scoped lang="scss">
section {
  padding-top: 25px;
}

.additional-container {
  border-radius: $border-radius-md;
  display: flex;
  margin-bottom: 24px;
  overflow: hidden;
  padding: 22px 25px 22px 28px;
  position: relative;
  transition: $transition-base;
  width: 85%;
  background-color: $background-lighter;
  box-shadow: 0 3px 10px rgba($primary, 0.08);

  &:hover {
    box-shadow: 0 5px 15px rgba($primary, 0.12);
    transform: translateY(-3px);
  }
}

.additional-accent {
  background: linear-gradient(to bottom, $primary, $primary-light);
  height: 0;
  left: 0;
  position: absolute;
  top: 0;
  transition: height 1s ease-out;
  width: 5px;

  &.animated {
    height: 100%;
  }
}

.additional-text {
  color: $text-dark;
  font-weight: 400;
  letter-spacing: 0.4px;
  margin: 0;
  position: relative;
  z-index: 2;
}

@media (width <= 768px) {
  .additional-container {
    width: 100%;
  }
}

@media (width <= 480px) {
  .additional-container {
    width: 95%;
  }
}
:deep(ul) {
  li {
    margin-bottom: 10px;
    line-height: 1.6;

    &:last-child {
      margin-bottom: 0;
    }
  }
}
</style>
