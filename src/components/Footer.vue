<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'
import { computed } from 'vue'
import { projectSubdomain } from '../siteConfig';

const route = useRoute()

</script>
<template>
    <footer  class="Footer" :class="`${projectSubdomain ?? 'main'}-footer`">
                <div v-if="projectSubdomain === 'marisearch'">Marisearch <i class="fa-regular fa-copyright"></i> 2026-{{ new Date().getFullYear() }}  Sazzizzy. All rights reserved.</div>
                <div v-if="projectSubdomain === 'aslora'">Aslora <i class="fa-regular fa-copyright"></i> 2020-{{ new Date().getFullYear() }}  Sazzizzy. All rights reserved.</div>
                <div v-if="projectSubdomain === 'pipandlu'">Pip and Lu: Basamortuko <i class="fa-regular fa-copyright"></i> 2023-{{ new Date().getFullYear() }}  Sazzizzy. All rights reserved.</div>

                <p >Socials:</p>
                    <div class="site-footer-socials" v-if="projectSubdomain === null">
                        <a href="https://x.com/Sazzizzy" target="_blank"><i class=" fa-brands fa-twitter"></i></a>
                        <a href="https://www.instagram.com/sazzizzy/" target="_blank"><i class=" fa-brands fa-instagram"></i></a>
                        <a href="https://www.reddit.com/r/Sazzizzy/" target="_blank"><i class=" fa-brands fa-reddit"></i></a>
                        <a href="https://www.facebook.com/Sazzizzy/" target="_blank"><i class="  fa-brands fa-facebook"></i></a>
                        <a href="https://bsky.app/profile/sazzizzy.bsky.social" target="_blank"><i class=" fa-brands fa-bluesky"></i></a>
                        <a href="https://www.threads.com/@sazzizzy" target="_blank"><i class=" fa-brands fa-threads"></i></a>
                        <a href="mailto:sazzizzy@sazzizzy.com" target="_blank"><i class=" fa-solid fa-envelope"></i></a>
                        <a href="https://www.twitch.tv/sazzizzy" target="_blank"><i class=" fa-brands fa-twitch"></i></a>
                        <a href="https://discord.gg/BzQz44sJ8U" target="_blank"><i class=" fa-brands fa-discord"></i></a>
                        <a href="https://www.artstation.com/sarahkeeley" target="_blank"><i class=" fa-brands fa-artstation"></i></a>
                        <a href="https://www.deviantart.com/sazzizzy" target="_blank"><i class=" fa-brands fa-deviantart"></i></a>
                        <a href="https://vgen.co/Sazzizzy" target="_blank"> vgen</a>
                    </div>
                    <div class="site-footer-socials" v-if="projectSubdomain === 'marisearch'"">
                        <a href="https://x.com/AsloraGame/" target="_blank"><i class=" fa-brands fa-twitter"></i></a>
                        <a href="https://www.instagram.com/asloragame/" target="_blank"><i class=" fa-brands fa-instagram"></i></a>
                        <a href="https://www.reddit.com/r/Marisearch/" target="_blank"><i class=" fa-brands fa-reddit"></i></a>
                        <a href="https://www.facebook.com/Marisearch" target="_blank"><i class="  fa-brands fa-facebook"></i></a>
                        <a href="https://bsky.app/profile/sazzizzy.bsky.social" target="_blank"><i class=" fa-brands fa-bluesky"></i></a>
                        <a href="https://www.threads.com/@sazzizzy" target="_blank"><i class=" fa-brands fa-threads"></i></a>
                        <a href="mailto:marisearch@sazzizzy.com" target="_blank"><i class=" fa-solid fa-envelope"></i></a>
                        <a href="https://www.twitch.tv/sazzizzy" target="_blank"><i class=" fa-brands fa-twitch"></i></a>
                        <a href="https://discord.gg/BzQz44sJ8U" target="_blank"><i class=" fa-brands fa-discord"></i></a>
                    </div>
                    <div class="site-footer-socials" v-if="projectSubdomain === 'pipandlu'"">
                        <a href="https://x.com/MarisearchGame" target="_blank"><i class=" fa-brands fa-twitter"></i></a>
                        <a href="https://www.instagram.com/pipandlugame/" target="_blank"><i class=" fa-brands fa-instagram"></i></a>
                        <a href="https://www.reddit.com/r/PipAndLu/" target="_blank"><i class=" fa-brands fa-reddit"></i></a>
                        <a href="https://www.facebook.com/PipAndLu/" target="_blank"><i class="  fa-brands fa-facebook"></i></a>
                        <a href="https://bsky.app/profile/sazzizzy.bsky.social" target="_blank"><i class=" fa-brands fa-bluesky"></i></a>
                        <a href="https://www.threads.com/@sazzizzy" target="_blank"><i class=" fa-brands fa-threads"></i></a>
                        <a href="mailto:pipandlu@sazzizzy.com" target="_blank"><i class=" fa-solid fa-envelope"></i></a>
                        <a href="https://www.twitch.tv/sazzizzy" target="_blank"><i class=" fa-brands fa-twitch"></i></a>
                        <a href="https://discord.gg/BzQz44sJ8U" target="_blank"><i class=" fa-brands fa-discord"></i></a>
                    </div>
                    <div class="site-footer-socials" v-if="projectSubdomain === 'aslora'"">
                        <a href="https://x.com/AsloraGame" target="_blank"><i class=" fa-brands fa-twitter"></i></a>
                        <a href="https://www.instagram.com/sazzizzy/" target="_blank"><i class=" fa-brands fa-instagram"></i></a>
                        <a href="https://www.reddit.com/r/Aslora/" target="_blank"><i class=" fa-brands fa-reddit"></i></a>
                        <a href="https://www.facebook.com/AsloraGame/" target="_blank"><i class="  fa-brands fa-facebook"></i></a>
                        <a href="https://bsky.app/profile/sazzizzy.bsky.social" target="_blank"><i class=" fa-brands fa-bluesky"></i></a>
                        <a href="https://www.threads.com/@sazzizzy" target="_blank"><i class=" fa-brands fa-threads"></i></a>
                        <a href="mailto:aslora@sazzizzy.com" target="_blank"><i class=" fa-solid fa-envelope"></i></a>
                        <a href="https://www.twitch.tv/sazzizzy" target="_blank"><i class=" fa-brands fa-twitch"></i></a>
                        <a href="https://discord.gg/BzQz44sJ8U" target="_blank"><i class=" fa-brands fa-discord"></i></a>
                        <a href="https://www.artstation.com/sarahkeeley" target="_blank"><i class=" fa-brands fa-artstation"></i></a>
                    </div>
            <a href="https://sazzizzy.com" class="site-navlink" :class="`${projectSubdomain ?? 'main'}-navlink`">Main site</a>

        
    </footer>
</template>