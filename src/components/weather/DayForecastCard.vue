<script setup>
import WeatherIcon from '@/components/ui/WeatherIcon.vue'
import { useUnits } from '@/composables/useUnits'
import { formatWeekdayShort } from '@/utils/date'

defineProps({
  day: { type: Object, default: null },
})

const { formatTemperature } = useUnits()
</script>

<template>
  <li class="day surface">
    <template v-if="day">
      <h3 class="day__name">
        <time :datetime="day.date">{{ formatWeekdayShort(day.date) }}</time>
      </h3>
      <WeatherIcon :code="day.code" :size="60" />
      <p class="day__temperatures">
        <span><span class="visually-hidden">High </span>{{ formatTemperature(day.max) }}</span>
        <span class="day__low"><span class="visually-hidden">Low </span>{{ formatTemperature(day.min) }}</span>
      </p>
    </template>
  </li>
</template>

<style scoped>
.day {
  display: grid;
  justify-items: center;
  gap: var(--space-4);
  min-height: 10.25rem;
  padding: var(--space-4) var(--space-2);
}

.day__name {
  font-size: var(--fs-400);
  font-weight: 500;
}

.day__temperatures {
  display: flex;
  justify-content: space-between;
  width: 100%;
  font-size: var(--fs-300);
  font-weight: 500;
}

.day__low {
  color: var(--color-text-muted);
}
</style>
