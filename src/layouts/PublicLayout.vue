<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import type { PublicLayoutProps } from '@/types'
import { AppNavbar } from '@/components/AppNavbar'
import { AppContent } from '@/components/AppContent'
import { AppFooter } from '@/components/AppFooter'

const props = withDefaults(defineProps<PublicLayoutProps>(), {
  transparentNavbar: false,
  fixedNavbar: true,
  showFooter: true
})

// Track scroll position for transparent navbar effect
const isScrolled = ref(false)

function handleScroll() {
  isScrolled.value = window.scrollY > 50
}

onMounted(() => {
  if (props.transparentNavbar) {
    window.addEventListener('scroll', handleScroll)
    handleScroll()
  }
})

onUnmounted(() => {
  if (props.transparentNavbar) {
    window.removeEventListener('scroll', handleScroll)
  }
})

const navbarTransparent = computed(() => 
  props.transparentNavbar && !isScrolled.value
)

const layoutClasses = computed(() => [
  'vl-public-layout',
  {
    'vl-public-layout--fixed-navbar': props.fixedNavbar
  }
])
</script>

<template>
  <div :class="layoutClasses">
    <!-- Navbar -->
    <AppNavbar
      :fixed="fixedNavbar"
      :transparent="navbarTransparent"
      :shadow="!navbarTransparent"
      class="vl-public-layout__navbar"
    >
      <template #left>
        <slot name="navbar-left" />
      </template>

      <template #center>
        <slot name="navbar-center" />
      </template>

      <template #right>
        <slot name="navbar-right" />
      </template>
    </AppNavbar>

    <!-- Main Content -->
    <AppContent 
      :padded="false"
      class="vl-public-layout__content"
    >
      <slot />
    </AppContent>

    <!-- Footer -->
    <AppFooter 
      v-if="showFooter"
      class="vl-public-layout__footer"
    >
      <template #left>
        <slot name="footer-left" />
      </template>
      <template #center>
        <slot name="footer-center" />
      </template>
      <template #right>
        <slot name="footer-right" />
      </template>
      <template #default>
        <slot name="footer" />
      </template>
    </AppFooter>
  </div>
</template>

<style scoped>
.vl-public-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--vl-bg-body);
}

.vl-public-layout--fixed-navbar {
  padding-top: var(--vl-navbar-height);
}

.vl-public-layout__navbar {
  transition: background-color var(--vl-transition-normal),
              box-shadow var(--vl-transition-normal);
}

.vl-public-layout__content {
  flex: 1;
}

.vl-public-layout__footer {
  flex-shrink: 0;
}
</style>
