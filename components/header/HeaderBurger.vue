<template>
  <button
    type="button"
    class="header-burger"
    :aria-label="ariaLabel"
    :aria-expanded="expanded"
    @click="$emit('toggle')"
  >
    <span class="line" aria-hidden="true" />
    <span class="line" aria-hidden="true" />
    <span class="line" aria-hidden="true" />
  </button>
</template>

<script setup lang="ts">
defineOptions({ name: 'HeaderBurger' })

const props = defineProps<{
  expanded: boolean
}>()

defineEmits<{
  toggle: []
}>()

const ariaLabel = computed(() => (props.expanded ? 'Закрыть меню' : 'Открыть меню'))
</script>

<style lang="scss" scoped>
@use '~/assets/scss/variables' as *;

.header-burger {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 40px;
  height: 40px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  border-radius: $radius-md;
  transition: background $transition-fast;

  &:hover {
    background: $color-bg-alt;
  }

  .line {
    width: 22px;
    height: 2px;
    background: $color-text;
    border-radius: 1px;
    margin: 0 auto;
  }
}
</style>
