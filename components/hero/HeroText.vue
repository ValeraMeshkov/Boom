<template>
  <p class="hero-text">
    {{ text }}
  </p>
</template>

<script setup lang="ts">
defineOptions({ name: 'HeroText' })

defineProps<{
  text: string
}>()
</script>

<style lang="scss" scoped>
@use '~/assets/scss/variables' as *;

.hero-text {
  font-size: $font-size-xl;
  color: $color-text-muted;
  margin-bottom: $space-6;
}
</style>
