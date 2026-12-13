<script setup lang="ts">
import { RouterLink } from 'vue-router';

</script>
<template>
    <header class="site-header">
        <img src="..\..\..\assets\MarisearchLogo.svg" class="marisearch-logo"/>
        <nav class="Marisearch-site-nav">
            <router-link to="/" class="nav-link">Home</router-link>
            <router-link class="nav-link" to="/commission-info">Commission Info</router-link>
            <router-link to="/about" class="nav-link">About Me</router-link>
            <router-link to="/blog" class="nav-link">Blog/Updates</router-link>
            <div class="nav-link dropdown">
                <router-link to="/projects" class="nav-link">Projects</router-link>
                <div class="dropdown-content">
                    <router-link to="/basamortuko" class="dropdown-link basamortuko-navlink">Basamortuko</router-link>
                    <router-link to="/aslora" class="dropdown-link aslora-navlink">Aslora</router-link>
                    <router-link to="/marisearch" class="dropdown-link marisearch-navlink">Marisearch</router-link>
                </div>
               
            </div>
        </nav>
    </header>
</template>