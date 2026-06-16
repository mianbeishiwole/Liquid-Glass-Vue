<template>
  <Teleport to="body">
    <Transition name="glass-overlay">
      <div v-if="modelValue" class="glass-overlay-backdrop glass-sheet-backdrop" @click.self="onBackdrop">
        <div :class="['glass', 'glass-sheet']" :style="baseStyle" role="dialog">
          <div class="glass-sheet__handle" />
          <div v-if="title" class="glass-sheet__header">
            <h3 class="glass-sheet__title">{{ title }}</h3>
          </div>
          <div class="glass-sheet__body glass-scroll">
            <slot />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { useGlassStyle } from '../../composables/useGlass.js'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: '' },
  persistent: { type: Boolean, default: false },
  variant: { type: String, default: 'light' },
  settings: { type: Object, default: null },
})

const emit = defineEmits(['update:modelValue'])
const { style: baseStyle } = useGlassStyle(props)

function onBackdrop() {
  if (!props.persistent) emit('update:modelValue', false)
}
</script>

<style scoped>
.glass-sheet-backdrop {
  align-items: flex-end;
}
.glass-sheet {
  width: 100%;
  max-width: 640px;
  max-height: 85vh;
  border-radius: 20px 20px 0 0;
  padding: 12px 24px 32px;
  animation: glass-sheet-in 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
}
.glass-sheet__handle {
  width: 36px;
  height: 5px;
  border-radius: 3px;
  background: rgba(120, 120, 128, 0.24);
  margin: 0 auto 16px;
  position: relative;
  z-index: 2;
}
.glass-sheet__header {
  margin-bottom: 16px;
  position: relative;
  z-index: 2;
}
.glass-sheet__title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: var(--glass-text);
}
.glass-sheet__body {
  position: relative;
  z-index: 2;
  overflow-y: auto;
  max-height: calc(85vh - 100px);
}
.glass-overlay-enter-active {
  transition: opacity 0.35s ease;
}
.glass-overlay-enter-active .glass-sheet {
  animation: glass-sheet-in 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
.glass-overlay-leave-active {
  transition: opacity 0.22s ease;
}
.glass-overlay-leave-active .glass-sheet {
  animation: glass-sheet-out 0.28s cubic-bezier(0.55, 0.06, 0.68, 0.19) both;
}
.glass-overlay-enter-from,
.glass-overlay-leave-to { opacity: 0; }
@keyframes glass-sheet-in {
  from {
    transform: translateY(100%) scale(0.95);
    opacity: 0.6;
  }
  to {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
}
@keyframes glass-sheet-out {
  from {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
  to {
    transform: translateY(100%) scale(0.96);
    opacity: 0;
  }
}
</style>
