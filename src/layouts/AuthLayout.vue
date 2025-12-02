<script setup lang="ts">
import { computed, useSlots } from 'vue'
import type { AuthLayoutProps } from '@/types'
import { AppLogo } from '@/components/AppLogo'

const props = withDefaults(defineProps<AuthLayoutProps>(), {
  maxWidth: '400px',
  showLogo: true,
  backgroundVariant: 'default'
})

const slots = useSlots()

const layoutClasses = computed(() => [
  'vl-auth-layout',
  `vl-auth-layout--bg-${props.backgroundVariant}`
])

const cardStyles = computed(() => ({
  '--auth-card-max-width': props.maxWidth
}))
</script>

<template>
  <div :class="layoutClasses">
    <div class="vl-auth-layout__container">
      <!-- Logo -->
      <div v-if="showLogo" class="vl-auth-layout__logo">
        <slot name="logo">
          <AppLogo height="48px" />
        </slot>
      </div>

      <!-- Card -->
      <div 
        class="vl-auth-layout__card"
        :style="cardStyles"
      >
        <slot />
      </div>

      <!-- Footer -->
      <div v-if="slots.footer" class="vl-auth-layout__footer">
        <slot name="footer" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.vl-auth-layout {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background-color: var(--vl-auth-bg);
}

/* Background variants */
.vl-auth-layout--bg-gradient {
  background: linear-gradient(
    135deg,
    var(--vl-color-primary-light) 0%,
    var(--vl-auth-bg) 50%,
    var(--vl-color-primary-light) 100%
  );
}

.vl-auth-layout--bg-pattern {
  background-color: var(--vl-auth-bg);
  background-image: 
    radial-gradient(var(--vl-color-gray-200) 1px, transparent 1px);
  background-size: 20px 20px;
}

[data-theme="dark"] .vl-auth-layout--bg-pattern,
.dark .vl-auth-layout--bg-pattern {
  background-image: 
    radial-gradient(var(--vl-color-gray-800) 1px, transparent 1px);
}

.vl-auth-layout__container {
  width: 100%;
  max-width: var(--auth-card-max-width, var(--vl-auth-card-max-width));
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
}

.vl-auth-layout__logo {
  display: flex;
  justify-content: center;
}

.vl-auth-layout__card {
  width: 100%;
  max-width: var(--auth-card-max-width, var(--vl-auth-card-max-width));
  background-color: var(--vl-auth-card-bg);
  border-radius: var(--vl-auth-card-radius);
  box-shadow: var(--vl-auth-card-shadow);
  padding: var(--vl-auth-card-padding);
}

.vl-auth-layout__footer {
  text-align: center;
  color: var(--vl-text-secondary);
  font-size: 0.875rem;
}

.vl-auth-layout__footer a {
  color: var(--vl-color-primary);
  text-decoration: none;
}

.vl-auth-layout__footer a:hover {
  text-decoration: underline;
}
</style>
