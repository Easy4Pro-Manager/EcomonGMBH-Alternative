<template>
  <section class="esg-section">
    <div class="container">
      <div class="header-wrapper">
        <h2 class="section-title">{{ content.header }}</h2>
        <div class="header-accent"></div>
        <p class="section-intro">{{ content.intro }}</p>
      </div>

      <div class="features-grid">
        <div
          v-for="(feature, index) in content.features.slice(0, 4)"
          :key="'first-' + index"
          class="feature-card"
          :class="{ 'accent-card': feature.accent }"
        >
          <div class="feature-header">
            <div class="feature-icon-wrapper">
              <q-icon name="insights" class="feature-icon" />
            </div>
            <h3 class="feature-title">{{ feature.title }}</h3>
          </div>
          <div class="feature-content">
            <p v-for="(paragraph, pIndex) in feature.content" :key="pIndex">
              {{ paragraph }}
            </p>
          </div>
        </div>
      </div>

      <div class="features-grid second-row">
        <div
          v-for="(feature, index) in content.features.slice(4, 6)"
          :key="'second-' + index"
          class="feature-card"
          :class="{ 'accent-card': feature.accent }"
        >
          <div class="feature-header">
            <div class="feature-icon-wrapper">
              <q-icon name="insights" class="feature-icon" />
            </div>
            <h3 class="feature-title">{{ feature.title }}</h3>
          </div>
          <div class="feature-content">
            <p v-for="(paragraph, pIndex) in feature.content" :key="pIndex">
              {{ paragraph }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ESGReporting',
  props: {
    content: {
      type: Object,
      required: true,
    },
  },
}
</script>

<style scoped>
.esg-section {
  display: flex;
  justify-content: center;
  width: 100%;
}

.container {
  width: 85%;
  margin: 0 auto;
  padding: 1.5rem;
}

.header-wrapper {
  position: relative;
  margin-bottom: 2.5rem;
  text-align: center;
}

.section-title {
  font-size: 34px;
  font-weight: 700;
  color: #0d3b66;
  margin-bottom: 1.25rem;
  line-height: 1.3;
}

.header-accent {
  width: 60px;
  height: 4px;
  background: linear-gradient(90deg, #38b6ff, #3a86ff);
  border-radius: 2px;
  margin: 0 auto 1.5rem;
}

.section-intro {
  font-size: 15px;
  color: #4a5c6c;
  line-height: 1.7;
  max-width: 800px;
  margin: 0 auto;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.second-row {
  grid-template-columns: repeat(2, 1fr);
  margin-bottom: 0;
}

.feature-card {
  background: white;
  padding: 1.75rem;
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.03);
  border-top: 3px solid #3a86ff;
}

.accent-card {
  border-top-color: #38b6ff;
  background: linear-gradient(to bottom, #f2f9ff 0%, #ffffff 100%);
}

.feature-header {
  display: flex;
  align-items: center;
  margin-bottom: 1.25rem;
  min-height: 60px;
}

.feature-icon-wrapper {
  width: 44px;
  height: 44px;
  background: linear-gradient(135deg, #3a86ff, #38b6ff);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 1rem;
  flex-shrink: 0;
}

.feature-icon {
  color: white;
  font-size: 22px;
}

.feature-title {
  font-size: 24px;
  font-weight: 600;
  color: #0d3b66;
  margin: 0;
  line-height: 1.3;
}

.feature-content p {
  color: #4a5c6c;
  text-align: justify;
}

.feature-content p:last-child {
  margin-bottom: 0;
}

@media (max-width: 1750px) {
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .container {
    max-width: 750px;
    width: 95%;
    padding: 0 16px;
  }

  .features-grid,
  .second-row {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .feature-card {
    width: 100%;
    padding: 20px;
    box-sizing: border-box;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 12px;
    max-width: 420px;
    width: 95%;
  }

  .feature-card {
    padding: 16px;
  }

  .feature-title {
    font-size: 20px;
  }
}
</style>
