<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import type { SidebarItem } from '../src/types'
import {
  DashboardLayout,
  AuthLayout,
  PublicLayout,
  BlankLayout,
  ErrorLayout,
  useTheme
} from '../src'

const route = useRoute()
const { isDark, toggle: toggleTheme } = useTheme()

// Layout mapping
const layouts: Record<string, any> = {
  dashboard: DashboardLayout,
  auth: AuthLayout,
  public: PublicLayout,
  blank: BlankLayout,
  error: ErrorLayout
}

// Current layout based on route meta
const currentLayout = computed(() => {
  const layoutName = (route.meta.layout as string) || 'dashboard'
  return layouts[layoutName] || DashboardLayout
})

// Sidebar menu items
const sidebarItems: SidebarItem[] = [
  {
    to: '/dashboard',
    icon: '🏠',
    label: 'Dashboard'
  },
  {
    label: 'Management',
    icon: '📁',
    children: [
      {
        to: '/users',
        icon: '👥',
        label: 'Users',
        badge: 5
      },
      {
        to: '/settings',
        icon: '⚙️',
        label: 'Settings'
      }
    ]
  },
  {
    to: '/about',
    icon: 'ℹ️',
    label: 'About (Public)'
  },
  {
    to: '/login',
    icon: '🔐',
    label: 'Login (Auth)'
  }
]

// Check if current layout needs sidebar items
const showSidebarItems = computed(() => 
  route.meta.layout === 'dashboard' || !route.meta.layout
)
</script>

<template>
  <component 
    :is="currentLayout"
    :sidebar-items="showSidebarItems ? sidebarItems : undefined"
  >
    <!-- Navbar slots -->
    <template #navbar-left>
      <span style="font-weight: 600; font-size: 1.125rem;">
        Vue Layouts
      </span>
    </template>

    <template #navbar-right>
      <button 
        @click="toggleTheme"
        style="
          padding: 0.5rem;
          border-radius: 0.375rem;
          background: transparent;
          cursor: pointer;
        "
      >
        {{ isDark ? '☀️' : '🌙' }}
      </button>
    </template>

    <!-- Sidebar slots (for dashboard layout) -->
    <template #sidebar-header="{ collapsed }">
      <div style="padding: 0.5rem; text-align: center;">
        <span v-if="!collapsed" style="font-weight: 700;">📦 VL</span>
        <span v-else>📦</span>
      </div>
    </template>

    <template #sidebar-footer="{ collapsed }">
      <div style="padding: 0.5rem; text-align: center; font-size: 0.75rem; color: var(--vl-text-muted);">
        <span v-if="!collapsed">v0.1.0</span>
        <span v-else>v0.1</span>
      </div>
    </template>

    <!-- Footer slot -->
    <template #footer>
      <span>© 2025 Vue Layouts. All rights reserved.</span>
    </template>

    <!-- Main content -->
    <router-view />
  </component>
</template>
