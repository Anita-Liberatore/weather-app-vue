<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  variant: { type: String, default: 'primary', validator: (value) => ['primary', 'secondary'].includes(value) },
  size: { type: String, default: 'md', validator: (value) => ['md', 'lg'].includes(value) },
  to: { type: [String, Object], default: null },
})
</script>

<template>
  <component
    :is="to ? RouterLink : 'button'"
    :to="to ?? undefined"
    :type="to ? undefined : 'button'"
    class="button"
    :class="[`button--${variant}`, `button--${size}`]"
  >
    <slot />
  </component>
</template>

<style scoped>
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  font-weight: 500;
  text-decoration: none;
  transition: background-color var(--transition);
}

.button--primary {
  background-color: var(--color-accent);
}

.button--primary:hover {
  background-color: var(--color-accent-hover);
}

.button--secondary {
  background-color: var(--color-surface);
}

.button--secondary:hover {
  background-color: var(--color-surface-raised);
}

.button--md {
  padding: var(--space-3) var(--space-4);
  font-size: var(--fs-300);
  border-radius: var(--radius-sm);
}

.button--lg {
  padding: var(--space-4) var(--space-6);
  font-size: var(--fs-500);
  border-radius: var(--radius-md);
}
</style>
