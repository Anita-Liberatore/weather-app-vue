<script setup>
import { computed, ref, useId, watch } from 'vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { useLocationSearch } from '@/composables/useLocationSearch'
import { joinParts } from '@/utils/format'
import iconSearch from '@/assets/images/icon-search.svg'
import iconLoading from '@/assets/images/icon-loading.svg'

const emit = defineEmits(['select', 'no-results', 'error'])

const { query, results, status, isSearching, searchNow } = useLocationSearch()

const inputId = useId()
const listId = useId()
const isOpen = ref(false)
const activeIndex = ref(-1)

const showPanel = computed(() => isOpen.value && (isSearching.value || results.value.length > 0))
const optionId = (index) => `${listId}-${index}`
const activeId = computed(() => (activeIndex.value >= 0 ? optionId(activeIndex.value) : undefined))

const liveMessage = computed(() => {
  const count = results.value.length
  if (!isOpen.value || isSearching.value || !count) return ''
  return `${count} suggestion${count > 1 ? 's' : ''} available`
})

watch(results, () => {
  activeIndex.value = -1
})

function open() {
  isOpen.value = true
}

function close() {
  isOpen.value = false
  activeIndex.value = -1
}

function select(place) {
  emit('select', place)
  close()
  query.value = ''
}

function finishSearch() {
  const [firstPlace] = results.value
  if (firstPlace) {
    select(firstPlace)
    return
  }
  close()
  emit(status.value === 'error' ? 'error' : 'no-results')
}

async function onSubmit() {
  const highlighted = results.value[activeIndex.value]
  if (highlighted) {
    select(highlighted)
    return
  }

  await searchNow()
  if (['success', 'error'].includes(status.value)) finishSearch()
}

function moveActive(step) {
  const count = results.value.length
  if (!count) return
  open()
  const start = activeIndex.value < 0 && step < 0 ? count : activeIndex.value
  activeIndex.value = (start + step + count) % count
}

function clearOrClose() {
  if (isOpen.value) close()
  else query.value = ''
}

const KEY_ACTIONS = {
  ArrowDown: () => moveActive(1),
  ArrowUp: () => moveActive(-1),
  Escape: clearOrClose,
}

function onKeydown(event) {
  const action = KEY_ACTIONS[event.key]
  if (!action) return
  event.preventDefault()
  action()
}
</script>

<template>
  <form class="search" role="search" @submit.prevent="onSubmit">
    <div class="search__field">
      <label :for="inputId" class="visually-hidden">Search for a place</label>
      <img class="search__icon" :src="iconSearch" alt="" width="20" height="20" />
      <input
        :id="inputId"
        v-model="query"
        class="search__input"
        type="text"
        role="combobox"
        placeholder="Search for a place..."
        autocomplete="off"
        spellcheck="false"
        aria-autocomplete="list"
        :aria-expanded="showPanel"
        :aria-controls="listId"
        :aria-activedescendant="activeId"
        @input="open"
        @focus="open"
        @blur="close"
        @keydown="onKeydown"
      />

      <div v-show="showPanel" class="search__panel">
        <p v-if="isSearching" class="search__progress">
          <img class="search__spinner" :src="iconLoading" alt="" width="16" height="16" />
          Search in progress
        </p>
        <ul v-show="!isSearching" :id="listId" role="listbox" aria-label="Suggested places">
          <li
            v-for="(place, index) in results"
            :id="optionId(index)"
            :key="place.id"
            class="search__option"
            :class="{ 'search__option--active': index === activeIndex }"
            role="option"
            :aria-selected="index === activeIndex"
            @mousedown.prevent="select(place)"
            @mousemove="activeIndex = index"
          >
            <span>{{ place.name }}</span>
            <span class="search__option-meta">{{ joinParts(place.region, place.country) }}</span>
          </li>
        </ul>
      </div>
    </div>

    <BaseButton type="submit" size="lg">Search</BaseButton>

    <p class="visually-hidden" aria-live="polite">{{ liveMessage }}</p>
  </form>
</template>

<style scoped>
.search {
  display: grid;
  gap: var(--space-3);
  width: min(100%, 41rem);
  margin-inline: auto;
}

.search__field {
  position: relative;
}

.search__icon {
  position: absolute;
  top: 50%;
  left: var(--space-6);
  transform: translateY(-50%);
  pointer-events: none;
}

.search__input {
  width: 100%;
  padding: var(--space-4) var(--space-6) var(--space-4) calc(var(--space-6) + 2.25rem);
  font-size: var(--fs-500);
  background-color: var(--color-surface);
  border: 0;
  border-radius: var(--radius-md);
  transition: background-color var(--transition);
}

.search__input::placeholder {
  color: var(--color-text-muted);
  opacity: 1;
}

.search__input:hover {
  background-color: var(--color-surface-raised);
}

.search__panel {
  position: absolute;
  z-index: 10;
  top: calc(100% + var(--space-3));
  inset-inline: 0;
  padding: var(--space-2);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-popover);
}

.search__progress {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2);
  font-size: var(--fs-300);
}

.search__spinner {
  animation: spin 1s linear infinite;
}

.search__option {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0 var(--space-2);
  padding: var(--space-2);
  font-size: var(--fs-300);
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  cursor: pointer;
}

.search__option + .search__option {
  margin-top: var(--space-1);
}

.search__option--active {
  background-color: var(--color-surface-raised);
  border-color: var(--color-border);
}

.search__option-meta {
  font-size: var(--fs-200);
  color: var(--color-text-subtle);
}

@media (min-width: 48em) {
  .search {
    grid-template-columns: 1fr auto;
    gap: var(--space-4);
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
