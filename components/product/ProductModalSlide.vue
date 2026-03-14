<template>
  <div class="product-modal-slide">
    <div class="media">
      <div v-if="slides.length" class="gallery">
        <div
          ref="trackRef"
          class="gallery-main"
          @touchstart.stop="onTouchStart"
          @touchmove.stop.prevent="onTouchMove"
          @touchend.stop="onTouchEnd"
        >
          <div
            class="slider-track"
            :class="{ dragging: isDragging }"
            :style="trackStyle"
          >
            <div
              v-for="(item, i) in slides"
              :key="i"
              class="slide"
            >
              <div v-if="item.type === 'video'" class="slide-video">
                <video
                  controls
                  class="video"
                  :src="item.src"
                  :poster="gallery[0]"
                >
                  Ваш браузер не поддерживает видео.
                </video>
              </div>
              <AppImage
                v-else
                :src="item.src"
                :alt="`${product.title} — фото ${item.imageIndex ?? i + 1}`"
                fill
                :loading="i === 0 ? 'eager' : 'lazy'"
              />
            </div>
          </div>
          <template v-if="slides.length > 1">
            <button
              type="button"
              class="slider-arrow slider-arrow--prev"
              aria-label="Предыдущее"
              @click="goPrev"
            >
              ‹
            </button>
            <button
              type="button"
              class="slider-arrow slider-arrow--next"
              aria-label="Следующее"
              @click="goNext"
            >
              ›
            </button>
            <div class="slider-counter">
              {{ currentIndex + 1 }} / {{ slides.length }}
            </div>
          </template>
        </div>
        <div v-if="slides.length > 1" class="slide-cards">
          <div class="slide-cards-track">
            <button
              v-for="(item, i) in slides"
              :key="i"
              type="button"
              class="slide-card"
              :class="{ active: i === currentIndex }"
              :aria-label="`Слайд ${i + 1} из ${slides.length}`"
              :aria-pressed="i === currentIndex"
              @click="goTo(i)"
            >
              <div v-if="item.type === 'video'" class="slide-card-preview slide-card-preview--video">
                <AppImage
                  v-if="gallery[0]"
                  :src="gallery[0]"
                  :alt="''"
                  fill
                  loading="lazy"
                />
                <span class="slide-card-play" aria-hidden="true">▶</span>
              </div>
              <div v-else class="slide-card-preview">
                <AppImage
                  :src="item.src"
                  :alt="''"
                  fill
                  loading="lazy"
                />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
    <div class="content">
      <h2 :id="titleId" class="title">
        {{ product.title }}
      </h2>
      <p v-if="product.description" class="description">
        {{ product.description }}
      </p>
      <AppCtaButton :href="orderUrl" class="cta">
        {{ ctaText }}
      </AppCtaButton>
      <div v-if="variantProducts.length > 1" class="other-variants">
        <p class="other-variants-title">
          {{ otherVariantsLabel }}
        </p>
        <div class="other-variants-slider">
          <button
            type="button"
            class="other-variants-arrow other-variants-arrow--prev"
            aria-label="Предыдущий вариант"
            :disabled="!canScrollPrev"
            @click="scrollVariantsPrev"
          >
            ‹
          </button>
          <div
            ref="variantsTrackRef"
            class="other-variants-track"
            @scroll="onVariantsScroll"
          >
            <button
              v-for="p in variantProducts"
              :key="p.id"
              type="button"
              class="variant-thumb"
              :class="{ active: p.id === product.id }"
              :aria-label="`Показать: ${p.title}`"
              :aria-pressed="p.id === product.id"
              @click="selectVariant(p)"
            >
              <AppImage
                :src="p.image"
                :alt="p.title"
                :color="p.color"
                fill
                loading="lazy"
              />
              <span class="variant-thumb-title">{{ p.title }}</span>
            </button>
          </div>
          <button
            type="button"
            class="other-variants-arrow other-variants-arrow--next"
            aria-label="Следующий вариант"
            :disabled="!canScrollNext"
            @click="scrollVariantsNext"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/types'
import { CTA_ORDER, MODAL_OTHER_VARIANTS } from '~/constants/site'

defineOptions({ name: 'ProductModalSlide' })

const props = defineProps<{
  product: Product
  products: Product[]
}>()

const emit = defineEmits<{
  select: [product: Product]
}>()

const { telegramUrl } = useSiteConfig()
const orderUrl = telegramUrl
const ctaText = CTA_ORDER
const otherVariantsLabel = MODAL_OTHER_VARIANTS

const titleId = computed(() => `product-modal-title-${props.product.id}`)

const variantProducts = computed(() => props.products)
const trackRef = ref<HTMLElement | null>(null)
const variantsTrackRef = ref<HTMLElement | null>(null)
const variantsScrollLeft = ref(0)
const variantsScrollWidth = ref(0)
const variantsClientWidth = ref(0)
const currentIndex = ref(0)
const touchStartX = ref(0)
const touchDeltaX = ref(0)
const isDragging = ref(false)

/** Изображения товара (для постера видео и слайдов-фото) */
const gallery = computed(() => {
  const list = props.product.images?.length
    ? props.product.images
    : props.product.image
      ? [props.product.image]
      : []
  return list.filter(Boolean)
})

/** Слайды: сначала видео (если есть), затем все фото */
const slides = computed(() => {
  const result: { type: 'video' | 'image'; src: string; imageIndex?: number }[] = []
  const video = props.product.videos?.[0]
  if (video) {
    result.push({ type: 'video', src: video })
  }
  let imageIndex = 0
  gallery.value.forEach((src) => {
    imageIndex += 1
    result.push({ type: 'image', src, imageIndex })
  })
  return result
})

const trackStyle = computed(() => {
  const count = slides.value.length
  const base: Record<string, string> = { '--slide-count': String(Math.max(1, count)) }
  if (count <= 1) return { ...base, width: '100%' }
  const pct = -(currentIndex.value * 100) / count
  const w = trackRef.value?.offsetWidth ?? 0
  const dragPct = w > 0 ? (touchDeltaX.value / w) * (100 / count) : 0
  return {
    ...base,
    width: `${count * 100}%`,
    transform: `translate3d(${pct + dragPct}%, 0, 0)`,
  }
})

function selectVariant(p: Product) {
  if (p.id === props.product.id) return
  emit('select', p)
}

const canScrollPrev = computed(() => variantsScrollLeft.value > 2)
const canScrollNext = computed(
  () => variantsScrollWidth.value > variantsClientWidth.value + 2 &&
    variantsScrollLeft.value < variantsScrollWidth.value - variantsClientWidth.value - 2
)

function updateVariantsScrollState() {
  const el = variantsTrackRef.value
  if (!el) return
  variantsScrollLeft.value = el.scrollLeft
  variantsScrollWidth.value = el.scrollWidth
  variantsClientWidth.value = el.clientWidth
}

function scrollVariantsPrev() {
  const el = variantsTrackRef.value
  if (!el || !canScrollPrev.value) return
  const step = el.clientWidth * 0.6 || 200
  el.scrollBy({ left: -step, behavior: 'smooth' })
}

function scrollVariantsNext() {
  const el = variantsTrackRef.value
  if (!el || !canScrollNext.value) return
  const step = el.clientWidth * 0.6 || 200
  el.scrollBy({ left: step, behavior: 'smooth' })
}

function onVariantsScroll() {
  updateVariantsScrollState()
}

onMounted(() => {
  nextTick(updateVariantsScrollState)
})
watch(
  () => [props.products, props.product],
  () => nextTick(updateVariantsScrollState),
  { deep: true }
)

function goTo(index: number) {
  const count = slides.value.length
  if (count <= 1) return
  currentIndex.value = (index + count) % count
}

function goPrev() {
  goTo(currentIndex.value - 1)
}

function goNext() {
  goTo(currentIndex.value + 1)
}

function onTouchStart(e: TouchEvent) {
  if (slides.value.length <= 1) return
  isDragging.value = true
  touchStartX.value = e.touches[0].clientX
  touchDeltaX.value = 0
}

function onTouchMove(e: TouchEvent) {
  if (slides.value.length <= 1) return
  const w = trackRef.value?.offsetWidth ?? 300
  touchDeltaX.value = e.touches[0].clientX - touchStartX.value
  const maxDrag = w * 0.4
  touchDeltaX.value = Math.max(-maxDrag, Math.min(maxDrag, touchDeltaX.value))
}

function onTouchEnd() {
  if (slides.value.length <= 1) return
  isDragging.value = false
  const w = trackRef.value?.offsetWidth ?? 300
  const threshold = w * 0.15
  if (touchDeltaX.value < -threshold) {
    goNext()
  } else if (touchDeltaX.value > threshold) {
    goPrev()
  }
  touchDeltaX.value = 0
}
</script>

<style lang="scss" scoped>
@use '~/assets/scss/variables' as *;

.product-modal-slide {
  width: 100%;
  min-width: 0;
}

.media {
  display: flex;
  flex-direction: column;
  gap: $space-4;
  margin-bottom: $space-4;
}

.gallery {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;

  .gallery-main {
    position: relative;
    width: 100%;
    max-width: 400px;
    margin: 0 auto;
    aspect-ratio: 1;
    max-height: 320px;
    border-radius: $radius-xl;
    overflow: hidden;
    background: $color-bg-alt;
    touch-action: pan-y pinch-zoom;

    .slider-track {
      display: flex;
      height: 100%;
      transition: transform 0.3s ease;
      will-change: transform;

      &.dragging {
        transition: none;
      }

      .slide {
        flex: 0 0 calc(100% / var(--slide-count, 1));
        width: calc(100% / var(--slide-count, 1));
        height: 100%;
        min-width: 0;

        :deep(.app-image) {
          width: 100%;
          height: 100%;
        }
      }
    }

    .slider-arrow {
      position: absolute;
      top: 50%;
      z-index: 1;
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.75rem;
      line-height: 1;
      color: $color-text-muted;
      background: rgba(255, 255, 255, 0.9);
      border: 1px solid $color-border;
      border-radius: $radius-lg;
      cursor: pointer;
      transform: translateY(-50%);
      transition: color $transition-fast, background $transition-fast, opacity $transition-fast;
      box-shadow: $shadow-sm;

      &:hover {
        color: $color-text;
        background: #fff;
      }

      &--prev {
        left: $space-2;
      }

      &--next {
        right: $space-2;
      }
    }

    .slider-counter {
      position: absolute;
      bottom: $space-2;
      left: 50%;
      transform: translateX(-50%);
      z-index: 1;
      padding: $space-1 $space-3;
      font-size: $font-size-sm;
      font-weight: $font-weight-semibold;
      color: $color-text;
      background: rgba(255, 255, 255, 0.9);
      border-radius: $radius-lg;
      box-shadow: $shadow-sm;
    }
  }

  .slide-video {
    width: 100%;
    height: 100%;
    border-radius: $radius-xl;
    overflow: hidden;
    background: #000;

    .video {
      width: 100%;
      height: 100%;
      display: block;
      object-fit: contain;
    }
  }

  .slide-cards {
    width: 100%;
    max-width: 400px;
    margin: 0 auto;
    padding-top: $space-3;
  }

  .slide-cards-track {
    display: flex;
    gap: $space-2;
    overflow-x: auto;
    padding-bottom: $space-2;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  .slide-card {
    flex: 0 0 72px;
    width: 72px;
    scroll-snap-align: start;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: $space-1;
    background: $color-bg-alt;
    border: 2px solid transparent;
    border-radius: $radius-lg;
    cursor: pointer;
    transition: border-color $transition-fast, box-shadow $transition-fast;

    &:hover {
      border-color: rgba($color-accent, 0.5);
    }

    &.active {
      border-color: $color-accent;
      box-shadow: 0 0 0 1px $color-accent;
    }
  }

  .slide-card-preview {
    width: 56px;
    height: 56px;
    border-radius: $radius-md;
    overflow: hidden;
    background: $color-border;
    position: relative;

    :deep(.app-image) {
      width: 100%;
      height: 100%;
    }

    &--video {
      .slide-card-play {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.25rem;
        color: #fff;
        background: rgba(0, 0, 0, 0.35);
      }
    }
  }
}

.content {
  .title {
    font-size: $font-size-2xl;
    font-weight: $font-weight-bold;
    color: $color-text;
    margin: 0 0 $space-3;
  }

  .description {
    color: $color-text-muted;
    font-size: $font-size-lg;
    line-height: $line-height;
    margin: 0 0 $space-4;
  }

  .cta {
    width: 100%;
    padding: $space-4;
    font-size: $font-size-lg;
  }

  .other-variants {
    margin-top: $space-6;
    padding-top: $space-4;
    border-top: 1px solid $color-border;
  }

  .other-variants-title {
    font-size: $font-size-md;
    font-weight: $font-weight-semibold;
    color: $color-text;
    margin: 0 0 $space-3;
  }

  .other-variants-slider {
    position: relative;
    display: flex;
    align-items: center;
    gap: $space-2;
  }

  .other-variants-arrow {
    flex-shrink: 0;
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.25rem;
    line-height: 1;
    color: $color-text-muted;
    background: $color-bg-alt;
    border: 1px solid $color-border;
    border-radius: $radius-lg;
    cursor: pointer;
    transition: color $transition-fast, background $transition-fast, opacity $transition-fast;

    &:hover:not(:disabled) {
      color: $color-text;
      background: #fff;
      box-shadow: $shadow-sm;
    }

    &:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
  }

  .other-variants-track {
    flex: 1;
    min-width: 0;
    display: flex;
    gap: $space-3;
    overflow-x: auto;
    padding: $space-2 0;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  .variant-thumb {
    flex: 0 0 100px;
    width: 100px;
    scroll-snap-align: start;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: $space-1;
    padding: $space-1;
    background: $color-bg-alt;
    border: 2px solid transparent;
    border-radius: $radius-lg;
    cursor: pointer;
    transition: border-color $transition-fast, box-shadow $transition-fast;

    &:hover {
      border-color: rgba($color-accent, 0.5);
    }

    &.active {
      border-color: $color-accent;
      box-shadow: 0 0 0 1px $color-accent;
    }

    :deep(.app-image) {
      width: 64px;
      height: 64px;
      border-radius: $radius-md;
      overflow: hidden;
    }
  }

  .variant-thumb-title {
    font-size: 0.7rem;
    font-weight: $font-weight-normal;
    color: $color-text-muted;
    text-align: center;
    line-height: 1.2;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
}
</style>
