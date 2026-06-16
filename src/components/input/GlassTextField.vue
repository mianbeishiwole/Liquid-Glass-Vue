<template>
  <div :class="['glass', 'glass-text-field', { 'glass-text-field--focused': focused }]" :style="baseStyle">
    <span v-if="$slots.prefix" class="glass-text-field__prefix">
      <slot name="prefix" />
    </span>
    <input
      ref="inputEl"
      class="glass-text-field__input"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      @input="$emit('update:modelValue', $event.target.value)"
      @focus="focused = true"
      @blur="focused = false"
      @change="$emit('change', $event)"
    />
    <span v-if="$slots.suffix" class="glass-text-field__suffix">
      <slot name="suffix" />
    </span>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useGlassStyle } from '../../composables/useGlass.js'

defineProps({
  modelValue: { type: [String, Number], default: '' },
  type: { type: String, default: 'text' },
  placeholder: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false },
  variant: { type: String, default: 'light' },
  settings: { type: Object, default: null },
})

defineEmits(['update:modelValue', 'change'])

const { style: baseStyle } = useGlassStyle()
const focused = ref(false)
const inputEl = ref(null)

function focus() { inputEl.value?.focus() }

defineExpose({ focus, inputEl })
</script>

<style scoped>
.glass-text-field {
  display: flex;
  align-items: center;
  padding: 10px 14px;
  border-radius: 12px;
  transition:
    border-color 0.3s ease,
    box-shadow 0.35s cubic-bezier(0.34, 1.56, 0.64, 1),
    background 0.3s ease,
    transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.glass-text-field:hover {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.35);
}
.glass-text-field--focused {
  border-color: rgba(0, 122, 255, 0.6);
  box-shadow: 0 0 0 4px rgba(0, 122, 255, 0.12), 0 0 20px rgba(0, 122, 255, 0.08);
  background: rgba(255, 255, 255, 0.18);
  transform: scale(1.01);
}
.glass-text-field__input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  color: var(--glass-text);
  font-size: 15px;
  font-family: inherit;
  min-width: 0;
}
.glass-text-field__input::placeholder {
  color: var(--glass-text-secondary);
}
.glass-text-field__prefix,
.glass-text-field__suffix {
  display: flex;
  align-items: center;
  color: var(--glass-text-secondary);
  position: relative;
  z-index: 2;
}
.glass-text-field__prefix { margin-right: 8px; }
.glass-text-field__suffix { margin-left: 8px; }
</style>
