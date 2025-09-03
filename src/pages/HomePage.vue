<template>
  <q-page class="page-section">
    <TitleSection title="Ecomon"></TitleSection>
    <AboutSection :title="$t('aboutTitle')" :description="$tm('aboutDescription')" />
    <SupportSeparator :text="$t('separator')" />
    <ValuesSection :content="$tm('values')" />
    <ProductsSection :content="$tm('products')" />
    <WhyChoseUsSection class="bg-grey-2" :content="$tm('whyChooseUs')" />
  </q-page>
</template>

<script setup>
import AboutSection from 'src/components/sections/AboutUsSection.vue'
import ProductsSection from 'src/components/sections/ProductsSection.vue'
import ValuesSection from 'src/components/sections/ValuesSection.vue'
import WhyChoseUsSection from 'src/components/sections/WhyChoseUsSection.vue'
import TitleSection from 'src/components/sections/TitleSection.vue'
import SupportSeparator from 'src/components/CustomSeparator.vue'
</script>

<style scoped>
.row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
}
</style>
