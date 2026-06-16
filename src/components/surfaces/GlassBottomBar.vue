<template>
  <footer :class="['glass', 'glass-bottom-bar']" :style="baseStyle">
    <slot />
  </footer>
</template>

<script setup>
import { useGlassStyle } from '../../composables/useGlass.js'

defineProps({
  variant: { type: String, default: 'light' },
  settings: { type: Object, default: null },
})

const { style: baseStyle } = useGlassStyle()
</script>

<style scoped>
.glass-bottom-bar {
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 8px 16px;
  padding-bottom: max(8px, env(safe-area-inset-bottom));
  border-radius: 0;
  min-height: 56px;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 100;
}
.glass-bottom-bar :deep(.glass-bottom-bar__item) {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  padding: 4px 12px;
  border-radius: 8px;
  transition: all 0.2s;
  color: var(--glass-text-secondary);
  font-size: 10px;
  position: relative;
  z-index: 2;
}
.glass-bottom-bar :deep(.glass-bottom-bar__item--active) {
  color: var(--glass-primary);
}
.glass-bottom-bar :deep(.glass-bottom-bar__icon) {
  font-size: 22px;
}
</style>
