<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { projectSubdomain } from './siteConfig'
import NavBarHeader from './components/NavBarHeader.vue'
import Footer from './components/Footer.vue'

const route = useRoute()
const hideMainNav = computed(() => projectSubdomain !== null)
const hideFooter = computed(() => projectSubdomain !== null)
</script>

<template>
  
  <NavBarHeader v-if="!hideMainNav" />
  <main>
    <router-view />
  </main>
  <Footer/>
</template>