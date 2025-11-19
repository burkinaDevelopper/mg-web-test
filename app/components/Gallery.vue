<template>
    <Lightgallery
        class="flex flex-wrap gap-1"
        :settings="{ speed: 500, plugins: plugins }"
        :onInit="onInit"
        :onBeforeSlide="onBeforeSlide"
    >
        <a
            v-for="value in projects"
            :key="value.id"
            :href="value.image"
            class="group block relative overflow-hidden cardCustom"
        >
            <div class="w-full relative pt-[100%]">
                <NuxtImg class="absolute inset-0 w-full h-full object-cover" :alt="value.title" 
                :src="value.image" 
                decoding="async"
                loading="lazy"
                preload
                />
            </div>
            <span class="absolute inset-0 bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <span class="px-2 text-center">{{ value.title }}</span> 
            </span>
        </a>
    </Lightgallery>
</template>

<script setup lang="ts">
import { ref, watch, nextTick, defineProps, onMounted } from 'vue'
import Lightgallery from 'lightgallery/vue'
import lgThumbnail from 'lightgallery/plugins/thumbnail'
import lgZoom from 'lightgallery/plugins/zoom'
import { DataImages } from '../../content/dataImage'


const plugins = [lgThumbnail, lgZoom]
type ImageItem = { id: number; title: string; image: string }
const { data: projects } = await useAsyncData<ImageItem[]>('projects', () => DataImages.getImages())

const props = defineProps<{ items?: Array<any> }>()

const galleryInstance = ref<any>(null)

function onInit(payload?: any) {
   
    let inst = null
    if (!payload) inst = null
    else if (payload.detail && payload.detail.instance) inst = payload.detail.instance
    else if (payload.instance) inst = payload.instance
    else inst = payload

    galleryInstance.value = inst
    console.log('lightGallery initialized, instance captured:', !!inst, payload)
}

function onBeforeSlide() {
    console.log('calling before slide')
}

// ensure lightGallery refresh after projects are available
await nextTick()
if (galleryInstance.value?.refresh) galleryInstance.value.refresh()



watch(
    () => props.items,
    () => {
        nextTick(() => {
            if (galleryInstance.value && typeof galleryInstance.value.refresh === 'function') {
                galleryInstance.value.refresh()
                return
            }
            const wg = (window as any).lightGallery
            if (wg && typeof wg.refresh === 'function') wg.refresh()
        })
    }
)


watch(
    projects,
    () => {
        nextTick(() => {
            if (galleryInstance.value && typeof galleryInstance.value.refresh === 'function') {
                galleryInstance.value.refresh()
                return
            }
            const wg = (window as any).lightGallery
            if (wg && typeof wg.refresh === 'function') wg.refresh()
        })
    },
    { deep: true }
)

</script>
<style lang="css">
@import 'lightgallery/css/lightgallery.css';
@import 'lightgallery/css/lg-thumbnail.css';
@import 'lightgallery/css/lg-zoom.css';


.countries-container {
  display: flex;
  flex-wrap: wrap;
  
}
.cardCustom {
  flex: 1 0 20%;
  min-width: 355px;
  transition: 0.5s;
}

@media screen and (max-width: 450px){
    .cardCustom {
        min-width: 100%;
    }
}

</style>
