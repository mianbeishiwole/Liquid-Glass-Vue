<template>
  <nav :class="['glass', 'glass-tab-bar']" :style="baseStyle">
    <button
      v-for="(tab, i) in tabs"
      :key="i"
      :class="['glass-tab-bar__item', { 'glass-tab-bar__item--active': i === modelValue }]"
      @click="$emit('update:modelValue', i)"
    >
      <span v-if="tab.icon" class="glass-tab-bar__icon">{{ tab.icon }}</span>
      <span class="glass-tab-bar__label">{{ tab.label || tab }}</span>
    </button>
    <div class="glass-tab-bar__indicator" :style="indicatorStyle" />
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useGlassStyle } from '../../composables/useGlass.js'

const props = defineProps({
  modelValue: { type: Number, default: 0 },
  tabs: { type: Array, required: true },
  variant: { type: String, default: 'light' },
  settings: { type: Object, default: null },
})

defineEmits(['update:modelValue'])
const { style: baseStyle } = useGlassStyle()

const indicatorStyle = computed(() => {
  const count = props.tabs.length
  const width = 100 / count
  return {
    width: `${width}%`,
    transform: `translateX(${props.modelValue * 100}%)`,
  }
})
</script>

<style scoped>
.glass-tab-bar {
  display: flex;
  position: relative;
  border-radius: 0;
  min-height: 49px;
}
.glass-tab-bar__item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  padding: 8px 4px;
  border: none;
  background: none;
  cursor: pointer;
  color: var(--glass-text-secondary);
  font-size: 10px;
  font-family: inherit;
  transition: color 0.25s ease, transform 0.2s ease;
  position: relative;
  z-index: 2;
}
.glass-tab-bar__item:hover {
  color: var(--glass-text);
}
.glass-tab-bar__item:active {
  transform: scale(0.9);
  transition: transform 0.1s ease;
}
.glass-tab-bar__item--active {
  color: var(--glass-primary);
  font-weight: 600;
}
.glass-tab-bar__icon { font-size: 22px; }
.glass-tab-bar__label { font-weight: 500; }
.glass-tab-bar__indicator {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 3px;
  background: var(--glass-primary);
  border-radius: 2px;
  transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
  z-index: 1;
  box-shadow: 0 0 8px rgba(0, 122, 255, 0.4);
}
</style>
