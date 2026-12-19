<script setup lang="ts">
import GameSocialsFlat from '../components/GameSocialsFlat.vue';

</script>

<template>
    <div class="project">
        <a href="https://aslora.sazzizzy.com" class="aslora-project">
            <span class="project-title">Aslora-</span> 
            <span>Aslora is a game I am currently developing! More information will be added soon.</span>
            <span>Click on this bubble to be taken to the relevant project page!</span>
            <GameSocialsFlat project="aslora" />
        </a>
        <a href="https://pipandlu.sazzizzy.com" class="pipandlu-project">
            <span class="project-title">Pip and Lu: Basamortuko-</span> 
            <span>Pip and Lu: Basamortuko is a game I am currently developing! More information will be added soon.</span>
            <span>Click on this bubble to be taken to the relevant project page!</span>
            <GameSocialsFlat project="pipandlu" />
        </a>
        <a href="https://marisearch.sazzizzy.com" class="marisearch-project">
            <span class="project-title">Marisearch-</span> 
            <span> Marisearch is a game I am currently developing! More information will be added soon.</span>
            <span>Click on this bubble to be taken to the relevant project page!</span>
            <GameSocialsFlat project="marisearch" />
        </a>
    </div>

</template>