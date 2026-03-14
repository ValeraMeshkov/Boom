<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="open"
        ref="overlayRef"
        class="product-modal"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="product ? `product-modal-title-${product.id}` : undefined"
        @keydown.escape="close"
      >
        <div class="backdrop" aria-hidden="true" @click="close" />
        <div class="panel" @click.self="close">
          <div class="inner">
            <button
              ref="closeBtnRef"
              type="button"
              class="close-btn"
              aria-label="Закрыть"
              @click="close"
            >
              ×
            </button>
            <template v-if="product && variantProducts.length > 0">
              <ProductModalSlide
                :product="product"
                :products="variantProducts"
                @select="selectVariant"
              />
            </template>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import type { Product } from '~/types'

defineOptions({ name: 'ProductModal' })

const props = defineProps<{
  open: boolean
  product: Product | null
  /** Все товары секции — внешний слайдер по карточкам */
  products?: Product[]
}>()

const emit = defineEmits<{
  close: []
  select: [product: Product]
}>()

/** Все товары секции. Если список не передан — показываем только текущий товар */
const variantProducts = computed(() => {
  const list = props.products ?? []
  if (list.length > 0) return list
  return props.product ? [props.product] : []
})

const overlayRef = ref<HTMLElement | null>(null)
const closeBtnRef = ref<HTMLButtonElement | null>(null)

function close() {
  emit('close')
}

function selectVariant(p: Product) {
  if (p.id === props.product?.id) return
  emit('select', p)
}

watch(() => props.open, (isOpen) => {
  if (isOpen) {
    nextTick(() => {
      closeBtnRef.value?.focus()
    })
  }
})

onUnmounted(() => {
  if (import.meta.client) {
    document.body.style.overflow = ''
  }
})

watch(() => props.open, (isOpen) => {
  if (import.meta.client) {
    document.body.style.overflow = isOpen ? 'hidden' : ''
  }
})
</script>

<style lang="scss" scoped>
@use '~/assets/scss/variables' as *;
@use '~/assets/scss/mixins' as *;

.product-modal {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: $space-4;
  overflow: auto;
  outline: none;
}

.backdrop {
  position: fixed;
  inset: 0;
  background: rgba(26, 58, 50, 0.5);
  backdrop-filter: blur(4px);
}

.panel {
  position: relative;
  width: 100%;
  max-width: 560px;
  max-height: 90vh;
  overflow-y: auto;
  overflow-x: hidden;
  background: $color-card;
  border-radius: $radius-2xl;
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.2);
}

.inner {
  position: relative;
  padding: $space-4;
  overflow-x: hidden;
}

.close-btn {
  position: absolute;
  top: $space-4;
  right: $space-4;
  z-index: 2;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  line-height: 1;
  color: $color-text-muted;
  background: $color-card;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  cursor: pointer;
  transition: color $transition-fast, background $transition-fast;

  &:hover {
    color: $color-text;
    background: $color-bg-alt;
  }
}

/* Transition */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;

  .backdrop {
    transition: opacity 0.2s ease;
  }
  .panel {
    transition: transform 0.2s ease;
  }
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
  .panel {
    transform: scale(0.96);
  }
}
</style>
