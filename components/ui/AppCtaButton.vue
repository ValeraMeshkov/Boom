<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :type="href ? undefined : 'button'"
    :target="isExternal ? '_blank' : undefined"
    :rel="isExternal ? 'noopener noreferrer' : undefined"
    class="cta-button"
    @click="onClick"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
defineOptions({ name: 'AppCtaButton' })

const props = defineProps<{
  href?: string
}>()

const isExternal = computed(() => Boolean(props.href && isExternalUrl(props.href)))

const emit = defineEmits<{
  click: [e: Event]
}>()

function onClick(e: Event) {
  emit('click', e)
}
</script>

<style lang="scss" scoped>
@use '~/assets/scss/variables' as *;
@use '~/assets/scss/mixins' as *;

.cta-button {
  @include cta-button;
}
</style>
