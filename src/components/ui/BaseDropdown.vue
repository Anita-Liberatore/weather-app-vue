<script setup>
import { nextTick, ref, useId, useTemplateRef } from 'vue'
import { useEventListener } from '@/composables/useEventListener'
import iconDropdown from '@/assets/images/icon-dropdown.svg'

const props = defineProps({
  align: { type: String, default: 'end', validator: (value) => ['start', 'end'].includes(value) },
  variant: { type: String, default: 'default', validator: (value) => ['default', 'subtle'].includes(value) },
  disabled: { type: Boolean, default: false },
})

const isOpen = ref(false)
const root = useTemplateRef('root')
const trigger = useTemplateRef('trigger')
const panel = useTemplateRef('panel')
const triggerId = useId()
const panelId = useId()

const getItems = () => [...(panel.value?.querySelectorAll('[data-dropdown-item]') ?? [])]

function focusItem(index) {
  const items = getItems()
  items.at(index % items.length)?.focus()
}

async function open(position = 'selected') {
  if (props.disabled) return
  isOpen.value = true
  await nextTick()

  const items = getItems()
  const selectedIndex = items.findIndex((item) => item.getAttribute('aria-checked') === 'true')
  focusItem(position === 'last' ? -1 : Math.max(selectedIndex, 0))
}

function close({ returnFocus = true } = {}) {
  if (!isOpen.value) return
  isOpen.value = false
  if (returnFocus) trigger.value?.focus()
}

function toggle() {
  if (isOpen.value) close()
  else open()
}

const currentIndex = () => getItems().indexOf(document.activeElement)

const TRIGGER_KEYS = {
  ArrowDown: () => open('selected'),
  ArrowUp: () => open('last'),
}

const PANEL_KEYS = {
  ArrowDown: () => focusItem(currentIndex() + 1),
  ArrowUp: () => focusItem(currentIndex() - 1),
  Home: () => focusItem(0),
  End: () => focusItem(-1),
  Escape: () => close(),
}

function handleKeys(keyMap, event) {
  const action = keyMap[event.key]
  if (!action) return
  event.preventDefault()
  action()
}

function onPanelKeydown(event) {
  if (event.key === 'Tab') close({ returnFocus: false })
  else handleKeys(PANEL_KEYS, event)
}

useEventListener(document, 'pointerdown', (event) => {
  if (!root.value?.contains(event.target)) close({ returnFocus: false })
})
</script>

<template>
  <div ref="root" class="dropdown">
    <button
      :id="triggerId"
      ref="trigger"
      type="button"
      class="dropdown__trigger"
      :class="`dropdown__trigger--${variant}`"
      aria-haspopup="menu"
      :aria-expanded="isOpen"
      :aria-controls="panelId"
      :disabled="disabled"
      @click="toggle"
      @keydown="handleKeys(TRIGGER_KEYS, $event)"
    >
      <slot name="trigger" />
      <img
        :src="iconDropdown"
        alt=""
        class="dropdown__chevron"
        :class="{ 'dropdown__chevron--open': isOpen }"
        width="13"
        height="8"
      />
    </button>

    <Transition name="dropdown">
      <div
        v-show="isOpen"
        :id="panelId"
        ref="panel"
        class="dropdown__panel"
        :class="`dropdown__panel--${align}`"
        role="menu"
        :aria-labelledby="triggerId"
        @keydown="onPanelKeydown"
      >
        <slot :close="close" />
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.dropdown {
  position: relative;
}

.dropdown__trigger {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  border-radius: var(--radius-sm);
  transition: background-color var(--transition);
}

.dropdown__trigger:hover:not(:disabled) {
  background-color: var(--color-surface-raised);
}

.dropdown__trigger:disabled {
  cursor: default;
}

.dropdown__trigger--default {
  padding: var(--space-2);
  font-size: var(--fs-200);
  background-color: var(--color-surface);
}

@media (min-width: 48em) {
  .dropdown__trigger--default {
    padding: var(--space-3) var(--space-4);
    font-size: var(--fs-300);
  }
}

.dropdown__trigger--subtle {
  padding: var(--space-2) var(--space-4);
  font-size: var(--fs-300);
  background-color: var(--color-border);
}

.dropdown__chevron {
  transition: transform var(--transition);
}

.dropdown__chevron--open {
  transform: rotate(180deg);
}

.dropdown__panel {
  position: absolute;
  z-index: 20;
  top: calc(100% + var(--space-2));
  min-width: 13.5rem;
  max-height: min(70vh, 32rem);
  overflow-y: auto;
  padding: var(--space-1) var(--space-2);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-popover);
}

.dropdown__panel--end {
  right: 0;
}

.dropdown__panel--start {
  left: 0;
}

.dropdown-enter-active,
.dropdown-leave-active {
  transition:
    opacity var(--transition),
    transform var(--transition);
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-0.25rem);
}
</style>
