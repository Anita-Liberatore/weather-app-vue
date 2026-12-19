<script setup>
import { computed } from 'vue'
import BaseDropdown from '@/components/ui/BaseDropdown.vue'
import DropdownItem from '@/components/ui/DropdownItem.vue'
import { formatWeekdayLong } from '@/utils/date'

defineProps({
  days: { type: Array, default: () => [] },
})

const selected = defineModel({ type: String, default: null })

const label = computed(() => (selected.value ? formatWeekdayLong(selected.value) : '–'))

function choose(day, close) {
  selected.value = day
  close()
}
</script>

<template>
  <BaseDropdown variant="subtle" :disabled="!days.length">
    <template #trigger>
      <span class="visually-hidden">Show hourly forecast for</span>
      <span>{{ label }}</span>
    </template>

    <template #default="{ close }">
      <DropdownItem v-for="day in days" :key="day" :checked="day === selected" @select="choose(day, close)">
        {{ formatWeekdayLong(day) }}
      </DropdownItem>
    </template>
  </BaseDropdown>
</template>
