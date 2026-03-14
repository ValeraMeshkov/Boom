<template>
  <div class="header-social" role="list">
    <a
      v-for="link in socialLinks"
      :key="link.id"
      :href="link.href"
      :aria-label="link.name"
      class="link"
      target="_blank"
      rel="noopener noreferrer"
      role="listitem"
    >
      {{ link.label }}
    </a>
  </div>
</template>

<script setup lang="ts">
defineOptions({ name: 'HeaderSocial' })

const socialLinks = useSocialLinks()
</script>

<style lang="scss" scoped>
@use '~/assets/scss/variables' as *;

.header-social {
  display: flex;
  align-items: center;
  gap: $space-3;

  .link {
    font-size: $font-size-sm;
    color: $color-text-muted;
    padding: $space-1 $space-2;
    border-radius: $radius-sm;
    transition: color $transition-fast, background $transition-fast;

    &:hover {
      color: $color-accent;
    }
  }
}
</style>
