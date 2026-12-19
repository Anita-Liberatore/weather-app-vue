<script setup>
import { computed, useId } from 'vue'
import DayForecastCard from './DayForecastCard.vue'

const props = defineProps({
  days: { type: Array, default: null },
})

const PLACEHOLDER_DAYS = Array(7).fill(null)

const titleId = useId()
const items = computed(() => props.days ?? PLACEHOLDER_DAYS)
</script>

<template>
  <section :aria-labelledby="titleId">
    <h2 :id="titleId" class="daily__title">Daily forecast</h2>
    <ul class="daily__list">
      <DayForecastCard v-for="(day, index) in items" :key="day?.date ?? index" :day="day" />
    </ul>
  </section>
</template>

<style scoped>
.daily__title {
  margin-bottom: var(--space-5);
  font-size: var(--fs-500);
}

.daily__list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-4);
}

@media (min-width: 40em) {
  .daily__list {
    grid-template-columns: repeat(7, minmax(0, 1fr));
  }
}
</style>
