<template>
  <div class="glass-layer" :style="layerStyle">
    <slot />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { provideGlassLayer, defaultSettings } from '../../composables/useGlass.js'

const props = defineProps({
  settings: { type: Object, default: () => ({}) },
})

const merged = computed(() => ({ ...defaultSettings, ...props.settings }))
provideGlassLayer(merged)

const layerStyle = computed(() => {
  const s = merged.value
  return {
    '--glass-blur': `${s.blur}px`,
    '--glass-bg': s.glassColor,
    '--glass-saturation': String(s.saturation),
  }
})
</script>
