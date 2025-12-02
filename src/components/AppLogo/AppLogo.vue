<script setup lang="ts">
import { computed } from 'vue'
import type { LogoProps } from '@/types'

const props = withDefaults(defineProps<LogoProps>(), {
  src: undefined,
  alt: 'Logo',
  collapsed: false,
  collapsedSrc: undefined,
  height: '32px'
})

const logoStyles = computed(() => ({
  '--logo-height': props.height
}))

const currentSrc = computed(() => {
  if (props.collapsed && props.collapsedSrc) {
    return props.collapsedSrc
  }
  return props.src
})

const logoClasses = computed(() => [
  'vl-logo',
  {
    'vl-logo--collapsed': props.collapsed
  }
])
</script>

<template>
  <div :class="logoClasses" :style="logoStyles">
    <img 
      v-if="currentSrc"
      :src="currentSrc" 
      :alt="alt"
      class="vl-logo__image"
    />
    <slot v-else />
  </div>
</template>

<style scoped>
.vl-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  height: var(--logo-height);
  transition: all var(--vl-transition-normal);
}

.vl-logo__image {
  height: 100%;
  width: auto;
  object-fit: contain;
}
</style>
