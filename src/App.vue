<script setup lang="ts">
import { computed } from 'vue'
import { projectSubdomain } from './siteConfig'
import NavBarHeader from './components/NavBarHeader.vue'
import Footer from './components/Footer.vue'

const hideMainNav = computed(() => projectSubdomain !== null)
</script>

<template>
  
  <NavBarHeader v-if="!hideMainNav" />
  <main>
    <router-view />
  </main>
  <Footer/>
</template>