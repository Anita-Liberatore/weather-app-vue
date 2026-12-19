<script setup>
import { computed } from 'vue'
import MetricCard from './MetricCard.vue'
import { useUnits } from '@/composables/useUnits'
import { formatPercent } from '@/utils/format'

const props = defineProps({
  current: { type: Object, default: null },
})

const { formatTemperature, formatWind, formatPrecipitation } = useUnits()

const metrics = computed(() => [
  { label: 'Feels Like', value: formatTemperature(props.current?.feelsLike) },
  { label: 'Humidity', value: formatPercent(props.current?.humidity) },
  { label: 'Wind', value: formatWind(props.current?.windSpeed) },
  { label: 'Precipitation', value: formatPrecipitation(props.current?.precipitation) },
])
</script>

<template>
  <dl class="metrics">
    <MetricCard v-for="metric in metrics" :key="metric.label" :label="metric.label" :value="metric.value" />
  </dl>
</template>

<style scoped>
.metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-4);
}

@media (min-width: 40em) {
  .metrics {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: var(--space-6);
  }
}
</style>
