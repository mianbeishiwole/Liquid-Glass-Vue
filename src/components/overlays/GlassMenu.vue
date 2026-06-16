<template>
  <Teleport to="body">
    <Transition name="glass-overlay">
      <div v-if="modelValue" class="glass-overlay-backdrop glass-menu-backdrop" @click.self="onBackdrop">
        <div :class="['glass', 'glass-menu']" :style="[baseStyle, positionStyle]" role="menu">
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed } from 'vue'
import { useGlassStyle } from '../../composables/useGlass.js'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  anchor: { type: Object, default: null },
  persistent: { type: Boolean, default: false },
  variant: { type: String, default: 'light' },
  settings: { type: Object, default: null },
})

const emit = defineEmits(['update:modelValue'])
const { style: baseStyle } = useGlassStyle(props)

const positionStyle = computed(() => {
  if (!props.anchor) return {}
  return {
    position: 'fixed',
    top: `${props.anchor.y ?? props.anchor.top ?? 0}px`,
    left: `${props.anchor.x ?? props.anchor.left ?? 0}px`,
  }
})

function onBackdrop() {
  if (!props.persistent) emit('update:modelValue', false)
}
</script>

<style scoped>
.glass-menu-backdrop {
  background: transparent;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}
.glass-menu {
  border-radius: 14px;
  padding: 6px;
  min-width: 200px;
  max-width: 320px;
  z-index: 1001;
}
.glass-overlay-enter-active {
  transition: opacity 0.25s ease;
}
.glass-overlay-enter-active .glass-menu {
  animation: glass-menu-in 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
.glass-overlay-leave-active {
  transition: opacity 0.18s ease;
}
.glass-overlay-leave-active .glass-menu {
  animation: glass-menu-out 0.18s cubic-bezier(0.55, 0.06, 0.68, 0.19) both;
}
.glass-overlay-enter-from,
.glass-overlay-leave-to { opacity: 0; }
@keyframes glass-menu-in {
  from {
    opacity: 0;
    transform: scale(0.8) translateY(-8px);
    filter: blur(4px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
    filter: blur(0);
  }
}
@keyframes glass-menu-out {
  from {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
  to {
    opacity: 0;
    transform: scale(0.9) translateY(-4px);
  }
}
</style>
