<template>
  <div class="glass-form-field">
    <label v-if="label" class="glass-form-field__label">{{ label }}</label>
    <slot />
    <p v-if="error" class="glass-form-field__error">{{ error }}</p>
    <p v-else-if="hint" class="glass-form-field__hint">{{ hint }}</p>
  </div>
</template>

<script setup>
defineProps({
  label: { type: String, default: '' },
  error: { type: String, default: '' },
  hint: { type: String, default: '' },
})
</script>

<style scoped>
.glass-form-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.glass-form-field__label {
  font-size: 13px;
  font-weight: 600;
  color: var(--glass-text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.02em;
}
.glass-form-field__error {
  font-size: 12px;
  color: var(--glass-danger);
  margin: 0;
}
.glass-form-field__hint {
  font-size: 12px;
  color: var(--glass-text-secondary);
  margin: 0;
}
</style>
