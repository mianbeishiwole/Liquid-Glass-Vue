<template>
  <span
    :class="['glass', 'glass-interactive', 'glass-chip', { 'glass-chip--selected': selected }]"
    :style="baseStyle"
    @click="$emit('click', $event)"
  >
    <span class="glass-chip__content">
      <slot />
    </span>
  </span>
</template>

<script setup>
import { useGlassStyle } from '../../composables/useGlass.js'

defineProps({
  selected: { type: Boolean, default: false },
  variant: { type: String, default: 'light' },
  settings: { type: Object, default: null },
})

defineEmits(['click'])

const { style: baseStyle } = useGlassStyle()
</script>

<style scoped>
.glass-chip {
  display: inline-flex;
  align-items: center;
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
  border: 1px solid var(--glass-border);
  color: var(--glass-text);
  transition:
    background 0.3s ease,
    border-color 0.3s ease,
    box-shadow 0.3s ease,
    transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.glass-chip:hover {
  background: rgba(255,255,255,0.15);
  border-color: rgba(255,255,255,0.35);
  transform: translateY(-1px);
}
.glass-chip:active {
  transform: scale(0.95);
  transition: transform 0.1s ease;
}
.glass-chip--selected {
  background: rgba(0, 122, 255, 0.2);
  border-color: rgba(0, 122, 255, 0.5);
  color: #007aff;
  box-shadow: 0 0 12px rgba(0, 122, 255, 0.15);
}
.glass-chip--selected:hover {
  background: rgba(0, 122, 255, 0.28);
  border-color: rgba(0, 122, 255, 0.6);
}
.glass-chip__content {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
</style>
