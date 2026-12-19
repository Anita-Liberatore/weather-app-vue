<script setup>
import { computed } from 'vue'
import { getWeatherInfo } from '@/utils/weatherCodes'

const props = defineProps({
  code: { type: Number, required: true },
  size: { type: Number, default: 40 },
})

const info = computed(() => getWeatherInfo(props.code))
</script>

<template>
  <img
    class="weather-icon"
    :src="info.src"
    :alt="info.label"
    :title="info.label"
    :width="size"
    :height="size"
    loading="lazy"
    decoding="async"
  />
</template>

<style scoped>
.weather-icon {
  object-fit: contain;
  flex-shrink: 0;
}
</style>
