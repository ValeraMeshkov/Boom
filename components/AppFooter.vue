<template>
  <footer class="footer">
    <AppContainer>
      <div class="inner">
        <FooterCopy />
        <FooterLinks />
      </div>
    </AppContainer>
  </footer>
</template>

<script setup lang="ts">
defineOptions({ name: 'AppFooter' })
</script>

<style lang="scss" scoped>
@use '~/assets/scss/variables' as *;

.footer {
  padding: $space-6 $container-padding;
  background: $color-footer-bg;
  color: $color-footer-text;
  font-size: $font-size-sm;

  .inner {
    max-width: $container-max;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: $space-3;
    text-align: center;
  }

  @media (min-width: $bp-tablet) {
    .inner {
      flex-direction: row;
      justify-content: space-between;
      text-align: left;
    }
  }
}
</style>
