<template>
  <section id="about" class="about" aria-labelledby="about-title">
    <AppContainer>
      <AppSectionTitle id="about-title" class="title">
        {{ aboutTitle }}
      </AppSectionTitle>
      <p class="text">
        {{ aboutText }}
      </p>
    </AppContainer>
  </section>
</template>

<script setup lang="ts">
defineOptions({ name: 'AboutSection' })

import { SECTION_ABOUT_TITLE, SECTION_ABOUT_TEXT } from '~/constants/site'

const aboutTitle = SECTION_ABOUT_TITLE
const aboutText = SECTION_ABOUT_TEXT
</script>

<style lang="scss" scoped>
@use '~/assets/scss/variables' as *;
@use '~/assets/scss/mixins' as *;

.about {
  @include section-padding;
  background: $color-bg-alt;

  .title {
    @include section-title;
  }

  .text {
    max-width: 560px;
    margin: 0 auto;
    text-align: center;
    color: $color-text-muted;
    font-size: $font-size-lg;
  }
}
</style>
