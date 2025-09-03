<template>
  <q-page class="page-section">
    <div class="container">
      <header>
        <h1>{{ $t('privacyPolicy.title') }}</h1>
      </header>

      <!-- Table of Contents Navigation -->
      <nav class="toc" :class="{ 'is-visible-mobile': isTocVisibleMobile }" ref="tocNav">
        <!-- Close button for mobile TOC -->
        <q-btn
          v-if="$q.screen.lt.md"
          flat
          dense
          round
          icon="close"
          aria-label="Close Table of Contents"
          @click="toggleToc"
          class="toc-close-button"
        />

        <h3>Table of Contents</h3>
        <ul>
          <li>
            <a @click.prevent="scrollToSection('types-of-data')">{{
              $t('privacyPolicy.typesOfDataCollectedTitle')
            }}</a>
          </li>
          <li>
            <a @click.prevent="scrollToSection('processing')">{{
              $t('privacyPolicy.typeAndPlaceOfProcessingTitle')
            }}</a>
          </li>
          <li>
            <a @click.prevent="scrollToSection('location')">{{
              $t('privacyPolicy.locationTitle')
            }}</a>
          </li>
          <li>
            <a @click.prevent="scrollToSection('dwell-time')">{{
              $t('privacyPolicy.dwellTimeTitle')
            }}</a>
          </li>
          <li>
            <a @click.prevent="scrollToSection('purposes')">{{
              $t('privacyPolicy.purposesOfProcessingTitle')
            }}</a>
          </li>
          <li>
            <a @click.prevent="scrollToSection('detailed-info')">{{
              $t('privacyPolicy.detailedInformationTitle')
            }}</a>
          </li>
          <li>
            <a @click.prevent="scrollToSection('user-rights')">{{
              $t('privacyPolicy.rightsOfUsersTitle')
            }}</a>
          </li>
          <li>
            <a @click.prevent="scrollToSection('definitions')">{{
              $t('privacyPolicy.definitionsTitle')
            }}</a>
          </li>
          <li>
            <a @click.prevent="scrollToSection('legal-info')">{{
              $t('privacyPolicy.legalInformationTitle')
            }}</a>
          </li>
        </ul>
      </nav>

      <main>
        <!-- Sections remain the same as before -->
        <section id="types-of-data" ref="typesOfData" class="policy-section">
          <h2>{{ $t('privacyPolicy.typesOfDataCollectedTitle') }}</h2>
          <div class="content-box">
            <div
              v-for="(paragraph, index) in $tm('privacyPolicy.typesOfDataCollectedDescription', {
                returnObjects: true,
              })"
              :key="index"
            >
              <p>{{ paragraph }}</p>
            </div>
          </div>
        </section>

        <section id="processing" ref="processing" class="policy-section">
          <h2>{{ $t('privacyPolicy.typeAndPlaceOfProcessingTitle') }}</h2>
          <div class="content-box">
            <h3>{{ $t('privacyPolicy.processingMethodsTitle') }}</h3>
            <div
              v-for="(paragraph, index) in $tm('privacyPolicy.processingMethodsDescription', {
                returnObjects: true,
              })"
              :key="index"
            >
              <p>{{ paragraph }}</p>
            </div>
            <h3>{{ $t('privacyPolicy.legalBasisOfProcessingTitle') }}</h3>
            <div
              v-for="(paragraph, index) in $tm('privacyPolicy.legalBasisOfProcessingDescription', {
                returnObjects: true,
              })"
              :key="index"
            >
              <p>{{ paragraph }}</p>
            </div>
            <ul class="bullet-list">
              <li
                v-for="(item, index) in $tm('privacyPolicy.legalBasisOfProcessingItems', {
                  returnObjects: true,
                })"
                :key="index"
              >
                {{ item }}
              </li>
            </ul>
          </div>
        </section>

        <section id="location" ref="location" class="policy-section">
          <h2>{{ $t('privacyPolicy.locationTitle') }}</h2>
          <div class="content-box">
            <div
              v-for="(paragraph, index) in $tm('privacyPolicy.locationDescription', {
                returnObjects: true,
              })"
              :key="index"
            >
              <p>{{ paragraph }}</p>
            </div>
          </div>
        </section>

        <section id="dwell-time" ref="dwellTime" class="policy-section">
          <h2>{{ $t('privacyPolicy.dwellTimeTitle') }}</h2>
          <div class="content-box">
            <div
              v-for="(paragraph, index) in $tm('privacyPolicy.dwellTimeDescription', {
                returnObjects: true,
              })"
              :key="index"
            >
              <p>{{ paragraph }}</p>
            </div>
            <ul class="bullet-list">
              <li
                v-for="(item, index) in $tm('privacyPolicy.dwellTimeItems', {
                  returnObjects: true,
                })"
                :key="index"
              >
                {{ item }}
              </li>
            </ul>
          </div>
        </section>

        <section id="purposes" ref="purposes" class="policy-section">
          <h2>{{ $t('privacyPolicy.purposesOfProcessingTitle') }}</h2>
          <div class="content-box">
            <div
              v-for="(paragraph, index) in $tm('privacyPolicy.purposesOfProcessingDescription', {
                returnObjects: true,
              })"
              :key="index"
            >
              <p>{{ paragraph }}</p>
            </div>
          </div>
        </section>

        <section id="detailed-info" ref="detailedInfo" class="policy-section">
          <h2>{{ $t('privacyPolicy.detailedInformationTitle') }}</h2>
          <div class="content-box">
            <div
              v-for="(paragraph, index) in $tm('privacyPolicy.detailedInformationDescription', {
                returnObjects: true,
              })"
              :key="index"
            >
              <p>{{ paragraph }}</p>
            </div>
            <div class="sub-section">
              <h3>{{ $t('privacyPolicy.analyticsTitle') }}</h3>
              <div
                v-for="(paragraph, index) in $tm('privacyPolicy.analyticsDescription', {
                  returnObjects: true,
                })"
                :key="index"
              >
                <p>{{ paragraph }}</p>
              </div>
            </div>
            <div class="sub-section">
              <h3>{{ $t('privacyPolicy.contactingUserTitle') }}</h3>
              <div
                v-for="(paragraph, index) in $tm('privacyPolicy.contactingUserDescription', {
                  returnObjects: true,
                })"
                :key="index"
              >
                <p>{{ paragraph }}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="user-rights" ref="userRights" class="policy-section">
          <h2>{{ $t('privacyPolicy.rightsOfUsersTitle') }}</h2>
          <div class="content-box">
            <ul class="rights-list">
              <li
                v-for="(item, index) in $tm('privacyPolicy.rightsOfUsersItems', {
                  returnObjects: true,
                })"
                :key="index"
              >
                {{ item }}
              </li>
            </ul>
            <div class="sub-section">
              <h3>{{ $t('privacyPolicy.detailsAboutRightToObjectTitle') }}</h3>
              <div
                v-for="(paragraph, index) in $tm(
                  'privacyPolicy.detailsAboutRightToObjectDescription',
                  { returnObjects: true },
                )"
                :key="index"
              >
                <p>{{ paragraph }}</p>
              </div>
            </div>
            <div class="sub-section">
              <h3>{{ $t('privacyPolicy.howToExerciseRightsTitle') }}</h3>
              <div
                v-for="(paragraph, index) in $tm('privacyPolicy.howToExerciseRightsDescription', {
                  returnObjects: true,
                })"
                :key="index"
              >
                <p>{{ paragraph }}</p>
              </div>
            </div>
            <div class="sub-section">
              <h3>{{ $t('privacyPolicy.additionalInformationTitle') }}</h3>
              <div
                v-for="(paragraph, index) in $tm('privacyPolicy.additionalInformationDescription', {
                  returnObjects: true,
                })"
                :key="index"
              >
                <p>{{ paragraph }}</p>
              </div>
            </div>
            <div class="sub-section">
              <h3>{{ $t('privacyPolicy.systemLogsTitle') }}</h3>
              <div
                v-for="(paragraph, index) in $tm('privacyPolicy.systemLogsDescription', {
                  returnObjects: true,
                })"
                :key="index"
              >
                <p>{{ paragraph }}</p>
              </div>
            </div>
            <div class="sub-section">
              <h3>{{ $t('privacyPolicy.informationNotIncludedTitle') }}</h3>
              <div
                v-for="(paragraph, index) in $tm(
                  'privacyPolicy.informationNotIncludedDescription',
                  { returnObjects: true },
                )"
                :key="index"
              >
                <p>{{ paragraph }}</p>
              </div>
            </div>
            <div class="sub-section">
              <h3>{{ $t('privacyPolicy.doNotTrackRequestsTitle') }}</h3>
              <div
                v-for="(paragraph, index) in $tm('privacyPolicy.doNotTrackRequestsDescription', {
                  returnObjects: true,
                })"
                :key="index"
              >
                <p>{{ paragraph }}</p>
              </div>
            </div>
            <div class="sub-section">
              <h3>{{ $t('privacyPolicy.changesToPrivacyPolicyTitle') }}</h3>
              <div
                v-for="(paragraph, index) in $tm(
                  'privacyPolicy.changesToPrivacyPolicyDescription',
                  { returnObjects: true },
                )"
                :key="index"
              >
                <p>{{ paragraph }}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="definitions" ref="definitions" class="policy-section">
          <h2>{{ $t('privacyPolicy.definitionsTitle') }}</h2>
          <div class="content-box">
            <div
              v-for="(paragraph, index) in $tm('privacyPolicy.definitionsDescription', {
                returnObjects: true,
              })"
              :key="index"
            >
              <p>{{ paragraph }}</p>
            </div>
          </div>
        </section>

        <section id="legal-info" ref="legalInfo" class="policy-section">
          <h2>{{ $t('privacyPolicy.legalInformationTitle') }}</h2>
          <div class="content-box">
            <div
              v-for="(paragraph, index) in $tm('privacyPolicy.legalInformationDescription', {
                returnObjects: true,
              })"
              :key="index"
            >
              <p>{{ paragraph }}</p>
            </div>
          </div>
        </section>
        <!-- End of sections -->
      </main>
    </div>

    <!-- Floating Action Button for Mobile TOC Toggle -->
    <!-- Show only on small screens AND when TOC is hidden -->
    <q-page-sticky
      v-if="$q.screen.lt.md && !isTocVisibleMobile"
      position="bottom-left"
      :offset="[18, 18]"
    >
      <q-btn
        fab
        icon="menu_book"
        color="primary"
        @click="toggleToc"
        aria-label="Show Table of Contents"
      />
    </q-page-sticky>

    <!-- Backdrop for mobile TOC -->
    <div
      v-if="isTocVisibleMobile && $q.screen.lt.md"
      class="toc-backdrop"
      @click="toggleToc"
      aria-hidden="true"
    ></div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'

const $q = useQuasar()

const isTocVisibleMobile = ref(false)

function toggleToc() {
  isTocVisibleMobile.value = !isTocVisibleMobile.value
}

// --- Refs for scrolling ---
const tocNav = ref(null)
const typesOfData = ref(null)
const processing = ref(null)
const location = ref(null)
const dwellTime = ref(null)
const purposes = ref(null)
const detailedInfo = ref(null)
const userRights = ref(null)
const definitions = ref(null)
const legalInfo = ref(null)

// Function to scroll to a section
function scrollToSection(sectionId) {
  const sectionRefs = {
    'types-of-data': typesOfData,
    processing: processing,
    location: location,
    'dwell-time': dwellTime,
    purposes: purposes,
    'detailed-info': detailedInfo,
    'user-rights': userRights,
    definitions: definitions,
    'legal-info': legalInfo,
  }

  const targetRef = sectionRefs[sectionId]
  if (targetRef.value) {
    // Simple scrollIntoView might be sufficient if no complex fixed headers
    // targetRef.value.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Or use offset calculation if needed
    const offset = 60 // Adjust based on potential fixed headers on mobile
    const elementPosition = targetRef.value.getBoundingClientRect().top + window.scrollY
    const offsetPosition = elementPosition - offset

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    })

    // Hide mobile TOC after clicking a link
    if ($q.screen.lt.md) {
      isTocVisibleMobile.value = false
    }
  }
}
</script>

<style scoped>
/* --- Base Styles --- */
.page-section {
  background-color: #f9f9fb;
}

.page-section section {
  padding: 0;
}

.container {
  display: grid;
  gap: 1.5rem;
  grid-template-columns: 1fr;
  margin: 0 auto;
  max-width: 1200px;
  padding: 1rem;
}

header {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgb(0 0 0 / 5%);
  padding: 1.5rem;
  text-align: center;
}

h1 {
  color: #2c3783;
  font-size: 1.8rem;
  font-weight: 700;
  margin: 0;
}

/* --- TOC Base Styles --- */
.toc {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgb(0 0 0 / 10%);
  padding: 1.5rem;

  /* --- Mobile Specific (Default State - Hidden) --- */
  position: fixed;
  top: 0;
  left: 0;
  width: 85%;
  max-width: 300px;
  height: 100%;
  z-index: 1001; /* Above backdrop, below potential modals */
  transform: translateX(-105%);
  transition: transform 0.3s ease-in-out;
  overflow-y: auto; /* Allow scrolling within TOC */
}

/* --- Mobile TOC Visible State --- */
.toc.is-visible-mobile {
  transform: translateX(0);
}

.toc-close-button {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  color: #555;
  z-index: 1002;
}

/* --- TOC Content Styles --- */
.toc h3 {
  border-bottom: 2px solid #eaeaea;
  font-size: 1.2rem;
  margin: 0 0 1rem 0;
  padding-bottom: 0.5rem;
  color: #2c3783;
}

.toc ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
.toc li {
  margin-bottom: 0.75rem;
}
.toc li:last-child {
  margin-bottom: 0;
}
.toc a {
  color: #2c3783;
  cursor: pointer;
  font-size: 0.95rem;
  text-decoration: none;
  transition: color 0.2s;
  display: block;
  padding: 0.25rem 0;
}
.toc a:hover {
  color: #1e2560;
  text-decoration: underline;
}

/* --- Main Content --- */
main {
  min-width: 0;
}

/* --- Backdrop for Mobile TOC --- */
.toc-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1000; /* Below TOC */
  opacity: 1;
  transition: opacity 0.3s ease-in-out;
}

/* --- Desktop Styles (md breakpoint and up) --- */
@media (width >= 992px) {
  .container {
    grid-template-columns: 250px 1fr; /* Two columns */
    gap: 2rem;
    padding: 2rem;
  }

  header {
    grid-column: 1 / -1;
    padding: 2rem;
  }

  h1 {
    font-size: 2.5rem;
  }

  /* --- Reset/Override Mobile TOC Styles for Desktop --- */
  .toc {
    grid-column: 1; /* Place in first grid column */
    position: sticky; /* <<<< Make it sticky */
    top: 2rem; /* <<<< Sticky offset */
    transform: none; /* <<<< Reset transform */
    height: auto; /* <<<< Reset height */
    max-height: calc(100vh - 4rem);
    overflow-y: auto;
    z-index: 1; /* Reset z-index */
    width: auto; /* Reset width */
    max-width: none;
    box-shadow: 0 2px 8px rgb(0 0 0 / 5%);
    padding: 1.5rem;
    border-radius: 8px; /* Ensure radius is kept */
    transition: none; /* Remove mobile transition */
  }

  /* Hide mobile close button on desktop */
  .toc .toc-close-button {
    display: none;
  }

  main {
    grid-column: 2;
  }

  /* --- Hide mobile-only elements --- */
  /* FAB is already hidden via v-if, backdrop is hidden via v-if */

  /* Restore desktop font sizes etc. */
  h2 {
    font-size: 1.8rem;
  }
  h3 {
    font-size: 1.4rem;
  }
  p {
    font-size: 1rem;
  }
}

/* --- Shared Section Styles --- */
.policy-section {
  margin-bottom: 3rem;
}
.policy-section:last-child {
  margin-bottom: 0;
}

h2 {
  border-bottom: 2px solid #eaeaea;
  color: #2c3783;
  font-weight: 700;
  margin-top: 0;
  margin-bottom: 1.5rem;
  padding-bottom: 0.5rem;
}
h3 {
  color: #2c3783;
  font-weight: 600;
  margin: 1.5rem 0 1rem;
}

.content-box {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgb(0 0 0 / 5%);
  padding: 1.5rem;
}
@media (width >= 992px) {
  .content-box {
    padding: 2rem;
  }
}

.sub-section {
  border-top: 1px solid #eaeaea;
  margin-top: 2rem;
  padding-top: 1.5rem;
}

p {
  line-height: 1.6;
  margin-bottom: 1rem;
}
p:last-child {
  margin-bottom: 0;
}

.bullet-list,
.rights-list {
  margin-top: 1rem;
  margin-bottom: 1.5rem;
  padding-left: 1.5rem;
}
.bullet-list li,
.rights-list li {
  margin-bottom: 0.75rem;
  line-height: 1.6;
}
.rights-list {
  list-style: none;
  padding-left: 0;
}
.rights-list li {
  background-color: #f2f4f9;
  border-radius: 6px;
  font-weight: 500;
  padding: 0.75rem 1rem;
}
</style>
