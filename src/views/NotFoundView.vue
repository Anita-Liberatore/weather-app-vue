<script setup>
import BaseButton from '@/components/ui/BaseButton.vue'
import { useDocumentTitle } from '@/composables/useDocumentTitle'

useDocumentTitle('Page not found')
</script>

<template>
  <section class="not-found">
    <h1 class="not-found__title">Page not found</h1>
    <p class="not-found__text">The page you’re looking for doesn’t exist or has moved.</p>
    <BaseButton :to="{ name: 'home' }">Back to the forecast</BaseButton>
  </section>
</template>

<style scoped>
.not-found {
  display: grid;
  justify-items: center;
  gap: var(--space-6);
  padding-block: var(--space-16);
  text-align: center;
}

.not-found__title {
  font-family: var(--font-display);
  font-size: var(--fs-display);
  font-weight: 700;
}

.not-found__text {
  font-size: var(--fs-500);
  color: var(--color-text-muted);
}
</style>
