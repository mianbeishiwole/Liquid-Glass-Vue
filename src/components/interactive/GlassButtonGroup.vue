<template>
  <div :class="['glass', 'glass-button-group', { 'glass-button-group--vertical': vertical }]" :style="baseStyle">
    <slot />
  </div>
</template>

<script setup>
import { useGlassStyle } from '../../composables/useGlass.js'

defineProps({
  vertical: { type: Boolean, default: false },
  variant: { type: String, default: 'light' },
  settings: { type: Object, default: null },
})

const { style: baseStyle } = useGlassStyle()
</script>

<style scoped>
.glass-button-group {
  display: inline-flex;
  border-radius: 12px;
  overflow: hidden;
}
.glass-button-group--vertical {
  flex-direction: column;
}
.glass-button-group :deep(.glass-button) {
  border-radius: 0;
  border: none;
  border-right: 1px solid var(--glass-border);
}
.glass-button-group :deep(.glass-button:last-child) {
  border-right: none;
}
.glass-button-group--vertical :deep(.glass-button) {
  border-right: none;
  border-bottom: 1px solid var(--glass-border);
}
.glass-button-group--vertical :deep(.glass-button:last-child) {
  border-bottom: none;
}
</style>
