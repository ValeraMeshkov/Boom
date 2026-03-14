<template>
  <main class="page" aria-label="Основной контент">
    <HeroSection />
    <ProductSection
      v-for="section in productSections"
      :key="section.sectionId"
      :section-id="section.sectionId"
      :title="section.title"
      :products="section.products"
    />
    <AboutSection />
    <ContactsSection />
  </main>
</template>

<script setup lang="ts">
import { INDEX_PRODUCT_SECTIONS } from "~/constants/sections";
import { HERO_IMAGE_PATH } from "~/constants/site";

useSeo({ image: HERO_IMAGE_PATH });

useHead({
  link: [{ rel: "preload", as: "image", href: HERO_IMAGE_PATH }],
});

const productSections = INDEX_PRODUCT_SECTIONS;
</script>
