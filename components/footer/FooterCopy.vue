<template>
  <p class="footer-copy">
    © {{ year }} {{ siteName }}
  </p>
</template>

<script setup lang="ts">
defineOptions({ name: 'FooterCopy' })

const { siteName } = useSiteConfig()
const year = new Date().getFullYear()
</script>

<style lang="scss" scoped>
.footer-copy {
  margin: 0;
}
</style>
