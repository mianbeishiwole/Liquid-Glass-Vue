<template>
  <div :class="['glass', 'glass-text-area', { 'glass-text-area--focused': focused }]" :style="baseStyle">
    <textarea
      ref="textareaEl"
      class="glass-text-area__input"
      :value="modelValue"
      :placeholder="placeholder"
      :rows="rows"
      :disabled="disabled"
      :readonly="readonly"
      @input="$emit('update:modelValue', $event.target.value)"
      @focus="focused = true"
      @blur="focused = false"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useGlassStyle } from '../../composables/useGlass.js'

defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  rows: { type: Number, default: 4 },
  disabled: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false },
  variant: { type: String, default: 'light' },
  settings: { type: Object, default: null },
})

defineEmits(['update:modelValue'])

const { style: baseStyle } = useGlassStyle()
const focused = ref(false)
const textareaEl = ref(null)

defineExpose({ textareaEl })
</script>

<style scoped>
.glass-text-area {
  display: flex;
  padding: 12px 14px;
  border-radius: 12px;
  transition:
    border-color 0.3s ease,
    box-shadow 0.35s cubic-bezier(0.34, 1.56, 0.64, 1),
    background 0.3s ease,
    transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.glass-text-area:hover {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.35);
}
.glass-text-area--focused {
  border-color: rgba(0, 122, 255, 0.6);
  box-shadow: 0 0 0 4px rgba(0, 122, 255, 0.12), 0 0 20px rgba(0, 122, 255, 0.08);
  background: rgba(255, 255, 255, 0.18);
  transform: scale(1.005);
}
.glass-text-area__input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  color: var(--glass-text);
  font-size: 15px;
  font-family: inherit;
  resize: vertical;
  min-height: 80px;
  line-height: 1.5;
}
.glass-text-area__input::placeholder {
  color: var(--glass-text-secondary);
}
</style>
