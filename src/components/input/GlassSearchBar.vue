<template>
  <div :class="['glass', 'glass-search', { 'glass-search--focused': focused }]" :style="baseStyle">
    <svg class="glass-search__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
    <input
      ref="inputEl"
      class="glass-search__input"
      type="search"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      @input="$emit('update:modelValue', $event.target.value)"
      @focus="focused = true"
      @blur="focused = false"
      @keyup.enter="$emit('search', modelValue)"
    />
    <button v-if="modelValue" class="glass-search__clear" @click="$emit('update:modelValue', '')">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"/></svg>
    </button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useGlassStyle } from '../../composables/useGlass.js'

defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: 'Search' },
  disabled: { type: Boolean, default: false },
  variant: { type: String, default: 'light' },
  settings: { type: Object, default: null },
})

defineEmits(['update:modelValue', 'search'])

const { style: baseStyle } = useGlassStyle()
const focused = ref(false)
const inputEl = ref(null)

defineExpose({ inputEl })
</script>

<style scoped>
.glass-search {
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
.glass-search:hover {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.35);
}
.glass-search--focused {
  border-color: rgba(0, 122, 255, 0.6);
  box-shadow: 0 0 0 4px rgba(0, 122, 255, 0.12), 0 0 20px rgba(0, 122, 255, 0.08);
  background: rgba(255, 255, 255, 0.18);
  transform: scale(1.01);
}
.glass-search__icon {
  flex-shrink: 0;
  color: var(--glass-text-secondary);
  margin-right: 8px;
  position: relative;
  z-index: 2;
}
.glass-search__input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  color: var(--glass-text);
  font-size: 15px;
  font-family: inherit;
  min-width: 0;
}
.glass-search__input::placeholder { color: var(--glass-text-secondary); }
.glass-search__input::-webkit-search-cancel-button { display: none; }
.glass-search__clear {
  display: flex;
  align-items: center;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--glass-text-secondary);
  padding: 2px;
  margin-left: 6px;
  border-radius: 50%;
  position: relative;
  z-index: 2;
}
.glass-search__clear:hover { color: var(--glass-text); }
</style>
