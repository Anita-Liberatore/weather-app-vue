<script setup>
import BaseButton from '@/components/ui/BaseButton.vue'
import iconError from '@/assets/images/icon-error.svg'
import iconRetry from '@/assets/images/icon-retry.svg'

defineProps({
  title: { type: String, default: 'Something went wrong' },
  message: {
    type: String,
    default: 'We couldn’t connect to the server (API error). Please try again in a few moments.',
  },
})

defineEmits(['retry'])
</script>

<template>
  <section class="error" role="alert">
    <img class="error__icon" :src="iconError" alt="" width="42" height="42" />
    <h1 class="error__title">{{ title }}</h1>
    <p class="error__message">{{ message }}</p>
    <BaseButton variant="secondary" @click="$emit('retry')">
      <img :src="iconRetry" alt="" width="16" height="17" />
      Retry
    </BaseButton>
  </section>
</template>

<style scoped>
.error {
  display: grid;
  justify-items: center;
  gap: var(--space-6);
  max-width: 40rem;
  margin: var(--space-10) auto 0;
  text-align: center;
}

.error__icon {
  width: 2.625rem;
  height: auto;
}

.error__title {
  font-family: var(--font-display);
  font-size: var(--fs-display);
  font-weight: 700;
}

.error__message {
  max-width: 34rem;
  font-size: var(--fs-500);
  font-weight: 500;
  color: var(--color-text-muted);
}
</style>
