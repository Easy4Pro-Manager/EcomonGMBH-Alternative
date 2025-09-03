<template>
  <q-page class="page-section">
    <TitleSection :title="translations.title" />
    <div>
      <div class="text-center">
        <h2>{{ translations.title }}</h2>
        <div class="title-underline"></div>
        <p class="section-subtitle">
          {{ translations.subtitle }}
        </p>
      </div>

      <!-- Dynamic Use Cases -->
      <ProductContainerSection
        v-for="(useCase, key) in useCases"
        :key="key"
        :header="useCase.title"
        :description="useCase.shortDescription"
        :image-name="useCase.imageSrc"
        :image-alt="useCase.imageAlt"
        @click="openCaseDialog(key, useCase)"
        class="clickable-card"
      />

      <!-- Dynamic Dialog for displaying the full Use Case -->
      <q-dialog
        v-model="showCaseDialog"
        persistent
        maximized
        transition-show="slide-up"
        transition-hide="slide-down"
      >
        <q-card class="case-study-dialog">
          <q-card-section class="row items-center q-pb-none dialog-header">
            <div class="text-h5 dialog-title">{{ selectedCaseData?.title || '' }}</div>
            <q-space />
            <q-btn
              flat
              round
              icon="close"
              v-close-popup
              aria-label="Close dialog"
              class="close-btn"
            />
          </q-card-section>

          <q-scroll-area style="height: calc(100vh - 150px)">
            <q-card-section class="q-pt-md q-pb-lg case-study-content">
              <img
                :src="dialogImageSrc"
                :alt="selectedCaseData?.imageAlt"
                class="case-full-image"
                loading="lazy"
                fit="contain"
              />

              <!-- Dynamic Sections Rendering -->
              <div
                v-for="(section, index) in caseSections"
                :key="section.key"
                class="section-container"
                :style="{ '--section-index': index }"
              >
                <h4 class="section-header">{{ section.title }}</h4>
                <div v-if="section.highlight" class="highlight-box">
                  <p
                    class="section-text"
                    :style="section.preserveWhitespace ? 'white-space: pre-line' : ''"
                  >
                    {{ section.content }}
                  </p>
                </div>
                <p
                  v-else
                  class="section-text"
                  :style="section.preserveWhitespace ? 'white-space: pre-line' : ''"
                >
                  {{ section.content }}
                </p>
              </div>
            </q-card-section>
          </q-scroll-area>

          <q-card-actions align="right" class="bg-white text-primary dialog-actions">
            <q-btn
              flat
              :label="translations.viewProduct"
              @click="goToProductPage"
              v-close-popup
              class="product-btn"
            />
            <q-btn
              color="primary"
              :label="$t('topBar.bookDemo')"
              @click="openContactModal"
              class="demo-btn"
            />
          </q-card-actions>
        </q-card>
      </q-dialog>

      <!-- Contact Form Modal -->
      <q-dialog v-model="contactModalOpen" persistent>
        <q-card class="contact-modal-card">
          <q-card-section>
            <div class="row justify-end">
              <q-btn flat round icon="close" v-close-popup aria-label="Close contact form" />
            </div>
            <ContactForm @submit="closeContactModal" />
          </q-card-section>
        </q-card>
      </q-dialog>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import ProductContainerSection from 'src/components/sections/ProductContainerSection.vue'
import ContactForm from 'src/components/ContactForm.vue'
import TitleSection from 'src/components/sections/TitleSection.vue'
import { useImageBundle } from '@/composables/useImageBundle.js'

const { getLazyImage } = useImageBundle()

const router = useRouter()
const { tm, locale } = useI18n()
const selectedCaseKey = ref('')
const selectedCaseData = ref(null)
const showCaseDialog = ref(false)
const contactModalOpen = ref(false)
const translations = ref({})
const dialogImageSrc = ref('')

// Section configuration for different use cases
const sectionConfigs = {
  fiesda: [
    { key: 'challenge', titleKey: 'challenge', contentKey: 'challengeText', highlight: false },
    { key: 'solution', titleKey: 'solution', contentKey: 'solutionText', highlight: true },
    {
      key: 'materialityAssessment',
      titleKey: 'materialityAssessment',
      contentKey: 'materialityAssessmentText',
      highlight: false,
    },
    {
      key: 'frameworkSelection',
      titleKey: 'frameworkSelection',
      contentKey: 'frameworkSelectionText',
      highlight: false,
    },
    {
      key: 'reportingProcess',
      titleKey: 'reportingProcess',
      contentKey: 'reportingProcessText',
      highlight: false,
    },
    {
      key: 'reportWriting',
      titleKey: 'reportWriting',
      contentKey: 'reportWritingText',
      highlight: false,
    },
    { key: 'aiFeatures', titleKey: 'aiFeatures', contentKey: 'aiFeaturesText', highlight: true },
    {
      key: 'reportGeneration',
      titleKey: 'reportGeneration',
      contentKey: 'reportGenerationText',
      highlight: false,
    },
    { key: 'results', titleKey: 'results', contentKey: 'resultsText', highlight: false },
  ],
  ecomon: [
    {
      key: 'introduction',
      titleKey: 'introduction',
      contentKey: 'introductionText',
      highlight: false,
    },
    {
      key: 'implementation',
      titleKey: 'implementation',
      contentKey: 'implementationText',
      highlight: false,
    },
    {
      key: 'keyMetrics',
      titleKey: 'keyMetrics',
      contentKey: 'keyMetricsText',
      highlight: true,
      preserveWhitespace: true,
    },
    {
      key: 'objectives',
      titleKey: 'objectives',
      contentKey: 'objectivesText',
      highlight: false,
      preserveWhitespace: true,
    },
    { key: 'management', titleKey: 'management', contentKey: 'managementText', highlight: false },
    { key: 'automation', titleKey: 'automation', contentKey: 'automationText', highlight: true },
    { key: 'aiFeatures', titleKey: 'aiFeatures', contentKey: 'aiFeaturesText', highlight: false },
    { key: 'results', titleKey: 'results', contentKey: 'resultsText', highlight: false },
  ],
}

const routeMappings = {
  fiesda: '/fiesda',
  ecomon: '/ecomon',
}

onMounted(() => {
  translations.value = tm('useCases')
})

watch(
  () => locale.value,
  () => {
    translations.value = tm('useCases')
  },
)

onBeforeUnmount(() => {
  resetDialog()
})

const useCases = computed(() => {
  const cases = {}
  Object.keys(translations.value).forEach((key) => {
    if (key !== 'title' && key !== 'subtitle' && key !== 'readMore' && key !== 'viewProduct') {
      cases[key] = translations.value[key]
    }
  })
  return cases
})

const caseSections = computed(() => {
  if (!selectedCaseKey.value || !selectedCaseData.value) return []

  const config = sectionConfigs[selectedCaseKey.value] || []
  return config
    .map((sectionConfig) => ({
      key: sectionConfig.key,
      title: selectedCaseData.value[sectionConfig.titleKey] || '',
      content: selectedCaseData.value[sectionConfig.contentKey] || '',
      highlight: sectionConfig.highlight,
      preserveWhitespace: sectionConfig.preserveWhitespace,
    }))
    .filter((section) => section.title && section.content)
})

const openCaseDialog = (caseKey, caseData) => {
  selectedCaseKey.value = caseKey
  selectedCaseData.value = caseData
  showCaseDialog.value = true

  if (caseData?.imageSrc) {
    getLazyImage(caseData.imageSrc).then((src) => (dialogImageSrc.value = src))
  }
}

const resetDialog = () => {
  selectedCaseKey.value = ''
  selectedCaseData.value = null
  showCaseDialog.value = false
  dialogImageSrc.value = ''
}

watch(showCaseDialog, (newValue) => {
  if (!newValue) {
    setTimeout(resetDialog, 300)
  }
})

const goToProductPage = () => {
  const route = routeMappings[selectedCaseKey.value]
  if (route) {
    const fullRoute = route + (locale.value === 'en-US' ? '/en' : '')
    router.push(fullRoute)
  }
  showCaseDialog.value = false
}

const openContactModal = () => {
  contactModalOpen.value = true
}

const closeContactModal = () => {
  contactModalOpen.value = false
}
</script>

<style scoped>
.clickable-card {
  cursor: pointer;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.clickable-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.title-underline {
  width: 80px;
  height: 4px;
  background: linear-gradient(90deg, #2196f3, #00b0ff);
  margin: 0.5rem auto 1.5rem;
  border-radius: 2px;
}

.section-subtitle {
  justify-content: center;
  display: flex;
  color: #555;
}

.case-study-dialog {
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
}

.dialog-header {
  background-color: #f5f8fa;
  padding: 1.5rem 2rem;
  border-bottom: 1px solid #e0e0e0;
  position: sticky;
  top: 0;
  z-index: 2;
  animation: slideDownFade 0.5s ease-out;
}

.dialog-title {
  font-weight: 600;
  color: #1a1a1a;
}

.close-btn {
  transition: transform 0.2s ease;
}

.close-btn:hover {
  transform: rotate(90deg);
}

.case-study-content {
  width: 85%;
  margin: 0 auto;
  padding: 2rem;
}

.case-full-image {
  border-radius: 12px;
  padding: 16px;
  width: 100%;
  height: 200px;
  object-fit: contain;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  margin-bottom: 1.5rem;
  animation: fadeIn 0.8s ease-out;
}

.case-full-image:hover {
  transform: scale(1.02);
}

.section-container {
  margin-top: 2.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px dashed #e0e0e0;
  animation: fadeSlideUp 0.5s ease-out both;
  animation-delay: calc(var(--section-index, 0) * 0.1s);
}

.section-header {
  color: #2196f3;
  font-weight: 600;
  margin-bottom: 1rem;
  position: relative;
  display: inline-block;
  transform: translateX(-20px);
  opacity: 0;
  animation: slideInRight 0.5s ease-out forwards;
  animation-delay: calc(var(--section-index, 0) * 0.15s + 0.2s);
}

.section-header::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -5px;
  width: 40px;
  height: 3px;
  background-color: #2196f3;
  border-radius: 2px;
  transform: scaleX(0);
  transform-origin: left;
  animation: growWidth 0.4s ease-out 0.6s forwards;
}

.section-text {
  line-height: 1.7;
  color: #333;
  opacity: 0;
  animation: fadeIn 0.5s ease-out forwards;
  animation-delay: calc(var(--section-index, 0) * 0.15s + 0.4s);
}

.highlight-box {
  background-color: #f0f7ff;
  border-left: 4px solid #2196f3;
  padding: 1.5rem;
  border-radius: 0 8px 8px 0;
  margin: 1rem 0;
  transform: translateX(-20px);
  opacity: 0;
  animation: slideInRight 0.5s ease-out forwards;
  animation-delay: calc(var(--section-index, 0) * 0.15s + 0.3s);
  box-shadow: 0 4px 12px rgba(33, 150, 243, 0.1);
  transition: all 0.3s ease;
}

.highlight-box:hover {
  box-shadow: 0 6px 15px rgba(33, 150, 243, 0.15);
  transform: translateY(-3px);
}

.dialog-actions {
  padding: 1.5rem 2rem;
  border-top: 1px solid #e0e0e0;
  position: sticky;
  bottom: 0;
  z-index: 2;
  animation: slideUpFade 0.5s ease-out;
}

.product-btn {
  font-weight: 500;
  transition: color 0.2s ease;
}

.product-btn:hover {
  color: #0d86e9;
}

.demo-btn {
  border-radius: 8px;
  font-weight: 500;
  padding: 0.5rem 1.5rem;
  box-shadow: 0 3px 5px rgba(33, 150, 243, 0.3);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.demo-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 10px rgba(33, 150, 243, 0.4);
}

.contact-modal-card {
  border-radius: 32px;
  height: fit-content;
  margin: auto;
  max-height: 90vh;
  max-width: 600px;
  overflow: hidden;
  width: 90%;
  z-index: 9999;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes fadeSlideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes growWidth {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

@keyframes slideDownFade {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideUpFade {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (width <= 768px) {
  .dialog-header {
    padding: 1rem 1.5rem;
  }

  .case-study-content {
    padding: 1rem;
  }

  .case-full-image {
    max-height: 180px;
  }

  .section-subtitle {
    max-width: 90%;
    justify-self: center;
  }
}
</style>
