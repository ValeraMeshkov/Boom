<template>
  <nav class="header-nav" aria-label="Основное меню">
    <NuxtLink
      v-for="item in navItems"
      :key="item.id"
      :to="item.href"
      class="link"
      @click="onLinkClick"
    >
      {{ item.label }}
    </NuxtLink>
  </nav>
</template>

<script setup lang="ts">
import { NAV_ITEMS } from '~/constants/navigation'

defineOptions({ name: 'HeaderNav' })

const navItems = NAV_ITEMS

const emit = defineEmits<{
  linkClick: []
}>()

function onLinkClick() {
  emit('linkClick')
}
</script>

<style lang="scss" scoped>
@use '~/assets/scss/variables' as *;

.header-nav {
  display: flex;
  align-items: center;
  gap: $space-6;

  .link {
    font-size: $font-size-md;
    color: $color-text-muted;
    transition: color $transition-fast;

    &:hover,
    &.router-link-active {
      color: $color-text;
    }
  }
}
</style>
