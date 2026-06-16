<template>
  <div :class="['glass', 'glass-pwd', { 'glass-pwd--focused': focused }]" :style="baseStyle">
    <input
      ref="inputEl"
      class="glass-pwd__input"
      :type="visible ? 'text' : 'password'"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      @input="$emit('update:modelValue', $event.target.value)"
      @focus="focused = true"
      @blur="focused = false"
    />
    <button class="glass-pwd__toggle" @click="visible = !visible" type="button">
      <svg v-if="!visible" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>
      <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19M1 1l22 22"/></svg>
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useGlassStyle } from '../../composables/useGlass.js'

defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: 'Password' },
  disabled: { type: Boolean, default: false },
  variant: { type: String, default: 'light' },
  settings: { type: Object, default: null },
})

defineEmits(['update:modelValue'])

const { style: baseStyle } = useGlassStyle()
const focused = ref(false)
const visible = ref(false)
const inputEl = ref(null)

defineExpose({ inputEl })
</script>

<style scoped>
.glass-pwd {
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
.glass-pwd:hover {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.35);
}
.glass-pwd--focused {
  border-color: rgba(0, 122, 255, 0.6);
  box-shadow: 0 0 0 4px rgba(0, 122, 255, 0.12), 0 0 20px rgba(0, 122, 255, 0.08);
  background: rgba(255, 255, 255, 0.18);
  transform: scale(1.01);
}
.glass-pwd__input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  color: var(--glass-text);
  font-size: 15px;
  font-family: inherit;
  min-width: 0;
}
.glass-pwd__input::placeholder { color: var(--glass-text-secondary); }
.glass-pwd__toggle {
  display: flex;
  align-items: center;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--glass-text-secondary);
  padding: 4px;
  margin-left: 8px;
  border-radius: 4px;
  position: relative;
  z-index: 2;
}
.glass-pwd__toggle:hover { color: var(--glass-text); }
</style>
