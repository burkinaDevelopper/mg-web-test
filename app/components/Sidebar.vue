<script setup lang="ts">


</script>

<template>
  <aside class="hidden lg:flex flex-col justify-between items-center w-[255px] h-screen p-6 border-r border-gray-200 ">
    <div class="fixed flex flex-col justify-between items-center h-screen  m-auto w-[255px]">
      <div  class="flex flex-col items-center w-full mt-12" >
        <div class="w-[130px]">
          <NuxtImg src="/logo.png" densities="x1"  alt="MH Logo" class="w-full mb-12 border-2 border-black "
           decoding="async"
          loading="lazy"
          preload/>
        </div>
        <nav class="space-y-8 text-sm tracking-widest">
          <div class="font-semibold text-justify-center flex flex-col items-center ">
            <NuxtLink to="/">ACCUEIL</NuxtLink>
            <NuxtLink class="text-gray-500 my-1" to="/">CONTACT</NuxtLink>
          </div>

          <div class="pt-8 font-semibold text-justify-center flex flex-col items-center">
            <NuxtLink to="/">TOUT</NuxtLink>
            <NuxtLink class="text-gray-500 my-1" to="/">VILLA</NuxtLink>
            <NuxtLink class="text-gray-500 " to="/">PUBLIC</NuxtLink>
          </div>
         
        </nav>
      </div>
      <footer class="text-xs text-gray-400 absolute bottom-12 w-full text-center">
        © 2025 MH ARCHITECTURE
      </footer>
      
    </div>
  </aside>
</template>
