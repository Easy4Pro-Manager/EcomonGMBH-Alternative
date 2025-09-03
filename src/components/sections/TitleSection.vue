<template>
  <section
    class="page-title relative w-full text-center overflow-hidden"
    style="background-color: #110b44"
  >
    <!-- Particle Background (now as a component) -->
    <ParticleBackground
      :particleCount="particleCountComputed"
      :connectionDistance="80"
      particleColor="blue"
    />

    <!-- Content Container (Always rendered for height, but optionally invisible) -->
    <div class="content-container" :class="{ invisible: hideContent }">
      <!-- Page Title -->
      <div class="title-row">
        <h1 class="title-text" :class="getTitleSizeClass(title || 'Über uns')">
          {{ title || 'Über uns' }}
        </h1>
      </div>

      <!-- Breadcrumb Row -->
      <q-breadcrumbs v-if="showBreadcrumbs" class="breadcrumbs" active-color="green">
        <!-- Home Breadcrumb -->
        <q-breadcrumbs-el
          :label="$t('home')"
          :to="getLocale() === 'en-US' ? '/en' : '/'"
          class="cursor-pointer"
        />
        <!-- Path Breadcrumb -->
        <q-breadcrumbs-el v-if="path" :label="path" />
        <!-- Title Breadcrumb -->
        <q-breadcrumbs-el :label="title || 'Über uns'" />
      </q-breadcrumbs>
    </div>
  </section>
</template>

<script>
import { locale } from 'src/store/locale'
import { computed } from 'vue'
import ParticleBackground from 'src/components/animation/ParticlesBackground.vue'

export default {
  name: 'TitleSection',
  components: {
    ParticleBackground,
  },
  props: {
    title: {
      type: String,
      default: 'Über uns',
    },
    path: {
      type: String,
      default: null,
    },
    hideContent: {
      type: Boolean,
      default: false,
    },
    showBreadcrumbs: {
      type: Boolean,
      default: true,
    },
    // Performance tuning options
    reducedParticles: {
      type: Boolean,
      default: false,
    },
  },
  setup(props) {
    // Compute particle count based on performance setting
    const particleCountComputed = computed(() => {
      return props.reducedParticles ? 50 : 100
    })

    const getLocale = () => {
      return locale.value
    }

    // Function to determine title size class based on length
    const getTitleSizeClass = (title) => {
      const length = title.length

      if (length > 25) {
        return 'title-long'
      } else if (length > 15) {
        return 'title-medium'
      } else {
        return 'title-short'
      }
    }

    return {
      getLocale,
      getTitleSizeClass,
      particleCountComputed,
    }
  },
}
</script>

<style scoped>
.page-title {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #110b44;
}

.content-container {
  position: relative;
  z-index: 5;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0;
  background-color: transparent;
}

.invisible {
  visibility: hidden;
}

.title-row {
  width: 100%;
  padding: 10px 20px;
  margin-bottom: 10px;
  background-color: transparent;
}

.title-text {
  color: white !important;
  margin: 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  word-wrap: break-word;
  background-color: transparent;
  overflow-wrap: break-word;
  font-size: 64px;
  line-height: 1.2;
}

/* Responsive title sizes based on length */
.title-short {
  font-size: 64px;
}

.title-medium {
  font-size: 58px;
}

.title-long {
  font-size: 52px;
}

/* Additional responsiveness for mobile screens */
@media (max-width: 767px) {
  .title-medium {
    font-size: 42px;
  }

  .title-long {
    font-size: 36px;
  }
}

/* Small mobile screens */
@media (max-width: 480px) {
  .title-medium {
    font-size: 32px;
  }

  .title-long {
    font-size: 28px;
    padding: 0 5px;
  }

  .title-row {
    padding: 10px 10px;
  }
}

.breadcrumbs {
  color: white;
}

.breadcrumbs-container {
  display: flex;
  justify-content: center;
  font-family: 'Helvetica Now Display', sans-serif;
  background-color: transparent;
}

:deep(.q-breadcrumbs__el) {
  color: white !important;
}

:deep(.q-breadcrumbs__el a) {
  color: white !important;
  text-decoration: none;
}

:deep(.q-breadcrumbs__el a:hover) {
  text-decoration: underline;
}

:deep(*) {
  background-color: transparent;
}
</style>
