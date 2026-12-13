<script setup lang="ts">
import { RouterLink } from 'vue-router';

</script>

<script setup lang="ts">
</script> 

<template>
    <header class="site-header">
        <h1 class="site-title">Sazzizzy's Site</h1>
        <nav class="site-nav">
            <router-link to="/" class="nav-link">Home</router-link>
            <router-link class="nav-link" to="/commission-info">Commission Info</router-link>
            <router-link to="/about" class="nav-link">About Me</router-link>
            <router-link to="/blog" class="nav-link">Blog/Updates</router-link>
            <div class="nav-link dropdown">
                <router-link to="/projects" class="nav-link">Projects</router-link>
                <div class="dropdown-content">
                    <router-link to="/projects/basamortuko" class="dropdown-link basamortuko-navlink">Basamortuko</router-link>
                    <router-link to="/projects/aslora" class="dropdown-link aslora-navlink">Aslora</router-link>
                    <router-link to="/projects/marisearch" class="dropdown-link marisearch-navlink">Marisearch</router-link>
                </div>
               
            </div>
        </nav>
    </header>
</template>