<template>
  <q-page class="page-section">
    <TitleSection :title="$t('fiesda.header')"> </TitleSection>
    <ProductDescriptionSection class="bg-grey-2" :product="$tm('fiesda')" />
    <BenefitsSection
      :title="$t('fiesdaBenefitsTitle')"
      :listItems="$tm('fiesdaBenefitsListItems')"
    />
    <ESGReportingSection class="bg-grey-2" :content="$tm('fiesdaReporting')" />
    <FAQSection :content="$tm('faqFiesda')" />
  </q-page>
</template>

<script setup>
import ProductDescriptionSection from 'src/components/sections/ProductDescriptionSection.vue'
import TitleSection from 'src/components/sections/TitleSection.vue'
import BenefitsSection from 'src/components/sections/BenefitsSection.vue'
import ESGReportingSection from 'src/components/sections/ESGReportingSection.vue'
import FAQSection from 'src/components/sections/FAQSection.vue'
</script>
