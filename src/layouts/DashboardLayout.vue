<script setup lang="ts">
import { computed } from 'vue'
import type { DashboardLayoutProps } from '@/types'
import { useSidebar, useBreakpoints } from '@/composables'
import { AppNavbar } from '@/components/AppNavbar'
import { AppSidebar } from '@/components/AppSidebar'
import { AppContent } from '@/components/AppContent'
import { AppFooter } from '@/components/AppFooter'

const props = withDefaults(defineProps<DashboardLayoutProps>(), {
  sidebarCollapsed: false,
  sidebarPosition: 'left',
  fixedNavbar: true,
  fixedSidebar: true,
  showFooter: true,
  sidebarItems: () => []
})

const { isCollapsed, toggle } = useSidebar()
const { isMobile } = useBreakpoints()

// Compute whether sidebar should appear collapsed
const sidebarCollapsedState = computed(() => 
  props.sidebarCollapsed || isCollapsed.value
)

// Layout classes
const layoutClasses = computed(() => [
  'vl-dashboard-layout',
  {
    'vl-dashboard-layout--sidebar-collapsed': sidebarCollapsedState.value,
    'vl-dashboard-layout--sidebar-right': props.sidebarPosition === 'right',
    'vl-dashboard-layout--mobile': isMobile.value
  }
])

// Content area classes
const mainClasses = computed(() => [
  'vl-dashboard-layout__main',
  {
    'vl-dashboard-layout__main--with-footer': props.showFooter
  }
])
</script>

<template>
  <div :class="layoutClasses">
    <!-- Navbar -->
    <AppNavbar
      :fixed="fixedNavbar"
      class="vl-dashboard-layout__navbar"
    >
      <template #left>
        <!-- Menu toggle button -->
        <button 
          type="button"
          class="vl-dashboard-layout__menu-toggle"
          aria-label="Toggle sidebar"
          @click="toggle"
        >
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              d="M3 12H21M3 6H21M3 18H21" 
              stroke="currentColor" 
              stroke-width="2" 
              stroke-linecap="round" 
              stroke-linejoin="round"
            />
          </svg>
        </button>
        <slot name="navbar-left" />
      </template>

      <template #center>
        <slot name="navbar-center" />
      </template>

      <template #right>
        <slot name="navbar-right" />
      </template>
    </AppNavbar>

    <!-- Sidebar -->
    <AppSidebar
      :collapsed="sidebarCollapsedState"
      :items="sidebarItems"
      :fixed="fixedSidebar"
      class="vl-dashboard-layout__sidebar"
    >
      <template #header>
        <slot name="sidebar-header" :collapsed="sidebarCollapsedState" />
      </template>

      <template #default="{ collapsed }">
        <slot name="sidebar" :collapsed="collapsed">
          <!-- Uses sidebarItems prop if no slot content -->
        </slot>
      </template>

      <template #footer>
        <slot name="sidebar-footer" :collapsed="sidebarCollapsedState" />
      </template>
    </AppSidebar>

    <!-- Main Content Area -->
    <div :class="mainClasses">
      <AppContent class="vl-dashboard-layout__content">
        <slot />
      </AppContent>

      <!-- Footer -->
      <AppFooter 
        v-if="showFooter"
        class="vl-dashboard-layout__footer"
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
  </div>
</template>

<style scoped>
.vl-dashboard-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--vl-bg-body);
}

.vl-dashboard-layout__navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: var(--vl-navbar-z-index);
}

.vl-dashboard-layout__sidebar {
  position: fixed;
  top: var(--vl-navbar-height);
  left: 0;
  bottom: 0;
  z-index: var(--vl-sidebar-z-index);
}

.vl-dashboard-layout--sidebar-right .vl-dashboard-layout__sidebar {
  left: auto;
  right: 0;
  border-right: none;
  border-left: 1px solid var(--vl-sidebar-border-color);
}

.vl-dashboard-layout__main {
  flex: 1;
  display: flex;
  flex-direction: column;
  margin-top: var(--vl-navbar-height);
  margin-left: var(--vl-sidebar-width);
  min-height: calc(100vh - var(--vl-navbar-height));
  transition: margin-left var(--vl-sidebar-transition);
}

.vl-dashboard-layout--sidebar-right .vl-dashboard-layout__main {
  margin-left: 0;
  margin-right: var(--vl-sidebar-width);
}

.vl-dashboard-layout--sidebar-collapsed .vl-dashboard-layout__main {
  margin-left: var(--vl-sidebar-collapsed-width);
}

.vl-dashboard-layout--sidebar-right.vl-dashboard-layout--sidebar-collapsed .vl-dashboard-layout__main {
  margin-left: 0;
  margin-right: var(--vl-sidebar-collapsed-width);
}

.vl-dashboard-layout__content {
  flex: 1;
}

.vl-dashboard-layout__footer {
  flex-shrink: 0;
}

/* Mobile styles */
.vl-dashboard-layout--mobile .vl-dashboard-layout__main {
  margin-left: 0;
  margin-right: 0;
}

.vl-dashboard-layout__menu-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--vl-radius-md);
  color: var(--vl-text-secondary);
  transition: background-color var(--vl-transition-fast),
              color var(--vl-transition-fast);
}

.vl-dashboard-layout__menu-toggle:hover {
  background-color: var(--vl-bg-hover);
  color: var(--vl-text-primary);
}
</style>
