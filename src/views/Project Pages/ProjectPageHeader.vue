<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { projectSubdomain } from '../../siteConfig';

</script>
<template>
    <header v-if="projectSubdomain === 'marisearch'" class="site-header marisearch-nav">
        <img src="..\..\assets\Marisearch\MarisearchLogo.svg" class="marisearch-logo"/>
        <nav class="marisearch-nav">
            <a class="nav-link" href="https://sazzizzy.com/blog?project=marisearch">Blog/Updates</a>
            <div class="nav-link dropdown">
                <a href="https://sazzizzy.com/projects" class="nav-link">Other Projects</a>
                <div class="dropdown-content">
                    <router-link to="/projects/basamortuko" class="dropdown-link basamortuko-navlink">Basamortuko</router-link>
                    <router-link to="/projects/aslora" class="dropdown-link aslora-navlink">Aslora</router-link>
                </div>
            </div>
        </nav>
    </header>
    <header v-if="projectSubdomain === 'pipandlu'" class="site-header basamortuko-nav">
        <!-- <img src="..\..\assets\Marisearch\MarisearchLogo.svg" class="marisearch-logo"/> -->
        <div>Pip and Lu: Basamortuko</div>
        <nav class="basamortuko-nav">
            <a class="nav-link" href="https://sazzizzy.com/blog?project=pipandlu">Blog/Updates</a>
            <div class="nav-link dropdown">
                <a href="https://sazzizzy.com/projects" class="nav-link">Other Projects</a>
                <div class="dropdown-content">
                    <router-link to="/projects/basamortuko" class="dropdown-link basamortuko-navlink">Pip and Lu: Basamortuko</router-link>
                    <router-link to="/projects/aslora" class="dropdown-link aslora-navlink">Aslora</router-link>
                </div>
            </div>
        </nav>
    </header>
    
    
</template>