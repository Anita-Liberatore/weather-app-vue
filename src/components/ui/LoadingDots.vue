<script setup>
defineProps({
  label: { type: String, default: 'Loading...' },
})
</script>

<template>
  <div class="loading" role="status">
    <span class="loading__dots" aria-hidden="true">
      <span></span>
      <span></span>
      <span></span>
    </span>
    <span class="loading__label">{{ label }}</span>
  </div>
</template>

<style scoped>
.loading {
  display: grid;
  justify-items: center;
  gap: var(--space-3);
  color: var(--color-text-muted);
}

.loading__dots {
  display: flex;
  gap: var(--space-2);
}

.loading__dots span {
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 50%;
  background-color: var(--color-text);
  animation: bounce 1s ease-in-out infinite;
}

.loading__dots span:nth-child(2) {
  animation-delay: 0.15s;
}

.loading__dots span:nth-child(3) {
  animation-delay: 0.3s;
}

@keyframes bounce {
  0%,
  100% {
    transform: translateY(0.2rem);
  }
  50% {
    transform: translateY(-0.2rem);
  }
}
</style>
