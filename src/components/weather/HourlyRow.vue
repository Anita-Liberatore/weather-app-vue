<script setup>
import WeatherIcon from '@/components/ui/WeatherIcon.vue'
import { useUnits } from '@/composables/useUnits'
import { formatHour } from '@/utils/date'

defineProps({
  hour: { type: Object, default: null },
})

const { formatTemperature } = useUnits()
</script>

<template>
  <li class="hour">
    <template v-if="hour">
      <WeatherIcon :code="hour.code" :size="40" />
      <time class="hour__time" :datetime="hour.time">{{ formatHour(hour.time) }}</time>
      <span class="hour__temperature">{{ formatTemperature(hour.temperature) }}</span>
    </template>
  </li>
</template>

<style scoped>
.hour {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-height: 3.75rem;
  padding: var(--space-2) var(--space-4) var(--space-2) var(--space-3);
  background-color: var(--color-surface-raised);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
}

.hour__time {
  font-size: var(--fs-500);
  font-weight: 500;
}

.hour__temperature {
  margin-left: auto;
  font-size: var(--fs-300);
  font-weight: 500;
}
</style>
