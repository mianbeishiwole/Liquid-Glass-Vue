<template>
  <aside :class="['glass', 'glass-sidebar', { 'glass-sidebar--collapsed': collapsed }]" :style="baseStyle">
    <div v-if="$slots.header" class="glass-sidebar__header">
      <slot name="header" />
    </div>
    <nav class="glass-sidebar__nav glass-scroll">
      <slot />
    </nav>
    <div v-if="$slots.footer" class="glass-sidebar__footer">
      <slot name="footer" />
    </div>
  </aside>
</template>

<script setup>
import { useGlassStyle } from '../../composables/useGlass.js'

defineProps({
  collapsed: { type: Boolean, default: false },
  variant: { type: String, default: 'light' },
  settings: { type: Object, default: null },
})

const { style: baseStyle } = useGlassStyle()
</script>

<style scoped>
.glass-sidebar {
  display: flex;
  flex-direction: column;
  width: 260px;
  height: 100%;
  border-radius: 0;
  padding: 16px 8px;
  transition: width 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.glass-sidebar--collapsed { width: 72px; }
.glass-sidebar__header {
  padding: 8px 12px;
  margin-bottom: 8px;
  position: relative;
  z-index: 2;
}
.glass-sidebar__nav {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.glass-sidebar__footer {
  padding: 8px 12px;
  margin-top: auto;
  position: relative;
  z-index: 2;
}
.glass-sidebar :deep(.glass-sidebar__item) {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 12px;
  cursor: pointer;
  color: var(--glass-text);
  font-size: 14px;
  font-weight: 500;
  position: relative;
  z-index: 2;
  border: none;
  background: transparent;
  width: 100%;
  font-family: inherit;
  text-align: left;
  overflow: hidden;
  transition:
    background 0.35s ease,
    color 0.25s ease,
    transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1),
    box-shadow 0.35s ease,
    border-color 0.35s ease;
}

.glass-sidebar :deep(.glass-sidebar__item::before) {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 12px;
  border: 1px solid transparent;
  pointer-events: none;
  transition: border-color 0.35s ease;
}

.glass-sidebar :deep(.glass-sidebar__item::after) {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 50%;
  border-radius: 12px 12px 0 0;
  background: linear-gradient(
    to bottom,
    rgba(255, 255, 255, 0) 0%,
    transparent 100%
  );
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.35s ease;
}

.glass-sidebar :deep(.glass-sidebar__item:hover) {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.06);
  transform: translateX(2px);
}

.glass-sidebar :deep(.glass-sidebar__item:hover::before) {
  border-color: rgba(255, 255, 255, 0.12);
}

.glass-sidebar :deep(.glass-sidebar__item:hover::after) {
  opacity: 1;
  background: linear-gradient(
    to bottom,
    rgba(255, 255, 255, 0.06) 0%,
    transparent 100%
  );
}

.glass-sidebar :deep(.glass-sidebar__item:active) {
  transform: scale(0.97);
  transition:
    background 0.1s ease,
    color 0.1s ease,
    transform 0.1s cubic-bezier(0.34, 1.56, 0.64, 1),
    box-shadow 0.1s ease;
}

.glass-sidebar :deep(.glass-sidebar__item--active) {
  background:
    linear-gradient(
      135deg,
      rgba(0, 122, 255, 0.18) 0%,
      rgba(0, 122, 255, 0.1) 50%,
      rgba(0, 122, 255, 0.14) 100%
    );
  color: #007aff;
  border-color: rgba(0, 122, 255, 0.2);
  box-shadow:
    0 2px 8px rgba(0, 122, 255, 0.1),
    inset 0 1px 1px rgba(255, 255, 255, 0.1);
}

.glass-sidebar :deep(.glass-sidebar__item--active::before) {
  border-color: rgba(0, 122, 255, 0.25);
}

.glass-sidebar :deep(.glass-sidebar__item--active::after) {
  opacity: 1;
  background: linear-gradient(
    to bottom,
    rgba(255, 255, 255, 0.1) 0%,
    transparent 100%
  );
}

.glass-sidebar :deep(.glass-sidebar__item--active:hover) {
  background:
    linear-gradient(
      135deg,
      rgba(0, 122, 255, 0.22) 0%,
      rgba(0, 122, 255, 0.14) 50%,
      rgba(0, 122, 255, 0.18) 100%
    );
}

.glass-sidebar :deep(.glass-sidebar__item-icon) {
  font-size: 20px;
  width: 24px;
  text-align: center;
  flex-shrink: 0;
  position: relative;
  z-index: 2;
}

.glass-sidebar :deep(.glass-sidebar__item span) {
  position: relative;
  z-index: 2;
}
</style>
