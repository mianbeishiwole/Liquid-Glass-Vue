<template>
  <div :class="classes" :style="[baseStyle, panelStyle]">
    <div class="glass-content">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useGlassStyle, useGlassClasses } from '../../composables/useGlass.js'

const props = defineProps({
  padding: { type: [Number, String], default: 24 },
  borderRadius: { type: [Number, String], default: 20 },
  variant: { type: String, default: 'light' },
  interactive: { type: Boolean, default: false },
  settings: { type: Object, default: null },
})

const { style: baseStyle } = useGlassStyle(props)
const classes = useGlassClasses(props)

const panelStyle = computed(() => ({
  padding: typeof props.padding === 'number' ? `${props.padding}px` : props.padding,
  borderRadius: typeof props.borderRadius === 'number' ? `${props.borderRadius}px` : props.borderRadius,
}))
</script>

<style scoped>
.glass-content {
  position: relative;
  z-index: 2;
}
</style>
