<script setup>
import { computed, ref, watch } from 'vue'
import SearchBar from '@/components/search/SearchBar.vue'
import ErrorState from '@/components/feedback/ErrorState.vue'
import CurrentWeatherCard from '@/components/weather/CurrentWeatherCard.vue'
import MetricsGrid from '@/components/weather/MetricsGrid.vue'
import DailyForecast from '@/components/weather/DailyForecast.vue'
import HourlyForecast from '@/components/weather/HourlyForecast.vue'
import { useWeather } from '@/composables/useWeather'
import { useSavedLocation } from '@/composables/useSavedLocation'
import { useDocumentTitle } from '@/composables/useDocumentTitle'

const { location, locationLabel, setLocation } = useSavedLocation()
const { status, forecast, load } = useWeather()

const searchOutcome = ref(null)
const selectedDate = ref(null)

const hasError = computed(() => status.value === 'error' || searchOutcome.value === 'error')
const hasNoResults = computed(() => searchOutcome.value === 'no-results')
const data = computed(() => (status.value === 'success' ? forecast.value : null))

function loadLocation() {
  searchOutcome.value = null
  load(location.value)
}

watch(location, loadLocation, { immediate: true })

watch(forecast, (value) => {
  selectedDate.value = value?.days[0]?.date ?? null
})

useDocumentTitle(() => `${locationLabel.value} weather`)

function onSelect(place) {
  searchOutcome.value = null
  setLocation(place)
}
</script>

<template>
  <ErrorState v-if="hasError" @retry="loadLocation" />

  <template v-else>
    <section class="hero">
      <h1 class="hero__title">How’s the sky looking today?</h1>
      <SearchBar
        @select="onSelect"
        @no-results="searchOutcome = 'no-results'"
        @error="searchOutcome = 'error'"
      />
    </section>

    <p v-if="hasNoResults" class="no-results" role="status">No search result found!</p>

    <div v-else class="dashboard" :aria-busy="!data">
      <div class="dashboard__main">
        <CurrentWeatherCard :location="locationLabel" :current="data?.current" />
        <MetricsGrid :current="data?.current" />
        <DailyForecast :days="data?.days" />
      </div>

      <aside class="dashboard__aside">
        <HourlyForecast v-model:selected-date="selectedDate" :forecast="data" />
      </aside>
    </div>
  </template>
</template>

<style scoped>
.hero {
  display: grid;
  gap: var(--space-12);
  padding-block: var(--space-10) var(--space-8);
  text-align: center;
}

.hero__title {
  max-width: 11ch;
  margin-inline: auto;
  font-family: var(--font-display);
  font-size: var(--fs-display);
  font-weight: 700;
  line-height: 1.15;
}

.no-results {
  font-size: var(--fs-600);
  font-weight: 700;
  text-align: center;
}

.dashboard {
  display: grid;
  gap: var(--space-8);
}

.dashboard__main {
  display: grid;
  align-content: start;
  gap: var(--space-5);
}

.dashboard__main > :last-child {
  margin-top: var(--space-4);
}

@media (min-width: 40em) {
  .dashboard__main {
    gap: var(--space-8);
  }
}

@media (min-width: 48em) {
  .hero {
    gap: var(--space-16);
    padding-block: var(--space-16) var(--space-12);
  }

  .hero__title {
    max-width: none;
  }
}

@media (min-width: 75em) {
  .dashboard {
    grid-template-columns: minmax(0, 1fr) minmax(20rem, 24rem);
  }

  .dashboard__aside {
    position: relative;
  }

  .dashboard__aside > * {
    position: absolute;
    inset: 0;
  }
}
</style>
