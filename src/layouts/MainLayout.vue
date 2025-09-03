<template>
  <q-layout view="hHh lpR fFf">
    <TopBar />
    <q-page-container>
      <router-view />
    </q-page-container>
    <FooterComponent />
  </q-layout>
</template>

<script setup>
import TopBar from 'src/components/TopBar.vue'
import FooterComponent from 'src/components/FooterComponent.vue'
</script>
