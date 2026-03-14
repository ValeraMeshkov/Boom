<template>
  <section id="contacts" class="contacts" aria-labelledby="contacts-title">
    <AppContainer>
      <AppSectionTitle id="contacts-title" class="title">
        {{ contactsTitle }}
      </AppSectionTitle>
      <p class="text">
        {{ contactsText }}
      </p>
      <div class="links">
        <AppExternalLink
          v-for="link in contactLinks"
          :key="link.id"
          :href="link.href"
          :label="link.label"
          :aria-label="link.name"
          class="link"
        />
      </div>
    </AppContainer>
  </section>
</template>

<script setup lang="ts">
defineOptions({ name: 'ContactsSection' })

import { SECTION_CONTACTS_TITLE, SECTION_CONTACTS_TEXT } from '~/constants/site'

const contactsTitle = SECTION_CONTACTS_TITLE
const contactsText = SECTION_CONTACTS_TEXT
const contactLinks = useContactLinks()
</script>

<style lang="scss" scoped>
@use '~/assets/scss/variables' as *;
@use '~/assets/scss/mixins' as *;

.contacts {
  @include section-padding;

  .title {
    @include section-title;
  }

  .text {
    text-align: center;
    color: $color-text-muted;
    margin-bottom: $space-4;
  }

  .links {
    display: flex;
    justify-content: center;
    gap: $space-4;
    flex-wrap: wrap;

    :deep(a) {
      @include cta-button;
    }
  }
}
</style>
