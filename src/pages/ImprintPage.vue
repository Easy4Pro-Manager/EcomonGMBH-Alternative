<template>
  <q-page class="page-section">
    <div class="imprint-content">
      <h1 class="imprint-title">{{ $t('imprint.title') }}</h1>
      <div class="imprint-divider"></div>
      <div class="imprint-details">
        <p>Ecomon GMBH</p>
        <p>{{ $t('contact.info.address') }}</p>
        <p>{{ $t('contact.info.city') }}</p>
        <!-- <p class="imprint-registration">FN 579431 f (Handelsgericht Wien)</p> -->
      </div>
    </div>
  </q-page>
</template>

<script setup></script>

<style scoped>
.page-section {
  background-color: #f9f9f9;
  display: flex;
  justify-content: center;
  min-height: 60vh;
  padding: 3rem 1rem;
}

.imprint-content {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgb(0 0 0 / 5%);
  max-width: 800px;
  padding: 2.5rem;
  width: 100%;
}

.imprint-title {
  color: #2c3783;
  font-size: 2rem;
  font-weight: 600;
}

.imprint-divider {
  background-color: #2c3783;
  height: 3px;
  margin-bottom: 2rem;
  width: 60px;
}

.imprint-details p {
  color: #333;
}

.imprint-registration {
  color: #666 !important;
  font-size: 1rem !important;
  margin-top: 1.5rem !important;
}

@media (width <= 768px) {
  .imprint-content {
    padding: 1.5rem;
  }

  .imprint-title {
    font-size: 1.7rem;
  }

  .imprint-details p {
    font-size: 1rem;
  }
}
</style>
