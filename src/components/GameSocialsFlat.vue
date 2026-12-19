<script setup lang="ts">
import { computed } from 'vue'
import { projectSubdomain } from '../siteConfig'
import { socials } from '../socials'

const props = defineProps<{ project?: string }>()

const list = computed(() => socials[props.project ?? projectSubdomain ?? 'main'])
</script>

<template>
  <div class="site-footer-socials">
    <a v-for="s in list" :key="s.url" :href="s.url" target="_blank">
      <i v-if="s.icon" :class="s.icon"></i>
      <template v-else>{{ s.label }}</template>
    </a>
  </div>
</template>