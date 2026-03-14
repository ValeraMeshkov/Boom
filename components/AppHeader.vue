<template>
  <header ref="headerRef" class="header">
    <div class="inner">
      <HeaderLogo />
      <HeaderNav
        class="header-nav"
        @link-click="menuOpen = false"
      />
      <HeaderSocial class="header-social" />
      <HeaderBurger
        :expanded="menuOpen"
        class="header-burger"
        @toggle="menuOpen = !menuOpen"
      />
    </div>
    <Transition name="nav">
      <nav
        v-show="menuOpen"
        class="nav-mobile"
        aria-label="Мобильное меню"
      >
        <HeaderNav @link-click="menuOpen = false" />
      </nav>
    </Transition>
  </header>
</template>

<script setup lang="ts">
defineOptions({ name: 'AppHeader' })

const menuOpen = ref(false)
const headerRef = ref<HTMLElement | null>(null)

function closeMenu() {
  menuOpen.value = false
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') closeMenu()
}

function onClickOutside(e: Event) {
  const target = e.target as Node
  if (headerRef.value?.contains(target)) return
  closeMenu()
}

watch(menuOpen, (open) => {
  if (import.meta.client) {
    document.body.style.overflow = open ? 'hidden' : ''
  }
  if (open) {
    document.addEventListener('keydown', onKeydown)
    nextTick(() => document.addEventListener('click', onClickOutside, true))
  } else {
    document.removeEventListener('keydown', onKeydown)
    document.removeEventListener('click', onClickOutside, true)
  }
})

onUnmounted(() => {
  document.removeEventListener('keydown', onKeydown)
  document.removeEventListener('click', onClickOutside, true)
})
</script>

<style lang="scss" scoped>
@use '~/assets/scss/variables' as *;

.header {
  background: $color-card;
  box-shadow: $shadow-sm;
  position: sticky;
  top: 0;
  z-index: 100;

  .inner {
    max-width: $container-max;
    margin: 0 auto;
    padding: $space-4 $container-padding;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: $space-4;

    :deep(.header-nav) {
      display: none;
      align-items: center;
      gap: $space-6;
    }
  }

  .nav-mobile {
    display: flex;
    flex-direction: column;
    gap: $space-2;
    padding: $space-4 $container-padding;
    background: $color-card;
    border-top: 1px solid $color-border;

    :deep(.header-nav) {
      flex-direction: column;
    }
  }

  @media (min-width: $bp-desktop) {
    .inner :deep(.header-nav) {
      display: flex;
    }
    .inner :deep(.header-burger) {
      display: none;
    }
    .nav-mobile {
      display: none;
    }
  }
}
</style>
