<template>
  <component :is="tag" :id="id" class="section-title">
    <slot />
  </component>
</template>

<script setup lang="ts">
defineOptions({ name: 'AppSectionTitle' })

withDefaults(
  defineProps<{
    tag?: 'h1' | 'h2' | 'h3'
    id?: string
  }>(),
  { tag: 'h2', id: undefined }
)
</script>

<style lang="scss" scoped>
@use '~/assets/scss/variables' as *;
@use '~/assets/scss/mixins' as *;

.section-title {
  @include section-title;
}
</style>
