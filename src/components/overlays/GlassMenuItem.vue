<template>
  <button
    :class="['glass-menu-item', { 'glass-menu-item--destructive': destructive, 'glass-menu-item--disabled': disabled }]"
    @click="!disabled && $emit('click', $event)"
  >
    <span v-if="$slots.icon" class="glass-menu-item__icon">
      <slot name="icon" />
    </span>
    <span class="glass-menu-item__label">
      <slot />
    </span>
    <span v-if="$slots.trailing" class="glass-menu-item__trailing">
      <slot name="trailing" />
    </span>
  </button>
</template>

<script setup>
defineProps({
  destructive: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
})
defineEmits(['click'])
</script>

<style scoped>
.glass-menu-item {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 10px 14px;
  border: none;
  background: none;
  cursor: pointer;
  border-radius: 10px;
  font-size: 15px;
  color: var(--glass-text);
  font-family: inherit;
  text-align: left;
  transition: background 0.15s;
  gap: 10px;
  position: relative;
  z-index: 2;
}
.glass-menu-item:hover {
  background: rgba(0, 122, 255, 0.1);
}
.glass-menu-item--destructive { color: var(--glass-danger); }
.glass-menu-item--disabled {
  opacity: 0.4;
  cursor: not-allowed;
  pointer-events: none;
}
.glass-menu-item__icon {
  display: flex;
  align-items: center;
  width: 20px;
  flex-shrink: 0;
}
.glass-menu-item__label { flex: 1; }
.glass-menu-item__trailing {
  font-size: 13px;
  color: var(--glass-text-secondary);
}
</style>
