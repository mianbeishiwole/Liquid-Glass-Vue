<template>
  <button
    :class="['glass', 'glass-interactive', 'glass-icon-btn', `glass-icon-btn--${size}`]"
    :style="[baseStyle, btnStyle]"
    :disabled="disabled"
    @click="$emit('click', $event)"
  >
    <span class="glass-icon-btn__content">
      <slot />
    </span>
  </button>
</template>

<script setup>
import { computed } from 'vue'
import { useGlassStyle } from '../../composables/useGlass.js'

const props = defineProps({
  size: { type: String, default: 'medium' },
  disabled: { type: Boolean, default: false },
  borderRadius: { type: [Number, String], default: 12 },
  variant: { type: String, default: 'light' },
  settings: { type: Object, default: null },
})

defineEmits(['click'])

const { style: baseStyle } = useGlassStyle(props)

const sizeMap = { small: 36, medium: 44, large: 52 }

const btnStyle = computed(() => ({
  width: `${sizeMap[props.size] || 44}px`,
  height: `${sizeMap[props.size] || 44}px`,
  borderRadius: typeof props.borderRadius === 'number' ? `${props.borderRadius}px` : props.borderRadius,
}))
</script>

<style scoped>
.glass-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--glass-border);
  padding: 0;
  cursor: pointer;
  outline: none;
  font-family: inherit;
  transition:
    background 0.3s ease,
    border-color 0.3s ease,
    box-shadow 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94),
    transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.glass-icon-btn--disabled {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}
.glass-icon-btn__content {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
}
</style>
