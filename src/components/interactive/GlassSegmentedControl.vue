<template>
  <div :class="['glass-seg', { 'glass-seg--dark': variant === 'dark' }]" :style="baseStyle">
    <div class="glass-seg__track glass">
      <div
        v-for="(seg, i) in segments"
        :key="i"
        :class="['glass-seg__item', { 'glass-seg__item--active': i === selectedIndex }]"
        @click="$emit('segmentSelected', i)"
      >
        <span class="glass-seg__label">{{ seg }}</span>
      </div>
      <div class="glass-seg__indicator glass" :style="indicatorStyle" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useGlassStyle } from '../../composables/useGlass.js'

const props = defineProps({
  segments: { type: Array, required: true },
  selectedIndex: { type: Number, default: 0 },
  variant: { type: String, default: 'light' },
  settings: { type: Object, default: null },
})

defineEmits(['segmentSelected'])

const { style: baseStyle } = useGlassStyle(props)

const indicatorStyle = computed(() => {
  const count = props.segments.length
  const width = 100 / count
  return {
    width: `${width}%`,
    transform: `translateX(${props.selectedIndex * 100}%)`,
  }
})
</script>

<style scoped>
.glass-seg { width: 100%; }
.glass-seg__track {
  position: relative;
  display: flex;
  border-radius: 10px;
  padding: 2px;
}
.glass-seg__item {
  flex: 1;
  position: relative;
  z-index: 2;
  padding: 8px 16px;
  text-align: center;
  cursor: pointer;
  border-radius: 8px;
  transition: color 0.25s ease, font-weight 0.15s ease;
  font-size: 13px;
  font-weight: 500;
  color: var(--glass-text);
}
.glass-seg__item:hover {
  background: rgba(255,255,255,0.08);
}
.glass-seg__item:active {
  transform: scale(0.96);
  transition: transform 0.1s ease;
}
.glass-seg__item--active {
  color: var(--glass-text);
  font-weight: 600;
}
.glass-seg__item--active:hover {
  background: transparent;
}
.glass-seg__label { position: relative; z-index: 2; }
.glass-seg__indicator {
  position: absolute;
  top: 2px;
  left: 2px;
  height: calc(100% - 4px);
  border-radius: 8px;
  background: rgba(255,255,255,0.5);
  box-shadow: 0 2px 8px rgba(0,0,0,0.12), 0 0 0 1px rgba(255,255,255,0.2);
  transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
  z-index: 1;
}
</style>
