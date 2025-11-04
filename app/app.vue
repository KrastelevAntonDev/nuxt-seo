<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">

useHead({
  link: [
    { rel: 'apple-touch-icon', sizes: '57x57', href: '/icons/favicon-57x57.png' },
    { rel: 'apple-touch-icon', sizes: '60x60', href: '/icons/favicon-60x60.png' },
    { rel: 'apple-touch-icon', sizes: '72x72', href: '/icons/favicon-72x72.png' },
    { rel: 'apple-touch-icon', sizes: '76x76', href: '/icons/favicon-76x76.png' },
    { rel: 'apple-touch-icon', sizes: '114x114', href: '/icons/favicon-114x114.png' },
    { rel: 'apple-touch-icon', sizes: '120x120', href: '/icons/favicon-120x120.png' },
    { rel: 'apple-touch-icon', sizes: '144x144', href: '/icons/favicon-144x144.png' },
    { rel: 'apple-touch-icon', sizes: '152x152', href: '/icons/favicon-152x152.png' },
    { rel: 'apple-touch-icon', sizes: '180x180', href: '/icons/favicon-180x180.png' },

    { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/icons/favicon-16x16.png' },
    { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/icons/favicon-32x32.png' },
    { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/icons/favicon-96x96.png' },
    { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/icons/favicon-192x192.png' },

    { rel: 'shortcut icon', type: 'image/x-icon', href: '/icons/favicon.ico' },
    { rel: 'icon', type: 'image/x-icon', href: '/icons/favicon.ico' }
  ],
  meta: [
    { name: 'msapplication-TileColor', content: '#ffffff' },
    { name: 'msapplication-TileImage', content: '/icons/favicon-144x144.png' },
    { name: 'msapplication-config', content: '/icons/browserconfig.xml' },

    { name: 'theme-color', content: '#ffffff' }
  ]
})
</script>
