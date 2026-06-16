<template>
  <div class="glass-slider" @mousedown="onStart" @touchstart.passive="onStart" ref="trackEl">
    <div class="glass-slider__track glass">
      <div class="glass-slider__fill" :style="{ width: percent + '%' }" />
      <div
        class="glass-slider__thumb glass"
        :style="{ left: percent + '%' }"
      />
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  modelValue: { type: Number, default: 0 },
  min: { type: Number, default: 0 },
  max: { type: Number, default: 100 },
  step: { type: Number, default: 1 },
  disabled: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])
const trackEl = ref(null)

const percent = computed(() =>
  ((props.modelValue - props.min) / (props.max - props.min)) * 100
)

function updateFromEvent(e) {
  const rect = trackEl.value.getBoundingClientRect()
  const clientX = e.touches ? e.touches[0].clientX : e.clientX
  const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
  const raw = props.min + ratio * (props.max - props.min)
  const stepped = Math.round(raw / props.step) * props.step
  emit('update:modelValue', Math.max(props.min, Math.min(props.max, stepped)))
}

function onStart(e) {
  if (props.disabled) return
  updateFromEvent(e)
  const onMove = (ev) => updateFromEvent(ev)
  const onEnd = () => {
    document.removeEventListener('mousemove', onMove)
    document.removeEventListener('mouseup', onEnd)
    document.removeEventListener('touchmove', onMove)
    document.removeEventListener('touchend', onEnd)
  }
  document.addEventListener('mousemove', onMove)
  document.addEventListener('mouseup', onEnd)
  document.addEventListener('touchmove', onMove, { passive: true })
  document.addEventListener('touchend', onEnd)
}
</script>

<style scoped>
.glass-slider {
  width: 100%;
  padding: 12px 0;
  cursor: pointer;
}
.glass-slider__track {
  position: relative;
  height: 6px;
  border-radius: 3px;
  background: rgba(120, 120, 128, 0.16);
}
.glass-slider__fill {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  border-radius: 3px;
  background: #007aff;
  transition: width 0.05s linear;
}
.glass-slider__thumb {
  position: absolute;
  top: 50%;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  background: white;
  box-shadow: 0 2px 6px rgba(0,0,0,0.15), 0 0 2px rgba(0,0,0,0.1);
  transition: left 0.05s linear;
}
</style>
