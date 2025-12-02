<script setup lang="ts">
/**
 * BlankLayout - Minimal wrapper with no chrome
 * Use for print views, embeds, iframes, or full-screen experiences
 */
</script>

<template>
  <div class="vl-blank-layout">
    <slot />
  </div>
</template>

<style scoped>
.vl-blank-layout {
  min-height: 100vh;
  background-color: var(--vl-bg-body);
}
</style>
