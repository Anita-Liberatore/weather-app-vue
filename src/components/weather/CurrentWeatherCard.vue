<script setup>
import LoadingDots from '@/components/ui/LoadingDots.vue'
import WeatherIcon from '@/components/ui/WeatherIcon.vue'
import { useUnits } from '@/composables/useUnits'
import { formatFullDate } from '@/utils/date'

defineProps({
  location: { type: String, required: true },
  current: { type: Object, default: null },
})

const { formatTemperature } = useUnits()
</script>

<template>
  <section class="current" :class="{ 'current--loading': !current }" aria-label="Current weather">
    <template v-if="current">
      <div>
        <h2 class="current__location">{{ location }}</h2>
        <p class="current__date">
          <time :datetime="current.time">{{ formatFullDate(current.time) }}</time>
        </p>
      </div>

      <div class="current__reading">
        <WeatherIcon class="current__icon" :code="current.code" :size="120" />
        <p class="current__temperature">
          <span class="visually-hidden">Temperature </span>{{ formatTemperature(current.temperature) }}
        </p>
      </div>
    </template>

    <LoadingDots v-else />
  </section>
</template>

<style scoped>
.current {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-4);
  min-height: 17.875rem;
  padding: var(--space-10) var(--space-6);
  text-align: center;
  border-radius: var(--radius-lg);
  background: var(--blue-500) url('@/assets/images/bg-today-small.svg') center / cover no-repeat;
}

.current--loading {
  background: var(--color-surface);
}

.current__location {
  font-size: var(--fs-600);
  font-weight: 700;
}

.current__date {
  margin-top: var(--space-3);
  font-weight: 500;
  opacity: 0.8;
}

.current__reading {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.current__icon {
  width: clamp(6rem, 5rem + 4vw, 7.5rem);
  height: auto;
}

.current__temperature {
  font-size: var(--fs-temp);
  font-weight: 600;
  font-style: italic;
  line-height: 1;
  letter-spacing: -0.02em;
}

@media (min-width: 40em) {
  .current:not(.current--loading) {
    flex-direction: row;
    justify-content: space-between;
    text-align: left;
    background-image: url('@/assets/images/bg-today-large.svg');
  }

  .current__reading {
    gap: var(--space-5);
  }
}
</style>
