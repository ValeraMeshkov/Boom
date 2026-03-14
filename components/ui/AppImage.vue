<template>
  <div class="app-image" :class="{ 'app-image--fill': fill }">
    <!-- Реальное изображение (скрываем при ошибке загрузки) -->
    <img
      v-if="src && !loadError"
      :src="resolvedSrc"
      :alt="alt"
      :width="width"
      :height="height"
      :loading="loading"
      :fetchpriority="fetchpriority"
      :sizes="sizes"
      :class="imageClass"
      decoding="async"
      @error="loadError = true"
    >
    <!-- Плейсхолдер (когда нет src или картинка не загрузилась) -->
    <div
      v-if="!src || loadError"
      class="placeholder"
      :style="placeholderStyle"
      role="img"
      :aria-label="alt"
    />
  </div>
</template>

<script setup lang="ts">
import { DEFAULT_PLACEHOLDER_COLOR } from '~/constants/site'

defineOptions({ name: 'AppImage' })

const props = withDefaults(
  defineProps<{
    /** URL изображения. Если не задан — рендерится плейсхолдер (нужен color). */
    src?: string
    /** Обязательный alt для доступности и SEO. */
    alt: string
    width?: number | string
    height?: number | string
    /** lazy | eager */
    loading?: 'lazy' | 'eager'
    /** high | low | auto */
    fetchpriority?: 'high' | 'low' | 'auto'
    /** Атрибут sizes для адаптива. */
    sizes?: string
    /** Цвет фона плейсхолдера (когда нет src). */
    color?: string
    /** Дополнительные CSS-классы для img или плейсхолдера. */
    imageClass?: string
    /** Заполнять контейнер (height: 100%, object-fit: cover) — для карточек. */
    fill?: boolean
  }>(),
  {
    loading: 'lazy',
    fetchpriority: 'auto',
    color: DEFAULT_PLACEHOLDER_COLOR,
    fill: false,
  }
)

const loadError = ref(false)
const resolvedSrc = computed(() => {
  if (!props.src) return ''
  const baseURL = useRuntimeConfig().app?.baseURL || '/'
  return resolvePath(baseURL, props.src)
})

watch(() => props.src, () => { loadError.value = false })

const placeholderStyle = computed(() => ({
  backgroundColor: props.color,
}))
</script>

<style lang="scss" scoped>
@use '~/assets/scss/variables' as *;

.app-image {
  img {
    max-width: 100%;
    height: auto;
    display: block;
    vertical-align: middle;
  }

  &.app-image--fill {
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .placeholder {
    width: 100%;
    height: 100%;
    min-height: 120px;
  }
}
</style>
