<template>
  <AppCtaButton :href="orderUrl" class="product-card-cta">
    {{ ctaText }}
  </AppCtaButton>
</template>

<script setup lang="ts">
import { CTA_ORDER } from '~/constants/site'

defineOptions({ name: 'ProductCardCta' })

const { telegramUrl } = useSiteConfig()
const orderUrl = telegramUrl
const ctaText = CTA_ORDER
</script>

<style lang="scss" scoped>
.product-card-cta {
  display: inline-block;
}
</style>
