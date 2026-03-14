<template>
  <AppCtaButton :href="telegramUrl" class="hero-cta">
    {{ ctaText }}
  </AppCtaButton>
</template>

<script setup lang="ts">
import { CTA_CATALOG } from '~/constants/site'

defineOptions({ name: 'HeroCta' })

const { telegramUrl } = useSiteConfig()
const ctaText = CTA_CATALOG
</script>

<style lang="scss" scoped>
.hero-cta {
  display: inline-block;
}
</style>
