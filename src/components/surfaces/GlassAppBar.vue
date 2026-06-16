<template>
  <header :class="['glass', 'glass-app-bar']" :style="baseStyle">
    <div class="glass-app-bar__leading">
      <slot name="leading" />
    </div>
    <div class="glass-app-bar__title">
      <slot>
        <h1 v-if="title" class="glass-app-bar__title-text">{{ title }}</h1>
      </slot>
    </div>
    <div class="glass-app-bar__trailing">
      <slot name="trailing" />
    </div>
  </header>
</template>

<script setup>
import { useGlassStyle } from '../../composables/useGlass.js'

defineProps({
  title: { type: String, default: '' },
  variant: { type: String, default: 'light' },
  settings: { type: Object, default: null },
})

const { style: baseStyle } = useGlassStyle()
</script>

<style scoped>
.glass-app-bar {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  border-radius: 0;
  min-height: 56px;
  position: sticky;
  top: 0;
  z-index: 100;
}
.glass-app-bar__leading,
.glass-app-bar__trailing {
  display: flex;
  align-items: center;
  position: relative;
  z-index: 2;
}
.glass-app-bar__title {
  flex: 1;
  text-align: center;
  position: relative;
  z-index: 2;
}
.glass-app-bar__title-text {
  margin: 0;
  font-size: 17px;
  font-weight: 600;
  color: var(--glass-text);
}
</style>
