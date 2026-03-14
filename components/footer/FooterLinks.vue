<template>
  <div class="footer-links" role="list">
    <AppExternalLink
      v-for="link in contactLinks"
      :key="link.id"
      :href="link.href"
      :label="link.label"
      :aria-label="link.name"
      class="item"
    />
  </div>
</template>

<script setup lang="ts">
defineOptions({ name: 'FooterLinks' })

const contactLinks = useContactLinks()
</script>

<style lang="scss" scoped>
@use '~/assets/scss/variables' as *;

.footer-links {
  display: flex;
  gap: $space-4;
  flex-wrap: wrap;
  justify-content: center;

  :deep(a) {
    color: rgba(255, 255, 255, 0.9);
    text-decoration: underline;

    &:hover {
      color: $color-footer-text-hover;
    }
  }
}
</style>
