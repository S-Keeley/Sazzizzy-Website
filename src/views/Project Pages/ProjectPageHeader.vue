<script setup lang="ts">
import { projectSubdomain } from '../../siteConfig';
console.log('projectSubdomain:', projectSubdomain)
</script>
<template>
    <header v-if="projectSubdomain === 'marisearch'" class="site-header marisearch-nav">
        <img src="..\..\assets\Marisearch\MarisearchLogo.svg" class="marisearch-logo"/>
        <nav class="marisearch-nav">
            <a class="nav-link" href="https://sazzizzy.com/blog?project=marisearch">Blog/Updates</a>
            <div class="nav-link dropdown">
                <a href="https://sazzizzy.com/projects" class="nav-link">Other Projects</a>
                <div class="dropdown-content">
                    <a href="https://aslora.sazzizzy.com" class="dropdown-link aslora-navlink">Aslora</a>
                    <a href="https://pipandlu.sazzizzy.com" class="dropdown-link basamortuko-navlink">Pip and Lu: Basamortuko</a>
                </div>
            </div>
        </nav>
    </header>
    <header v-if="projectSubdomain === 'pipandlu'" class="site-header pipandlu-nav">
        <img src="..\..\assets\Basamortuko\App_IconCorrectSize.png" class="pipandlu-logo"/>
        <div class="pipandlu-nav-title">Pip and Lu: Basamortuko</div>
        <nav class="pipandlu-nav">
            <a class="nav-link" href="https://sazzizzy.com/blog?project=pipandlu">Blog/Updates</a>
            <div class="nav-link dropdown">
                <a href="https://sazzizzy.com/projects" class="nav-link">Other Projects</a>
                <div class="dropdown-content">
                   <a href="https://aslora.sazzizzy.com" class="dropdown-link aslora-navlink">Aslora</a>
                    <a href="https://marisearch.sazzizzy.com" class="dropdown-link marisearch-navlink">Marisearch</a>
                </div>
            </div>
        </nav>
    </header>
     <header v-if="projectSubdomain === 'aslora'" class="site-header aslora-nav">
        <div class="aslora-nav-title">Aslora</div>
        <nav class="aslora-nav">
            <a class="nav-link" href="https://sazzizzy.com/blog?project=aslora">Blog/Updates</a>
            <div class="nav-link dropdown">
                <a href="https://sazzizzy.com/projects" class="nav-link">Other Projects</a>
                <div class="dropdown-content">
                    <a href="https://pipandlu.sazzizzy.com" class="dropdown-link basamortuko-navlink">Pip and Lu: Basamortuko</a>
                    <a href="https://marisearch.sazzizzy.com" class="dropdown-link marisearch-navlink">Marisearch</a>
                </div>
            </div>
        </nav>
    </header>
</template>