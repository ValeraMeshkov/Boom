<template>
  <a
    :href="href"
    class="external-link"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="ariaLabel"
  >
    <slot>{{ label }}</slot>
  </a>
</template>

<script setup lang="ts">
defineOptions({ name: 'AppExternalLink' })

defineProps<{
  href: string
  label: string
  ariaLabel?: string
}>()
</script>

<style lang="scss" scoped>
.external-link {
  color: inherit;
  text-decoration: none;
  cursor: pointer;
}
</style>
