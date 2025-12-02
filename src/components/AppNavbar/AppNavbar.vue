<script setup lang="ts">
import { computed, useSlots } from 'vue'
import type { NavbarProps } from '@/types'

const props = withDefaults(defineProps<NavbarProps>(), {
  height: undefined,
  fixed: true,
  bordered: true,
  shadow: false,
  transparent: false
})

const slots = useSlots()

const navbarStyles = computed(() => ({
  '--navbar-height': props.height || undefined
}))

const navbarClasses = computed(() => [
  'vl-navbar',
  {
    'vl-navbar--fixed': props.fixed,
    'vl-navbar--bordered': props.bordered,
    'vl-navbar--shadow': props.shadow,
    'vl-navbar--transparent': props.transparent
  }
])
</script>

<template>
  <header 
    :class="navbarClasses"
    :style="navbarStyles"
  >
    <div class="vl-navbar__container">
      <!-- Left Section -->
      <div v-if="slots.left" class="vl-navbar__left">
        <slot name="left" />
      </div>

      <!-- Center Section -->
      <div v-if="slots.center || slots.default" class="vl-navbar__center">
        <slot name="center">
          <slot />
        </slot>
      </div>

      <!-- Right Section -->
      <div v-if="slots.right" class="vl-navbar__right">
        <slot name="right" />
      </div>
    </div>
  </header>
</template>

<style scoped>
.vl-navbar {
  height: var(--navbar-height, var(--vl-navbar-height));
  background-color: var(--vl-navbar-bg);
  display: flex;
  align-items: center;
  padding: 0 var(--vl-navbar-padding-x);
  transition: background-color var(--vl-transition-normal), 
              box-shadow var(--vl-transition-normal),
              border-color var(--vl-transition-normal);
}

.vl-navbar--fixed {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: var(--vl-navbar-z-index);
}

.vl-navbar--bordered {
  border-bottom: 1px solid var(--vl-navbar-border-color);
}

.vl-navbar--shadow {
  box-shadow: var(--vl-navbar-shadow);
}

.vl-navbar--transparent {
  background-color: transparent;
  border-color: transparent;
}

.vl-navbar__container {
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;
  gap: 1rem;
}

.vl-navbar__left {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-shrink: 0;
}

.vl-navbar__center {
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
}

.vl-navbar__right {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-shrink: 0;
  margin-left: auto;
}
</style>
