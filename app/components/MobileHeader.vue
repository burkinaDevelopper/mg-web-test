<template>
  <header class="flex lg:hidden justify-between items-center p-4 relative z-50">
   
    <div class="relative" >
      <NuxtImg
        src="/logo.png"
        class="w-12 border-2 border-black"
        decoding="async"
        loading="lazy"
        preload
      />
    </div>

    <button class="relative" @click="toggleMenu">
      <TextAlignJustify size="32" />
    </button>

    <div
      class="absolute left-0 right-0 top-full bg-white shadow-lg  transform transition-all duration-700 ease-in-out overflow-hidden"
      :class="isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'"
      @transitionend="onMenuTransitionEnd"
      role="dialog"
      aria-modal="true"
      :aria-hidden="!isOpen"
    >
      <div class="flex flex-col items-center py-6 gap-4">
        <NuxtLink to="/" class="text-lg font-semibold" @click="toggleMenu">ACCUEIL</NuxtLink>
        <NuxtLink to="/" class="text-gray-500" @click="toggleMenu">CONTACT</NuxtLink>
      </div>
    </div>
  </header>
</template>

<script setup>
import { TextAlignJustify } from 'lucide-vue-next';
import { ref, watch } from 'vue';

const isOpen = ref(false);
const headerHidden = ref(false);

const toggleMenu = () => {
  if (!isOpen.value) headerHidden.value = false;
  isOpen.value = !isOpen.value;
};

function onMenuTransitionEnd(e) {
  if (e.propertyName !== 'transform') return;
  if (!isOpen.value) {
    headerHidden.value = true;
  }
}

watch(isOpen, (val) => {
  if (process.client) {
    document.body.style.overflow = val ? 'hidden' : '';
  }
});
</script>

<style scoped>

</style>
