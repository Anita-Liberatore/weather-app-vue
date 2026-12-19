<script setup>
import AppHeader from '@/components/layout/AppHeader.vue'
</script>

<template>
  <a class="skip-link" href="#main">Skip to main content</a>

  <AppHeader />

  <main id="main" class="main container" tabindex="-1">
    <RouterView />
  </main>

  <footer class="attribution">
    Challenge by
    <a href="https://www.frontendmentor.io?ref=challenge" target="_blank" rel="noopener">Frontend Mentor</a>.
    Coded by
    <a href="https://github.com/Anita-Liberatore" target="_blank" rel="noopener">Anita Liberatore</a>.
  </footer>
</template>

<style scoped>
.skip-link {
  position: absolute;
  z-index: 100;
  top: var(--space-2);
  left: var(--space-2);
  padding: var(--space-2) var(--space-4);
  background-color: var(--color-accent);
  border-radius: var(--radius-sm);
  transform: translateY(-200%);
}

.skip-link:focus {
  transform: none;
}

.main {
  padding-bottom: var(--space-12);
}

.main:focus {
  outline: none;
}

.attribution {
  padding-block: var(--space-4) var(--space-8);
  font-size: var(--fs-200);
  text-align: center;
  color: var(--color-text-subtle);
}

.attribution a {
  color: var(--color-text-muted);
}
</style>
