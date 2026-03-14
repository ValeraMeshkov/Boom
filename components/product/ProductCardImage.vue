<template>
  <div class="product-card-image">
    <AppImage
      :src="imageSrc"
      :alt="alt"
      :color="color"
      loading="lazy"
      fill
      sizes="(min-width: 1024px) 280px, (min-width: 768px) 50vw, 100vw"
    />
  </div>
</template>

<script setup lang="ts">
import { DEFAULT_PLACEHOLDER_COLOR } from '~/constants/site'

defineOptions({ name: 'ProductCardImage' })

const props = withDefaults(
  defineProps<{
    alt: string
    /** URL картинки; если нет — показывается цветной плейсхолдер */
    image?: string
    color?: string
  }>(),
  { color: DEFAULT_PLACEHOLDER_COLOR }
)

const imageSrc = computed(() => props.image || undefined)
</script>

<style lang="scss" scoped>
@use '~/assets/scss/variables' as *;

.product-card-image {
  width: 100%;
  height: 100%;
  min-height: 0;
  border-radius: $radius-2xl $radius-2xl 0 0;
  overflow: hidden;

  :deep(.app-image) {
    width: 100%;
    height: 100%;
    min-height: 0;
  }

  :deep(img),
  :deep(.placeholder) {
    width: 100%;
    height: 100%;
    object-fit: cover;
    min-height: 0;
  }
}
</style>
