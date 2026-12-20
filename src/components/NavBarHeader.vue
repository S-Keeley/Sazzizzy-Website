<script setup lang="ts">
import { RouterLink } from 'vue-router';
import SazzizzyLogo from './SazzizzyLogo.vue';

</script>

<script setup lang="ts">
</script> 

<template>
    <header class="site-header">
        <h1 class="site-title" ><sazzizzy-logo class="nav-saz-logo" /></h1>
        <nav class="site-nav">
            <router-link to="/" class="nav-link">Home</router-link>
            <router-link class="nav-link" to="/commission-info">Commission Info</router-link>
            <router-link to="/about" class="nav-link">About Me</router-link>
            <router-link to="/blog" class="nav-link">Blog/Updates</router-link>
            <div class="nav-link dropdown">
                <router-link to="/projects" class="nav-link">Projects</router-link>
                <div class="dropdown-content">
                    <a href="https://aslora.sazzizzy.com" class="dropdown-link aslora-navlink">Aslora</a>
                    <a href="https://rewand.sazzizzy.com" class="dropdown-link basamortuko-navlink">Rewand</a>
                    <a href="https://marisearch.sazzizzy.com" class="dropdown-link marisearch-navlink">Marisearch</a>
                </div>
               
            </div>
        </nav>
    </header>
</template>