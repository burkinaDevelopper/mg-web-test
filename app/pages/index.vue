<template>
  <div class="flex">
   
    <Sidebar />

    <main class="flex-1 overflow-x-hidden">
      
      <MobileHeader />

      <Gallery />

      <TheFooter />
    </main>
  </div>
</template>

<script setup lang="ts">

useHead({
  title: 'MH Architecture',
  meta: [
    { name: 'description', content: 'My amazing site MH Architecture' },
  ],
})


</script>
