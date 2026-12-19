<script setup>
import { useId } from 'vue'
import BaseDropdown from '@/components/ui/BaseDropdown.vue'
import DropdownItem from '@/components/ui/DropdownItem.vue'
import { useUnits } from '@/composables/useUnits'
import { UNIT_OPTIONS } from '@/utils/units'
import iconUnits from '@/assets/images/icon-units.svg'

const { units, isImperial, setUnit, toggleSystem } = useUnits()
const idPrefix = useId()
</script>

<template>
  <BaseDropdown align="end">
    <template #trigger>
      <img :src="iconUnits" alt="" width="16" height="16" />
      <span>Units</span>
    </template>

    <DropdownItem @select="toggleSystem">
      Switch to {{ isImperial ? 'Metric' : 'Imperial' }}
    </DropdownItem>

    <div
      v-for="group in UNIT_OPTIONS"
      :key="group.category"
      class="units-group"
      role="group"
      :aria-labelledby="`${idPrefix}-${group.category}`"
    >
      <p :id="`${idPrefix}-${group.category}`" class="units-group__label">{{ group.label }}</p>
      <DropdownItem
        v-for="option in group.options"
        :key="option.value"
        :checked="units[group.category] === option.value"
        @select="setUnit(group.category, option.value)"
      >
        {{ option.label }}
      </DropdownItem>
    </div>
  </BaseDropdown>
</template>

<style scoped>
.units-group {
  padding-block-start: var(--space-2);
}

.units-group + .units-group {
  border-top: 1px solid var(--color-border);
  margin-top: var(--space-1);
}

.units-group__label {
  padding: var(--space-1) var(--space-2) 0;
  font-size: var(--fs-200);
  color: var(--color-text-subtle);
}
</style>
