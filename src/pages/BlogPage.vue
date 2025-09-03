<template>
  <q-page class="page-section">
    <TitleSection :title="$t('blogPage.title')" />
    <BlogPostsSection :content="$tm('blogPage')" />
  </q-page>
</template>

<script setup>
import TitleSection from 'src/components/sections/TitleSection.vue'
import BlogPostsSection from 'src/components/sections/BlogPostsSection.vue'
</script>
