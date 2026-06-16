<template>
  <div class="glass-pulldown" ref="containerEl">
    <GlassButton :variant="variant" :settings="settings" @click="open = !open">
      <span class="glass-pulldown__trigger">
        <slot />
        <svg class="glass-pulldown__chevron" :class="{ 'glass-pulldown__chevron--open': open }" width="12" height="12" viewBox="0 0 12 12"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
      </span>
    </GlassButton>
    <Transition name="glass-dropdown">
      <div v-if="open" class="glass-pulldown__menu glass">
        <slot name="menu" />
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import GlassButton from './GlassButton.vue'

defineProps({
  variant: { type: String, default: 'light' },
  settings: { type: Object, default: null },
})

const open = ref(false)
const containerEl = ref(null)

function close() { open.value = false }
</script>

<script>
export default { name: 'GlassPullDownButton' }
</script>

<style scoped>
.glass-pulldown { position: relative; display: inline-block; }
.glass-pulldown__trigger {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.glass-pulldown__chevron {
  transition: transform 0.2s;
}
.glass-pulldown__chevron--open {
  transform: rotate(180deg);
}
.glass-pulldown__menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  min-width: 180px;
  padding: 4px;
  border-radius: 12px;
  z-index: 100;
}
.glass-dropdown-enter-active { animation: pulldown-in 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both; }
.glass-dropdown-leave-active { animation: pulldown-out 0.2s cubic-bezier(0.55, 0.06, 0.68, 0.19) both; }
@keyframes pulldown-in {
  from {
    opacity: 0;
    transform: scale(0.85) translateY(-10px);
    filter: blur(4px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
    filter: blur(0);
  }
}
@keyframes pulldown-out {
  from {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
  to {
    opacity: 0;
    transform: scale(0.92) translateY(-6px);
  }
}
</style>
