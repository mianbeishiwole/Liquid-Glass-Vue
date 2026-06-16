<template>
  <div :class="['glass', 'glass-picker']" :style="baseStyle">
    <div class="glass-picker__viewport glass-scroll" ref="viewportEl">
      <div class="glass-picker__spacer" />
      <div
        v-for="(item, i) in items"
        :key="i"
        :class="['glass-picker__item', { 'glass-picker__item--selected': i === modelValue }]"
        @click="select(i)"
      >
        {{ typeof item === 'object' ? item.label : item }}
      </div>
      <div class="glass-picker__spacer" />
    </div>
    <div class="glass-picker__highlight glass" />
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue'
import { useGlassStyle } from '../../composables/useGlass.js'

const props = defineProps({
  modelValue: { type: Number, default: 0 },
  items: { type: Array, required: true },
  itemHeight: { type: Number, default: 44 },
  visibleCount: { type: Number, default: 5 },
  variant: { type: String, default: 'light' },
  settings: { type: Object, default: null },
})

const emit = defineEmits(['update:modelValue'])
const { style: baseStyle } = useGlassStyle()
const viewportEl = ref(null)

function select(i) {
  emit('update:modelValue', i)
  nextTick(() => {
    if (viewportEl.value) {
      viewportEl.value.scrollTo({
        top: i * props.itemHeight,
        behavior: 'smooth',
      })
    }
  })
}

watch(() => props.modelValue, (v) => {
  nextTick(() => {
    if (viewportEl.value) {
      viewportEl.value.scrollTop = v * props.itemHeight
    }
  })
}, { immediate: true })
</script>

<style scoped>
.glass-picker {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
}
.glass-picker__viewport {
  max-height: calc(var(--item-h, 44px) * 5);
  overflow-y: auto;
  scroll-snap-type: y mandatory;
}
.glass-picker__item {
  height: var(--item-h, 44px);
  display: flex;
  align-items: center;
  justify-content: center;
  scroll-snap-align: center;
  cursor: pointer;
  font-size: 15px;
  color: var(--glass-text-secondary);
  transition: all 0.2s;
  position: relative;
  z-index: 2;
}
.glass-picker__item--selected {
  color: var(--glass-text);
  font-weight: 600;
  font-size: 17px;
}
.glass-picker__spacer {
  height: calc(var(--item-h, 44px) * 2);
}
.glass-picker__highlight {
  position: absolute;
  top: 50%;
  left: 4px;
  right: 4px;
  height: var(--item-h, 44px);
  transform: translateY(-50%);
  border-radius: 8px;
  pointer-events: none;
  z-index: 1;
  background: rgba(255,255,255,0.15);
}
</style>
