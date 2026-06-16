<template>
  <Teleport to="body">
    <Transition name="glass-overlay">
      <div v-if="modelValue" class="glass-overlay-backdrop" @click.self="onBackdrop">
        <div :class="['glass', 'glass-dialog', `glass-dialog--${size}`]" :style="baseStyle" role="dialog">
          <div v-if="title || $slots.title" class="glass-dialog__header">
            <slot name="title">
              <h3 class="glass-dialog__title">{{ title }}</h3>
            </slot>
          </div>
          <div class="glass-dialog__body">
            <slot />
          </div>
          <div v-if="$slots.actions" class="glass-dialog__actions">
            <slot name="actions" />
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
  size: { type: String, default: 'medium' },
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
.glass-dialog {
  border-radius: 20px;
  padding: 24px;
  min-width: 280px;
  max-width: 90vw;
  max-height: 80vh;
  overflow-y: auto;
  animation: glass-dialog-in 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
}
.glass-dialog--small { max-width: 320px; }
.glass-dialog--medium { max-width: 420px; }
.glass-dialog--large { max-width: 560px; }
.glass-dialog__header {
  margin-bottom: 16px;
  position: relative;
  z-index: 2;
}
.glass-dialog__title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: var(--glass-text);
}
.glass-dialog__body {
  position: relative;
  z-index: 2;
  color: var(--glass-text);
  font-size: 15px;
  line-height: 1.5;
}
.glass-dialog__actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 24px;
  position: relative;
  z-index: 2;
}
.glass-overlay-enter-active {
  transition: opacity 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.glass-overlay-enter-active .glass-dialog {
  animation: glass-dialog-in 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
.glass-overlay-leave-active {
  transition: opacity 0.22s cubic-bezier(0.55, 0.06, 0.68, 0.19);
}
.glass-overlay-leave-active .glass-dialog {
  animation: glass-dialog-out 0.2s cubic-bezier(0.55, 0.06, 0.68, 0.19) both;
}
.glass-overlay-enter-from,
.glass-overlay-leave-to { opacity: 0; }
@keyframes glass-dialog-in {
  from {
    opacity: 0;
    transform: scale(0.85) translateY(20px);
    filter: blur(8px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
    filter: blur(0);
  }
}
@keyframes glass-dialog-out {
  from {
    opacity: 1;
    transform: scale(1) translateY(0);
    filter: blur(0);
  }
  to {
    opacity: 0;
    transform: scale(0.9) translateY(10px);
    filter: blur(4px);
  }
}
</style>
