<script setup>
import UnitsMenu from '@/components/units/UnitsMenu.vue'
import logo from '@/assets/images/logo.svg'
</script>

<template>
  <header class="header container">
    <img class="header__logo" :src="logo" alt="Weather Now" width="197" height="40" />
    <UnitsMenu />
  </header>
</template>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  padding-block: var(--space-4);
}

.header__logo {
  width: 8.5rem;
  height: auto;
}

@media (min-width: 48em) {
  .header {
    padding-block: var(--space-12) 0;
  }

  .header__logo {
    width: 12.3rem;
  }
}
</style>
