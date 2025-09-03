<template>
  <section class="values-section">
    <h2 class="flex justify-center">{{ content.description }}</h2>

    <div class="row q-col-gutter-lg justify-center">
      <div
        v-for="(feature, index) in content.values"
        :key="index"
        class="col-12 col-md-4 values-col"
      >
        <q-card class="values-card q-pa-md" v-ripple>
          <q-card-section class="text-center card-content">
            <div class="card-top">
              <q-img
                :src="getCriticalImage(feature.icon)"
                :alt="feature.iconAlt"
                class="icon"
                loading="lazy"
              />
              <h3 class="card-title">{{ feature.title }}</h3>
              <p class="card-description">{{ feature.description }}</p>
            </div>

            <div class="btn-wrapper">
              <q-btn
                :to="getLocalizedPath('/about')"
                :color="feature.buttonColor"
                class="learn-more-btn"
                rounded
                outline
              >
                {{ content.buttons }}
                <q-icon name="arrow_forward" class="q-ml-sm" />
              </q-btn>
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </section>
</template>

<script setup>
import { getLocalizedPath } from 'src/utils/navigationUtils'
import { useImageBundle } from 'src/composables/useImageBundle'

defineProps({
  content: {
    type: Object,
    required: true,
  },
})

const { getCriticalImage } = useImageBundle()
</script>

<style scoped>
.values-section {
  padding: 32px;
}

.values-col {
  display: flex;
}

.values-card {
  border-radius: 16px;
  box-shadow: 0 6px 20px rgb(0 0 0 / 5%);
  transition: transform 0.3s ease;
  z-index: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
}

.card-content {
  display: flex;
  flex-direction: column;
  height: 100%;
  justify-content: space-between;
}

.card-top {
  flex-grow: 1;
}

.card-title {
  margin: 16px 0;
}

.card-description {
  line-height: 1.6;
  text-align: justify;
}

.icon {
  width: 80px;
  height: 80px;
  transition: transform 0.3s ease;
  display: block;
  margin: 0 auto 1rem;
}

.btn-wrapper {
  margin-top: 20px;
}

.values-card:hover {
  transform: translateY(-8px);
}

.values-card:hover .icon {
  transform: scale(1.1);
}

.learn-more-btn:hover .q-icon {
  animation: arrow-bounce 0.5s ease infinite;
}

@keyframes arrow-bounce {
  0%,
  100% {
    transform: translateX(0);
  }
  50% {
    transform: translateX(3px);
  }
}

@media (max-width: 768px) {
  .values-section {
    padding: 48px 20px;
  }
  h2 {
    text-align: center;
  }
}
</style>
