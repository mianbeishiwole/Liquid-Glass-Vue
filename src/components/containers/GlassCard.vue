<template>
  <div :class="classes" :style="[baseStyle, cardStyle]" @click="$emit('click', $event)">
    <div class="glass-content">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useGlassStyle, useGlassClasses } from '../../composables/useGlass.js'

const props = defineProps({
  padding: { type: [Number, String], default: 20 },
  borderRadius: { type: [Number, String], default: 16 },
  elevation: { type: Number, default: 2 },
  variant: { type: String, default: 'light' },
  interactive: { type: Boolean, default: false },
  settings: { type: Object, default: null },
})

defineEmits(['click'])

const { style: baseStyle } = useGlassStyle(props)
const classes = useGlassClasses(props)

const cardStyle = computed(() => {
  const shadowSpread = [0, 8, 16, 24, 32][props.elevation] || 16
  return {
    padding: typeof props.padding === 'number' ? `${props.padding}px` : props.padding,
    borderRadius: typeof props.borderRadius === 'number' ? `${props.borderRadius}px` : props.borderRadius,
    boxShadow: `0 ${shadowSpread / 2}px ${shadowSpread}px rgba(0,0,0,0.12), inset 0 1px 1px rgba(255,255,255,0.3)`,
  }
})
</script>

<style scoped>
.glass-content {
  position: relative;
  z-index: 2;
}
</style>
