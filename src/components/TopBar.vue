<template>
  <q-header>
    <q-toolbar class="top-toolbar">
      <div class="logo-section">
        <div class="logo-container">
          <!-- This correctly calls our local goToPage wrapper -->
          <AnimatedLogo @click="goToPage('/')" />
        </div>
        <div class="slogan-container">{{ $t('topBar.slogan') }}</div>
      </div>

      <div class="navigation-links" aria-label="Navigation links">
        <q-btn
          class="navigation-links-item"
          flat
          :label="$t('topBar.aboutUs')"
          @click="goToPage('/')"
          aria-label="About Us Button"
        />
        <q-btn
          class="navigation-links-item"
          flat
          :label="$t('topBar.product')"
          @click="goToPage('/ecomon')"
          aria-label="Product Button"
        />
        <q-btn
          class="navigation-links-item"
          flat
          :label="$t('topBar.contactUs')"
          @click="goToPage('/contact')"
          aria-label="Contact us"
        />
        <q-btn
          class="navigation-links-item"
          flat
          :label="$t('topBar.useCase')"
          @click="openUseCaseDialog"
          aria-label="Use Case"
        />

        <q-btn-dropdown
          ref="languageDropdown"
          flat
          :label="currentLanguageLabel"
          class="language-dropdown navigation-links-item desktop-language"
          aria-label="Select language"
        >
          <q-list>
            <!-- These correctly call our refactored changeLanguage method -->
            <q-item clickable v-ripple @click="changeLanguage('en-US')">
              <q-item-section>English</q-item-section>
            </q-item>
            <q-item clickable v-ripple @click="changeLanguage('de-DE')">
              <q-item-section>Deutsch</q-item-section>
            </q-item>
          </q-list>
        </q-btn-dropdown>
        <q-btn
          @click="openContactModal"
          class="demo-button navigation-links-item"
          aria-label="Book a demo"
          >{{ $t('topBar.bookDemo') }}</q-btn
        >
      </div>

      <div class="mobile-controls">
        <q-btn-dropdown
          ref="mobileLanguageDropdown"
          flat
          :label="currentLanguageLabel"
          class="mobile-language"
          aria-label="Select language"
        >
          <q-list>
            <q-item clickable v-ripple @click="changeLanguage('en-US')">
              <q-item-section>English</q-item-section>
            </q-item>
            <q-item clickable v-ripple @click="changeLanguage('de-DE')">
              <q-item-section>Deutsch</q-item-section>
            </q-item>
          </q-list>
        </q-btn-dropdown>

        <q-btn
          flat
          round
          dense
          icon="menu"
          aria-label="Open navigation menu"
          class="hamburger-menu"
          @click="drawer = !drawer"
        ></q-btn>
      </div>
    </q-toolbar>

    <q-drawer v-model="drawer" side="right" style="background-color: #1d165c" overlay role="menu">
      <q-img :src="drawerLogoSrc" alt="EcomonGMBH logo" class="drawer-logo" />
      <q-list>
        <q-item clickable v-ripple role="menuitem" @click="goToPage('/')">
          <q-item-section>{{ $t('topBar.aboutUs') }}</q-item-section>
        </q-item>
        <q-expansion-item :label="$t('topBar.products')" class="products-section">
          <q-item clickable v-ripple @click="goToPage('/fiesda')" class="dropdown-item">
            <q-item-section>{{ $t('topBar.fiesda') }}</q-item-section>
          </q-item>
          <q-item clickable v-ripple @click="goToPage('/ecomon')" class="dropdown-item">
            <q-item-section>{{ $t('topBar.ecomon') }}</q-item-section>
          </q-item>
        </q-expansion-item>
        <q-item clickable v-ripple @click="openContactModal">
          <q-item-section>{{ $t('topBar.bookDemo') }}</q-item-section>
        </q-item>
        <q-item clickable v-ripple role="menuitem" @click="goToPage('/contact')">
          <q-item-section>{{ $t('topBar.contactUs') }}</q-item-section>
        </q-item>
        <q-item clickable v-ripple role="menuitem" @click="openUseCaseDialog">
          <q-item-section>{{ $t('topBar.useCase') }}</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-dialog v-model="contactModalOpen">
      <q-card flat class="contact-modal-card">
        <q-card-section class="modal-content-scrollable">
          <ContactForm @submit="closeContactModal" />
        </q-card-section>
      </q-card>
    </q-dialog>

    <!-- Use Case Dialog -->
    <q-dialog
      v-model="showUseCaseDialog"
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
            color="primary"
            :label="$t('topBar.bookDemo')"
            @click="openContactModalFromUseCase"
            class="demo-btn"
          />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-header>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { locale, setLocale } from 'src/store/locale'
import { goToPage as navigate, getBasePath, getLocalizedPath } from 'src/utils/navigationUtils'
import ContactForm from './ContactForm.vue'
import AnimatedLogo from 'src/assets/animations/AnimatedLogo.vue'
import { useImageBundle } from '@/composables/useImageBundle'

const { getLazyImage } = useImageBundle()
const { tm } = useI18n()

const router = useRouter()
const contactModalOpen = ref(false)
const languageDropdown = ref(null)
const mobileLanguageDropdown = ref(null)
const drawer = ref(false)

// Use Case Dialog state
const showUseCaseDialog = ref(false)
const selectedCaseData = ref(null)
const dialogImageSrc = ref('')

const drawerLogoSrc = ref('')
getLazyImage('logo_small_nobg.webp').then((src) => (drawerLogoSrc.value = src))

// Section configuration for ecomon use case
const sectionConfig = [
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
]

const caseSections = computed(() => {
  if (!selectedCaseData.value) return []

  return sectionConfig
    .map((sectionConfig) => ({
      key: sectionConfig.key,
      title: selectedCaseData.value[sectionConfig.titleKey] || '',
      content: selectedCaseData.value[sectionConfig.contentKey] || '',
      highlight: sectionConfig.highlight,
      preserveWhitespace: sectionConfig.preserveWhitespace,
    }))
    .filter((section) => section.title && section.content)
})

const openUseCaseDialog = () => {
  if (drawer.value) {
    drawer.value = false
  }

  // Get the ecomon use case data from translations
  const useCasesData = tm('useCases')
  const ecomonData = useCasesData.ecomon

  selectedCaseData.value = ecomonData
  showUseCaseDialog.value = true

  if (ecomonData?.imageSrc) {
    getLazyImage(ecomonData.imageSrc).then((src) => (dialogImageSrc.value = src))
  }
}

const resetUseCaseDialog = () => {
  selectedCaseData.value = null
  showUseCaseDialog.value = false
  dialogImageSrc.value = ''
}

watch(showUseCaseDialog, (newValue) => {
  if (!newValue) {
    setTimeout(resetUseCaseDialog, 300)
  }
})

const openContactModalFromUseCase = () => {
  showUseCaseDialog.value = false
  contactModalOpen.value = true
}

const openContactModal = () => {
  contactModalOpen.value = true
}

const closeContactModal = () => {
  contactModalOpen.value = false
}

const changeLanguage = (lang) => {
  setLocale(lang)

  if (languageDropdown.value?.hide) languageDropdown.value.hide()
  if (mobileLanguageDropdown.value?.hide) mobileLanguageDropdown.value.hide()
  if (drawer.value) drawer.value = false

  const basePath = getBasePath(router.currentRoute.value.path)

  const newLocalizedPath = getLocalizedPath(basePath)

  if (router.currentRoute.value.path !== newLocalizedPath) {
    router.push(newLocalizedPath)
  }
}

const currentLanguageLabel = ref('')

watch(
  () => locale.value,
  (newLang) => {
    currentLanguageLabel.value = newLang === 'en-US' ? 'EN' : 'DE'
  },
  { immediate: true },
)

const goToPage = (path) => {
  if (drawer.value) {
    drawer.value = false
  }
  navigate(router, path)
}
</script>

<style scoped>
.drawer-logo {
  padding: 0 10px !important;
  margin: 10px 0 !important;
  width: calc(100% - 20px) !important;
  height: auto !important;
}

.q-drawer .q-list .q-item {
  border-top: 1px solid rgb(255 255 255 / 10%);
  margin: 0 !important;
  padding: 10px 16px;
  color: white !important;
}
.q-drawer .q-expansion-item {
  border-top: 1px solid rgb(255 255 255 / 10%);
}

.q-drawer .q-expansion-item__content .q-item {
  padding-left: 32px;
  border-top: none;
  color: white !important;
}
.q-drawer .q-expansion-item__content .q-item:first-child {
  border-top: 1px solid rgb(255 255 255 / 10%);
}
.q-drawer .q-expansion-item > .q-item--clickable {
  border-top: 1px solid rgb(255 255 255 / 10%);
  color: white !important;
}

.q-drawer .q-list .q-item:last-child {
  border-bottom: 1px solid rgb(255 255 255 / 10%);
}

.top-toolbar {
  height: 100%;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: nowrap;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.top-toolbar::-webkit-scrollbar {
  display: none;
}
.top-toolbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.q-header {
  background-color: #1d165c;
  box-shadow: 0 2px 4px rgb(0 0 0 / 10%);
  color: white;
  font-family: 'Montserrat', sans-serif;
  transition:
    height 0.3s ease,
    padding 0.3s ease;
  height: 110px;
  padding: 0 20px;
}

.navigation-links {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: nowrap;
  flex-grow: 1;
  gap: 4px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  min-width: 0;
}

.navigation-links::-webkit-scrollbar {
  display: none;
}
.navigation-links {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.navigation-links-item {
  font-size: 18px;
  height: auto;
  padding: 10px 12px;
  margin: 0;
  text-transform: none;
  white-space: nowrap;
  flex-shrink: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.language-dropdown {
  margin-left: 0 !important;
}

.mobile-controls {
  display: none;
  align-items: center;
}

.mobile-language {
  display: flex;
  align-items: center;
  font-size: 15px;
  color: white;
  padding: 0 5px;
  margin-right: 8px;
}

.desktop-language {
  display: flex;
}

.logo-section {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  flex-grow: 0;
  flex-shrink: 0;
  height: 100%;
  color: white;
  min-width: 150px;
  padding-right: 10px;
  padding-top: 15px;
  padding-bottom: 10px;
}

.logo-container {
  display: flex;
  align-items: center;
  width: auto;
  max-width: 100%;
  max-height: 60%;
  cursor: pointer;
  margin-bottom: 0;
}
.logo-container > * {
  max-height: 100%;
  width: auto;
  object-fit: contain;
}

.slogan-container {
  width: 105%;
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.85);
  font-style: italic;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.2;
  display: block;
  margin-top: auto;
}

.hamburger-menu {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 0;
  flex-shrink: 0;
}

/* Use Case Dialog Styles */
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

@media (min-width: 1093px) and (max-width: 1317px) {
  .q-header {
    height: 90px;
    padding: 0 15px;
  }

  .logo-section {
    padding-top: 12px;
    padding-bottom: 8px;
  }

  .logo-container {
    max-height: 55%;
    max-width: 180px;
  }

  .navigation-links-item {
    font-size: 17px;
    padding: 8px 10px;
    min-width: auto;
  }

  .navigation-links {
    gap: 3px;
    padding-left: 10px;
  }

  .demo-button {
    padding: 8px 10px;
    font-size: 15px;
  }

  .slogan-container {
    font-size: 0.95rem;
    white-space: normal;
    line-height: 1.1;
  }
}

@media (min-width: 1050px) and (max-width: 1200px) {
  .navigation-links-item {
    font-size: 16px;
    padding: 7px 8px;
  }

  .demo-button {
    padding: 7px 8px;
    font-size: 14px;
  }

  .logo-container {
    max-width: 160px;
  }

  .slogan-container {
    font-size: 0.9rem;
  }
}

@media (max-width: 1093px) {
  .q-header {
    height: 70px;
    padding: 0 10px;
  }

  .logo-section {
    padding-top: 0;
    padding-bottom: 0;
    justify-content: center;
  }

  .slogan-container {
    display: none;
  }

  .navigation-links {
    display: none;
  }

  .desktop-language {
    display: none;
  }

  .mobile-controls {
    display: flex;
    margin-left: auto;
  }

  .hamburger-menu {
    display: flex;
  }

  .logo-section {
    padding-left: 0;
    padding-right: 0;
    height: 100%;
    flex-direction: row;
    align-items: center;
    flex-grow: 0;
    flex-shrink: 1;
    min-width: auto;
  }

  .logo-container {
    height: 80%;
    width: auto;
    margin-bottom: 0;
    max-height: 100%;
  }
}

@media (max-width: 480px) {
  .q-header {
    height: 60px;
    padding: 0 5px;
  }

  .logo-section {
    padding-left: 0;
  }

  .logo-container {
    height: 85%;
  }

  .hamburger-menu {
    font-size: 20px;
  }

  .mobile-language {
    font-size: 14px;
  }

  .dialog-header {
    padding: 1rem 1.5rem;
  }

  .case-study-content {
    padding: 1rem;
  }

  .case-full-image {
    max-height: 180px;
  }
}

/* --- Contact Modal & Button Styles --- */
.contact-modal-card {
  border-radius: 32px;
  background-color: white;
  height: fit-content;
  margin: auto;
  max-width: 600px;
  overflow: hidden;
  width: 90%;
  display: flex;
  flex-direction: column;
  max-height: 90vh;
}

.modal-header {
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-shrink: 0;
  color: #1d165c;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

.modal-header .text-h6 {
  margin: 0;
}

.modal-content-scrollable {
  padding: 0;
  flex-grow: 1;
  overflow-y: auto;
  padding: 24px;
}

.modal-content-scrollable::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

.modal-content-scrollable::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.08);
  border-radius: 5px;
}

.modal-content-scrollable::-webkit-scrollbar-thumb {
  background-color: #2bbbad;
  border-radius: 5px;
  border: 2px solid transparent;
  background-clip: content-box;
}

.modal-content-scrollable::-webkit-scrollbar-thumb:hover {
  background-color: #1d9b8f;
}

.modal-content-scrollable {
  scrollbar-width: auto;
  scrollbar-color: #2bbbad rgba(0, 0, 0, 0.08);
}

@media (width <= 600px) {
  .contact-modal-card {
    max-height: 88vh;
    width: 95%;
    border-radius: 24px;
  }

  .modal-header {
    padding: 12px 20px;
  }

  .modal-content-scrollable {
    padding: 20px;
  }
}

.demo-button:hover {
  background: linear-gradient(135deg, #0056b3, #003d80);
}

.demo-button {
  background: linear-gradient(135deg, #007bff, #0056b3);
  border-radius: 8px;
  text-transform: none;
  white-space: nowrap;
  margin-left: 0;
}
</style>
