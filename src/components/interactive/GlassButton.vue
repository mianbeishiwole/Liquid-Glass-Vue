<template>
  <button
    :class="['glass', 'glass-interactive', 'glass-button', `glass-button--${size}`, { 'glass-button--disabled': disabled }]"
    :style="[baseStyle, buttonStyle]"
    :disabled="disabled"
    @click="$emit('click', $event)"
  >
    <span class="glass-button__content">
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
  padding: { type: Object, default: () => ({ horizontal: 24, vertical: 12 }) },
  borderRadius: { type: [Number, String], default: 12 },
  variant: { type: String, default: 'light' },
  settings: { type: Object, default: null },
})

defineEmits(['click'])

const { style: baseStyle } = useGlassStyle(props)

const buttonStyle = computed(() => ({
  borderRadius: typeof props.borderRadius === 'number' ? `${props.borderRadius}px` : props.borderRadius,
  paddingLeft: `${props.padding.horizontal}px`,
  paddingRight: `${props.padding.horizontal}px`,
  paddingTop: `${props.padding.vertical}px`,
  paddingBottom: `${props.padding.vertical}px`,
}))
</script>

<style scoped>
.glass-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--glass-border);
  font-weight: 500;
  font-size: 15px;
  color: var(--glass-text);
  transition:
    background 0.3s ease,
    border-color 0.3s ease,
    box-shadow 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94),
    transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  outline: none;
  font-family: inherit;
}
.glass-button--small { font-size: 13px; }
.glass-button--medium { font-size: 15px; }
.glass-button--large { font-size: 17px; }
.glass-button--disabled {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}
.glass-button__content {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
</style>
