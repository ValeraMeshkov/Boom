<template>
  <article class="card" @click="onCardClick">
    <div class="image-wrap">
      <ProductCardImage
        :alt="product.title"
        :image="product.image"
        :color="product.color"
      />
    </div>
    <div class="body">
      <h3 class="title">
        {{ product.title }}
      </h3>
      <p v-if="product.description" class="description">
        {{ product.description }}
      </p>
      <div class="cta-wrap" @click.stop>
        <ProductCardCta />
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
defineOptions({ name: 'ProductCard' })

import type { Product } from '~/types'

const props = defineProps<{
  product: Product
}>()

const emit = defineEmits<{
  open: [product: Product]
}>()

function onCardClick() {
  emit('open', props.product)
}
</script>

<style lang="scss" scoped>
@use '~/assets/scss/variables' as *;
@use '~/assets/scss/mixins' as *;

.card {
  width: 100%;
  max-width: 280px;
  @include card-base;
  display: flex;
  flex-direction: column;
  cursor: pointer;

  .image-wrap {
    flex-shrink: 0;
    aspect-ratio: 1;
    min-height: 180px;
    overflow: hidden;
  }

  .body {
    display: flex;
    flex-direction: column;
    flex: 1;
    padding: 0 $space-5;
  }

  .title {
    font-size: $font-size-xl;
    font-weight: $font-weight-semibold;
    padding: $space-4 0 $space-2;
    color: $color-text;
  }

  .description {
    font-size: $font-size-sm;
    color: $color-text-muted;
    line-height: $line-height;
    margin: 0 0 $space-4;
    flex: 1;
  }

  .cta-wrap {
    margin: 0 0 $space-5;
  }

  :deep(.product-card-cta) {
    padding: $space-3 $space-5;
    font-size: $font-size-md;
    border-radius: $radius-lg;
    text-align: center;
  }
}
</style>
