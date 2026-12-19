<script setup>
import { computed, useId } from 'vue'
import DaySelect from './DaySelect.vue'
import HourlyRow from './HourlyRow.vue'
import { getHoursForDay } from '@/utils/forecast'

const props = defineProps({
  forecast: { type: Object, default: null },
})

const selectedDate = defineModel('selectedDate', { type: String, default: null })

const PLACEHOLDER_HOURS = Array(8).fill(null)

const titleId = useId()
const days = computed(() => props.forecast?.days.map((day) => day.date) ?? [])
const items = computed(() =>
  props.forecast && selectedDate.value ? getHoursForDay(props.forecast, selectedDate.value) : PLACEHOLDER_HOURS,
)
</script>

<template>
  <section class="hourly" :aria-labelledby="titleId">
    <header class="hourly__header">
      <h2 :id="titleId" class="hourly__title">Hourly forecast</h2>
      <DaySelect v-model="selectedDate" :days="days" />
    </header>

    <ul class="hourly__list" tabindex="0" aria-label="Hourly temperatures">
      <HourlyRow v-for="(hour, index) in items" :key="hour?.time ?? index" :hour="hour" />
    </ul>
  </section>
</template>

<style scoped>
.hourly {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  height: 100%;
  padding: var(--space-5) var(--space-4) var(--space-4);
  background-color: var(--color-surface);
  border-radius: var(--radius-lg);
}

.hourly__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
}

.hourly__title {
  font-size: var(--fs-500);
}

.hourly__list {
  display: grid;
  align-content: start;
  gap: var(--space-4);
  max-height: 37.5rem;
  min-height: 0;
  overflow-y: auto;
  padding-right: var(--space-1);
  border-radius: var(--radius-sm);
  scrollbar-width: thin;
  scrollbar-color: var(--color-border) transparent;
}

@media (min-width: 75em) {
  .hourly {
    padding: var(--space-6);
  }

  .hourly__list {
    flex: 1;
    max-height: none;
  }
}
</style>
