<template>
  <div class="layout">
    <a href="#main-content" class="skip-link">Перейти к контенту</a>
    <AppHeader />
    <div id="main-content" class="main" tabindex="-1">
      <NuxtPage />
    </div>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
</script>

<style lang="scss" scoped>
@use '~/assets/scss/variables' as *;

.skip-link {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 9999;
  padding: $space-3 $space-4;
  background: $color-accent;
  color: #fff;
  font-weight: $font-weight-semibold;
  text-decoration: none;
  transform: translateY(-100%);
  transition: transform $transition-fast;

  &:focus {
    transform: translateY(0);
    outline: 2px solid $color-text;
    outline-offset: 2px;
  }
}

.layout {
  .main {
    min-height: calc(100vh - 140px);

    &:focus {
      outline: none;
    }
  }
}
</style>
