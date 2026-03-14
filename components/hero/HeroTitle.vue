<template>
  <h1 :id="id" class="hero-title">
    {{ text }}
  </h1>
</template>

<script setup lang="ts">
defineOptions({ name: 'HeroTitle' })

withDefaults(
  defineProps<{
    text: string
    id?: string
  }>(),
  { id: undefined }
)
</script>

<style lang="scss" scoped>
@use '~/assets/scss/variables' as *;

.hero-title {
  font-size: $font-size-hero;
  font-weight: $font-weight-bold;
  line-height: $line-height-tight;
  margin-bottom: $space-3;
  color: $color-text;
}
</style>
