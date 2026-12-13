<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import NavBarHeader from './components/NavBarHeader.vue'

const projectPaths = [
  '/projects/marisearch',
  '/projects/aslora',
  '/projects/basamortuko'
]
const route = useRoute()
const hideMainNav = computed(() =>
  projectPaths.some(path => route.path.startsWith(path))
)
</script>

<template>
  
  <NavBarHeader v-if="!hideMainNav" />
  <router-view />
</template>