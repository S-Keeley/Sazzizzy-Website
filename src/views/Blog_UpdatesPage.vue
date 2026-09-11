<script setup lang="ts">
    import {computed, ref, watch} from 'vue'
    
    import { useRoute, useRouter } from 'vue-router'
    const route = useRoute()
    const router = useRouter()
    interface BlogPost {
        id: number
        title: string
        dateWritten: string
        relevantProjects: string[]
        body: string
    }
    const posts: BlogPost[] = [
    { id: 1, title: 'Lorem Ipsum Title', dateWritten: 'Sept 1, 2026', relevantProjects: ['Basamortuko'], body: `...` },
    { id: 2, title: 'Second Fake Post', dateWritten: 'Aug 20, 2026', relevantProjects: ['Aslora'], body: `...` },
    { id: 3, title: 'Third Fake Post', dateWritten: 'Aug 10, 2026', relevantProjects: ['Basamortuko', 'Aslora'], body: `...` }
    ]
    const initialId = route.params.id ? Number(route.params.id) : posts[posts.length - 1].id

    const allProjects = computed(() => {
        const set = new Set<string>()
            posts.forEach(p => p.relevantProjects.forEach(proj => set.add(proj)))
            return ['All', ...Array.from(set).sort()]
    })
        const selectedProjects = ref<string[]>(allProjects.value.filter(p=> p !== "All"))    


    const filteredPosts = computed(() =>
        posts.filter(p => p.relevantProjects.some(proj => selectedProjects.value.includes(proj)))
    )
    const selectedPostId = ref<number>(initialId)
    const selectedPost = () => posts.find(p => p.id === selectedPostId.value)!


    function selectPost(id: number) {
        selectedPostId.value = id
        router.push(`/blog/${id}`)
    }
    watch(() => route.params.id, (newId) => {
        if (newId) selectedPostId.value = Number(newId)
    })

    function projectSlug(projectName: string): string {
    return projectName.toLowerCase().replace(/\s+/g, '-')
    } 
</script>

<template>
    <section class="blog-content">
        <div class="blog-main">
            <div class="blog-title">
                {{selectedPost().title}} <br>--------------------
            </div>
            <div class="blog-date">
            Date written: {{ selectedPost().dateWritten }}                  
            </div>
            <div class="blog-genre">
            Relevant Project/s: {{ selectedPost().relevantProjects }}           
            </div>
            <br>
            <p class="blog-body">
                {{ selectedPost().body }}
            </p>
        </div>
        <div class="blog-buttonholder">
            <div class="project-checkboxes">
                Project Filter:<br>
                <label v-for="proj in allProjects.filter(p => p !== 'All')" :key="proj">
                    <input type="checkbox" :value="proj" v-model="selectedProjects" />
                    {{ proj }}
                </label>
            </div>

            <div class="blog-buttons">
            <button 
             v-for="post in filteredPosts"
            :key="post.id"
            class="blob-btn"
            :class="`blob-btn--${projectSlug(post.relevantProjects[0])}`"
            @click="selectPost(post.id)">
                {{ post.title }}
                <span
                v-for="proj in post.relevantProjects.slice(1)"
                :key="proj"
                class="project-dot"
                :class="`project-dot--${projectSlug(proj)}`"
                ></span>
                <span class="blob-btn__inner">
                    <span class="blob-btn__blobs">
                    <span class="blob-btn__blob"></span>
                    <span class="blob-btn__blob"></span>
                    <span class="blob-btn__blob"></span>
                    <span class="blob-btn__blob"></span>
                </span>
                </span>
              
            </button>

            </div>
        </div>
    </section>
    <svg xmlns="http://www.w3.org/2000/svg" version="1.1" style="position: absolute; width: 0; height: 0;">
    <defs>
        <filter id="goo">
        <feGaussianBlur in="SourceGraphic" result="blur" stdDeviation="10"></feGaussianBlur>
        <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 21 -7" result="goo"></feColorMatrix>
        <feBlend in2="goo" in="SourceGraphic" result="mix"></feBlend>
        </filter>
    </defs>
    </svg>
</template>
