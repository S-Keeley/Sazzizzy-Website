<script setup lang="ts">
import { projectSubdomain } from '../siteConfig';
import GameSocialsFlat from './GameSocialsFlat.vue';
import SazzizzyLogo from './SazzizzyLogo.vue'

</script>
<template>
    <footer  class="Footer" :class="`${projectSubdomain ?? 'main'}-footer`">
        <a href="https://sazzizzy.com">
            <SazzizzyLogo class="footer-saz-logo" />
        </a>
        <div v-if="projectSubdomain === 'marisearch'">Marisearch <i class="fa-regular fa-copyright"></i> 2026-{{ new Date().getFullYear() }}  Sazzizzy. All rights reserved.</div>
        <div v-if="projectSubdomain === 'aslora'">Aslora <i class="fa-regular fa-copyright"></i> 2020-{{ new Date().getFullYear() }}  Sazzizzy. All rights reserved.</div>
        <div v-if="projectSubdomain === 'rewand'">Pip and Lu: Basamortuko <i class="fa-regular fa-copyright"></i> 2023-{{ new Date().getFullYear() }}  Sazzizzy. All rights reserved.</div>

        <GameSocialsFlat />
        <a href="https://sazzizzy.com" class="site-navlink" :class="`${projectSubdomain ?? 'main'}-navlink`">Main site</a>

        
    </footer>
</template>