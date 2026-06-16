<template>
  <div :class="classes" :style="[baseStyle, dimensionStyle]">
    <div class="glass-content">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useGlassStyle, useGlassClasses } from '../../composables/useGlass.js'

const props = defineProps({
  width: { type: [Number, String], default: null },
  height: { type: [Number, String], default: null },
  padding: { type: [Number, String], default: 16 },
  borderRadius: { type: [Number, String], default: 16 },
  variant: { type: String, default: 'light' },
  interactive: { type: Boolean, default: false },
  settings: { type: Object, default: null },
})

const { style: baseStyle } = useGlassStyle(props)
const classes = useGlassClasses(props)

const dimensionStyle = computed(() => ({
  width: typeof props.width === 'number' ? `${props.width}px` : props.width,
  height: typeof props.height === 'number' ? `${props.height}px` : props.height,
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
