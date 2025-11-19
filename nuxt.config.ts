// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/image', '@nuxtjs/tailwindcss','@nuxt/content'],
 
  image: {
    domains: ['http://localhost:3000','https://www.mg-web.devsecsolutions.net'],
    provider: 'ipx',
            
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536,
      '2xl': 1536
    },
    format: ['webp'],       
    quality: 80                  
  },
})