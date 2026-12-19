<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: String, required: true },
})
</script>

<template>
  <div class="metric surface">
    <dt class="metric__label">{{ label }}</dt>
    <dd class="metric__value">{{ value }}</dd>
  </div>
</template>

<style scoped>
.metric {
  display: grid;
  gap: var(--space-4);
  padding: var(--space-5);
}

.metric__label {
  color: var(--color-text-muted);
}

.metric__value {
  font-size: var(--fs-700);
  font-weight: 300;
  line-height: 1;
}
</style>
