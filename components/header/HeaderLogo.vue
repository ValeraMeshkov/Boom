<template>
  <NuxtLink to="/" class="header-logo" :aria-label="ariaLabel">
    <span class="icon" aria-hidden="true">{{ icon }}</span>
    <span class="text">{{ siteName }}</span>
  </NuxtLink>
</template>

<script setup lang="ts">
defineOptions({ name: 'HeaderLogo' })

const { siteName } = useSiteConfig()
const ariaLabel = computed(() => `На главную — ${siteName}`)
const icon = '🎁'
</script>

<style lang="scss" scoped>
@use '~/assets/scss/variables' as *;

.header-logo {
  display: inline-flex;
  align-items: center;
  gap: $space-2;
  font-weight: $font-weight-bold;
  font-size: 1.125rem;
  color: $color-text;

  .icon {
    font-size: 1.5rem;
  }

  .text {
    white-space: nowrap;
  }
}
</style>
