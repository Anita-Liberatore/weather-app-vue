<script setup>
import { computed } from 'vue'
import iconCheckmark from '@/assets/images/icon-checkmark.svg'

const props = defineProps({
  checked: { type: Boolean, default: undefined },
})

defineEmits(['select'])

const isRadio = computed(() => props.checked !== undefined)
</script>

<template>
  <button
    type="button"
    class="dropdown-item"
    :class="{ 'dropdown-item--checked': checked }"
    :role="isRadio ? 'menuitemradio' : 'menuitem'"
    :aria-checked="isRadio ? String(checked) : undefined"
    tabindex="-1"
    data-dropdown-item
    @click="$emit('select')"
  >
    <span><slot /></span>
    <img v-if="checked" :src="iconCheckmark" alt="" width="14" height="11" />
  </button>
</template>

<style scoped>
.dropdown-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  width: 100%;
  margin-block: var(--space-1);
  padding: var(--space-2);
  font-size: var(--fs-300);
  text-align: left;
  border-radius: var(--radius-sm);
  transition: background-color var(--transition);
}

.dropdown-item:hover,
.dropdown-item--checked {
  background-color: var(--color-surface-raised);
}

.dropdown-item:focus-visible {
  outline-offset: 0;
}
</style>
