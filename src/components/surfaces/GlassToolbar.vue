<template>
  <div :class="['glass', 'glass-toolbar']" :style="baseStyle">
    <slot />
  </div>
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
.glass-toolbar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 14px;
}
.glass-toolbar :deep(> *) {
  position: relative;
  z-index: 2;
}
</style>
