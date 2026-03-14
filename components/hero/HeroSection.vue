<template>
  <section class="hero" aria-labelledby="hero-title">
    <AppContainer>
      <div class="inner">
        <div class="content">
          <HeroTitle :text="heroTitle" id="hero-title" />
          <HeroText :text="heroText" />
          <HeroCta />
        </div>
        <HeroVisual />
      </div>
    </AppContainer>
  </section>
</template>

<script setup lang="ts">
defineOptions({ name: 'HeroSection' })

import {
  HERO_TITLE,
  HERO_TEXT,
} from '~/constants/site'

const heroTitle = HERO_TITLE
const heroText = HERO_TEXT
</script>

<style lang="scss" scoped>
@use '~/assets/scss/variables' as *;
@use '~/assets/scss/mixins' as *;

.hero {
  @include section-padding;
  background: linear-gradient(180deg, $color-bg-alt 0%, $color-bg 100%);

  .inner {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: $space-8;
    width: 100%;
  }

  .content {
    max-width: 520px;
    width: 100%;
  }

  .hero-visual,
  .gift-box-3d {
    flex-shrink: 0;
    min-width: 200px;
  }

  @media (min-width: $bp-tablet) {
    padding-top: $space-16;
    padding-bottom: $space-16;

    .inner {
      flex-direction: row;
      justify-content: center;
      align-items: center;
      text-align: left;
      gap: $space-12;
    }

    .content {
      max-width: 400px;
    }
  }
}
</style>
