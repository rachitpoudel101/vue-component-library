<script setup lang="ts">
import type { ErrorLayoutProps } from '@/types'

withDefaults(defineProps<ErrorLayoutProps>(), {
  code: '404',
  title: 'Page Not Found',
  description: 'Sorry, the page you are looking for does not exist or has been moved.',
  showHomeButton: true,
  homeButtonText: 'Go Home',
  homeRoute: '/'
})
</script>

<template>
  <div class="vl-error-layout">
    <div class="vl-error-layout__container">
      <!-- Error Code -->
      <div class="vl-error-layout__code">
        <slot name="code">{{ code }}</slot>
      </div>

      <!-- Title -->
      <h1 class="vl-error-layout__title">
        <slot name="title">{{ title }}</slot>
      </h1>

      <!-- Description -->
      <p v-if="description" class="vl-error-layout__description">
        <slot name="description">{{ description }}</slot>
      </p>

      <!-- Actions -->
      <div class="vl-error-layout__actions">
        <slot name="actions">
          <router-link 
            v-if="showHomeButton"
            :to="homeRoute"
            class="vl-error-layout__button"
          >
            {{ homeButtonText }}
          </router-link>
        </slot>
      </div>

      <!-- Extra slot for custom content -->
      <div v-if="$slots.default" class="vl-error-layout__extra">
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
.vl-error-layout {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background-color: var(--vl-error-bg);
}

.vl-error-layout__container {
  text-align: center;
  max-width: 500px;
}

.vl-error-layout__code {
  font-size: var(--vl-error-code-size);
  font-weight: 700;
  color: var(--vl-error-code-color);
  line-height: 1;
  margin-bottom: 1rem;
}

.vl-error-layout__title {
  font-size: var(--vl-error-title-size);
  font-weight: 600;
  color: var(--vl-error-title-color);
  margin: 0 0 0.75rem;
}

.vl-error-layout__description {
  color: var(--vl-text-secondary);
  font-size: 1rem;
  margin: 0 0 2rem;
  line-height: 1.6;
}

.vl-error-layout__actions {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

.vl-error-layout__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1.5rem;
  background-color: var(--vl-color-primary);
  color: var(--vl-color-white);
  font-weight: 500;
  font-size: 0.875rem;
  border-radius: var(--vl-radius-md);
  text-decoration: none;
  transition: background-color var(--vl-transition-fast);
}

.vl-error-layout__button:hover {
  background-color: var(--vl-color-primary-hover);
}

.vl-error-layout__extra {
  margin-top: 2rem;
}
</style>
