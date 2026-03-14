<template>
  <section :id="sectionId" class="product-section" :aria-labelledby="titleId">
    <AppContainer>
      <AppSectionTitle :id="titleId" class="title">
        {{ title }}
      </AppSectionTitle>
      <div class="grid">
        <ProductCard
          v-for="item in products"
          :key="item.id"
          :product="item"
          @open="selectedProduct = $event"
        />
      </div>
    </AppContainer>
    <ProductModal
      :open="!!selectedProduct"
      :product="selectedProduct"
      :products="products"
      @close="selectedProduct = null"
      @select="selectedProduct = $event"
    />
  </section>
</template>

<script setup lang="ts">
defineOptions({ name: 'ProductSection' })

import type { Product, SectionId } from '~/types'

const props = defineProps<{
  sectionId: SectionId
  title: string
  products: Product[]
}>()

const titleId = computed(() => `${props.sectionId}-title`)
const selectedProduct = ref<Product | null>(null)
</script>

<style lang="scss" scoped>
@use '~/assets/scss/variables' as *;
@use '~/assets/scss/mixins' as *;

.product-section {
  @include section-padding;
  width: 100%;
  display: block;

  .title {
    @include section-title;
  }

  .grid {
    display: grid;
    width: 100%;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: $gap;
    justify-items: center;
  }
}
</style>
