<script setup lang="ts">
import { computed, useSlots } from 'vue'
import type { FooterProps } from '@/types'

const props = withDefaults(defineProps<FooterProps>(), {
  height: undefined,
  fixed: false,
  bordered: true
})

const slots = useSlots()

const footerStyles = computed(() => ({
  '--footer-height': props.height || undefined
}))

const footerClasses = computed(() => [
  'vl-footer',
  {
    'vl-footer--fixed': props.fixed,
    'vl-footer--bordered': props.bordered
  }
])

const hasMultipleSections = computed(() => 
  slots.left || slots.center || slots.right
)
</script>

<template>
  <footer 
    :class="footerClasses"
    :style="footerStyles"
  >
    <div class="vl-footer__container">
      <!-- Multi-section layout -->
      <template v-if="hasMultipleSections">
        <div v-if="slots.left" class="vl-footer__left">
          <slot name="left" />
        </div>
        <div v-if="slots.center" class="vl-footer__center">
          <slot name="center" />
        </div>
        <div v-if="slots.right" class="vl-footer__right">
          <slot name="right" />
        </div>
      </template>

      <!-- Default slot (full width) -->
      <template v-else>
        <slot />
      </template>
    </div>
  </footer>
</template>

<style scoped>
.vl-footer {
  height: var(--footer-height, var(--vl-footer-height));
  background-color: var(--vl-footer-bg);
  padding: 0 var(--vl-footer-padding-x);
  display: flex;
  align-items: center;
  color: var(--vl-footer-text-color);
  font-size: var(--vl-footer-font-size);
  flex-shrink: 0;
}

.vl-footer--bordered {
  border-top: 1px solid var(--vl-footer-border-color);
}

.vl-footer--fixed {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: calc(var(--vl-navbar-z-index) - 1);
}

.vl-footer__container {
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;
  gap: 1rem;
}

.vl-footer__left {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.vl-footer__center {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
}

.vl-footer__right {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-left: auto;
}
</style>
