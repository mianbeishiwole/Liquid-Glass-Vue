<template>
  <button
    :class="['glass-switch', { 'glass-switch--on': modelValue }]"
    :style="switchStyle"
    role="switch"
    :aria-checked="modelValue"
    @click="$emit('update:modelValue', !modelValue)"
  >
    <span class="glass-switch__track">
      <span class="glass-switch__track-glow" />
      <span class="glass-switch__track-reflection" />
      <span class="glass-switch__thumb">
        <span class="glass-switch__thumb-body" />
      </span>
      <span class="glass-switch__trail" />
    </span>
  </button>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
})

defineEmits(['update:modelValue'])

const switchStyle = computed(() => ({
  opacity: props.disabled ? 0.5 : 1,
  pointerEvents: props.disabled ? 'none' : 'auto',
}))
</script>

<style scoped>
.glass-switch {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  border: none;
  background: none;
  padding: 4px;
  outline: none;
  font-family: inherit;
  -webkit-tap-highlight-color: transparent;
}

.glass-switch__track {
  position: relative;
  width: 56px;
  height: 32px;
  border-radius: 16px;
  background:
    linear-gradient(
      160deg,
      rgba(180, 180, 190, 0.25) 0%,
      rgba(120, 120, 130, 0.18) 40%,
      rgba(90, 90, 100, 0.12) 100%
    );
  backdrop-filter: blur(24px) saturate(1.3);
  -webkit-backdrop-filter: blur(24px) saturate(1.3);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow:
    inset 0 2px 4px rgba(0, 0, 0, 0.12),
    inset 0 -1px 2px rgba(255, 255, 255, 0.08),
    0 1px 3px rgba(0, 0, 0, 0.08);
  transition:
    background 0.4s ease,
    border-color 0.4s ease,
    box-shadow 0.4s ease;
  overflow: hidden;
}

.glass-switch__track-glow {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: radial-gradient(
    ellipse at 30% 50%,
    rgba(255, 255, 255, 0.1) 0%,
    transparent 60%
  );
  pointer-events: none;
  transition: background 0.4s ease;
}

.glass-switch__track-reflection {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 50%;
  border-radius: 16px 16px 0 0;
  background: linear-gradient(
    to bottom,
    rgba(255, 255, 255, 0.12) 0%,
    transparent 100%
  );
  pointer-events: none;
}

.glass-switch--on .glass-switch__track {
  background:
    linear-gradient(
      160deg,
      rgba(52, 199, 89, 0.55) 0%,
      rgba(40, 180, 75, 0.45) 40%,
      rgba(30, 160, 65, 0.35) 100%
    );
  border-color: rgba(52, 199, 89, 0.35);
  box-shadow:
    inset 0 2px 4px rgba(0, 0, 0, 0.1),
    inset 0 -1px 2px rgba(255, 255, 255, 0.1),
    0 0 16px rgba(52, 199, 89, 0.2),
    0 0 40px rgba(52, 199, 89, 0.08);
}

.glass-switch--on .glass-switch__track-glow {
  background: radial-gradient(
    ellipse at 70% 50%,
    rgba(255, 255, 255, 0.15) 0%,
    transparent 60%
  );
}

.glass-switch__thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 28px;
  height: 28px;
  z-index: 2;
  will-change: transform;
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.glass-switch--on .glass-switch__thumb {
  transform: translateX(24px);
}

.glass-switch__thumb-body {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  position: relative;
  background:
    radial-gradient(
      circle at 35% 30%,
      rgba(255, 255, 255, 0.95) 0%,
      rgba(240, 240, 245, 0.85) 20%,
      rgba(220, 222, 230, 0.75) 50%,
      rgba(200, 205, 215, 0.65) 100%
    );
  box-shadow:
    0 2px 8px rgba(0, 0, 0, 0.2),
    0 1px 3px rgba(0, 0, 0, 0.12),
    inset 0 1px 2px rgba(255, 255, 255, 0.9),
    inset 0 -1px 2px rgba(0, 0, 0, 0.05);
  transition: box-shadow 0.4s ease;
}

.glass-switch__thumb-body::before {
  content: '';
  position: absolute;
  top: 3px;
  left: 4px;
  width: 11px;
  height: 7px;
  border-radius: 50%;
  background: radial-gradient(
    ellipse,
    rgba(255, 255, 255, 0.85) 0%,
    rgba(255, 255, 255, 0.3) 60%,
    transparent 100%
  );
  transform: rotate(-20deg);
  pointer-events: none;
}

.glass-switch__thumb-body::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.35);
  pointer-events: none;
}

.glass-switch--on .glass-switch__thumb-body {
  box-shadow:
    0 2px 8px rgba(0, 0, 0, 0.2),
    0 1px 3px rgba(0, 0, 0, 0.12),
    0 0 12px rgba(52, 199, 89, 0.15),
    inset 0 1px 2px rgba(255, 255, 255, 0.9),
    inset 0 -1px 2px rgba(0, 0, 0, 0.05);
}

.glass-switch__trail {
  position: absolute;
  top: 50%;
  height: 18px;
  width: 18px;
  border-radius: 50%;
  transform: translate(0, -50%);
  background: rgba(52, 199, 89, 0.25);
  pointer-events: none;
  opacity: 0;
  transition: none;
}

.glass-switch__thumb {
  animation-duration: 0.4s;
  animation-timing-function: cubic-bezier(0.34, 1.56, 0.64, 1);
  animation-fill-mode: forwards;
}
</style>
