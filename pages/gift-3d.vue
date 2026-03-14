<template>
  <div class="gift-3d-page">
    <AppContainer>
      <h1 class="title">3D подарок</h1>
      <ClientOnly>
        <GiftBox3D />
        <template #fallback>
          <div class="fallback">Загрузка 3D-сцены…</div>
        </template>
      </ClientOnly>
    </AppContainer>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default' })
</script>

<style lang="scss" scoped>
.gift-3d-page {
  padding: 2rem 0;
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
}

.title {
  font-size: 1.5rem;
  margin: 0;
}

.fallback {
  width: 100%;
  max-width: 320px;
  aspect-ratio: 220 / 240;
  background: #f0f0f0;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
}
</style>
