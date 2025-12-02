<script setup lang="ts">
import { computed } from 'vue'
import type { ContentProps } from '@/types'

const props = withDefaults(defineProps<ContentProps>(), {
  padded: true,
  maxWidth: undefined,
  centered: false
})

const contentStyles = computed(() => ({
  '--content-max-width': props.maxWidth || undefined
}))

const contentClasses = computed(() => [
  'vl-content',
  {
    'vl-content--padded': props.padded,
    'vl-content--centered': props.centered,
    'vl-content--max-width': !!props.maxWidth
  }
])
</script>

<template>
  <main 
    :class="contentClasses"
    :style="contentStyles"
  >
    <slot />
  </main>
</template>

<style scoped>
.vl-content {
  flex: 1;
  min-height: 0;
  background-color: var(--vl-content-bg);
}

.vl-content--padded {
  padding: var(--vl-content-padding);
}

.vl-content--max-width {
  max-width: var(--content-max-width, var(--vl-content-max-width));
}

.vl-content--centered {
  margin-left: auto;
  margin-right: auto;
}
</style>
