<script setup lang="ts">
import { computed, useSlots } from 'vue'
import type { SidebarProps, SidebarItem } from '@/types'
import { useSidebar, useBreakpoints } from '@/composables'
import AppSidebarItem from './AppSidebarItem.vue'
import AppSidebarGroup from './AppSidebarGroup.vue'

const props = withDefaults(defineProps<SidebarProps>(), {
  collapsed: undefined,
  width: undefined,
  collapsedWidth: undefined,
  rail: false,
  items: () => [],
  fixed: true
})

defineEmits<{
  'update:collapsed': [value: boolean]
}>()

const slots = useSlots()
const { isCollapsed, isOpen, shouldShowOverlay, close } = useSidebar()
const { isMobile } = useBreakpoints()

// Use prop if provided, otherwise use global state
const sidebarCollapsed = computed(() => 
  props.collapsed !== undefined ? props.collapsed : isCollapsed.value
)

const sidebarStyles = computed(() => ({
  '--sidebar-width': props.width || undefined,
  '--sidebar-collapsed-width': props.collapsedWidth || undefined
}))

const sidebarClasses = computed(() => [
  'vl-sidebar',
  'vl-scrollbar',
  {
    'vl-sidebar--collapsed': sidebarCollapsed.value,
    'vl-sidebar--rail': props.rail,
    'vl-sidebar--fixed': props.fixed,
    'vl-sidebar--mobile': isMobile.value,
    'vl-sidebar--open': isOpen.value
  }
])

function handleOverlayClick() {
  close()
}

// Check if item has children (is a group)
function isGroup(item: SidebarItem): boolean {
  return Array.isArray(item.children) && item.children.length > 0
}
</script>

<template>
  <!-- Mobile Overlay -->
  <Transition name="vl-fade">
    <div 
      v-if="shouldShowOverlay"
      class="vl-sidebar-overlay"
      @click="handleOverlayClick"
    />
  </Transition>

  <!-- Sidebar -->
  <aside 
    :class="sidebarClasses"
    :style="sidebarStyles"
  >
    <!-- Header Slot -->
    <div v-if="slots.header" class="vl-sidebar__header">
      <slot name="header" :collapsed="sidebarCollapsed" />
    </div>

    <!-- Navigation Content -->
    <nav class="vl-sidebar__nav">
      <!-- Slot-based content -->
      <slot :collapsed="sidebarCollapsed">
        <!-- Items array-based rendering -->
        <template v-if="items && items.length">
          <template v-for="item in items" :key="item.key || item.label">
            <AppSidebarGroup
              v-if="isGroup(item)"
              :label="item.label"
              :icon="item.icon"
              :children="item.children"
              :collapsed="sidebarCollapsed"
            />
            <AppSidebarItem
              v-else
              :to="item.to"
              :href="item.href"
              :icon="item.icon"
              :label="item.label"
              :badge="item.badge"
              :badge-variant="item.badgeVariant"
              :disabled="item.disabled"
              :collapsed="sidebarCollapsed"
              @click="item.onClick"
            />
          </template>
        </template>
      </slot>
    </nav>

    <!-- Footer Slot -->
    <div v-if="slots.footer" class="vl-sidebar__footer">
      <slot name="footer" :collapsed="sidebarCollapsed" />
    </div>
  </aside>
</template>

<style scoped>
.vl-sidebar {
  width: var(--vl-sidebar-width);
  height: 100%;
  background-color: var(--vl-sidebar-bg);
  border-right: 1px solid var(--vl-sidebar-border-color);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overflow-x: hidden;
  transition: width var(--vl-sidebar-transition),
              transform var(--vl-sidebar-transition);
}

.vl-sidebar--collapsed {
  width: var(--vl-sidebar-collapsed-width);
}

.vl-sidebar--fixed {
  position: fixed;
  top: var(--vl-navbar-height);
  left: 0;
  bottom: 0;
  z-index: var(--vl-sidebar-z-index);
}

/* Mobile styles */
.vl-sidebar--mobile {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: var(--vl-sidebar-width);
  transform: translateX(-100%);
  z-index: calc(var(--vl-navbar-z-index) + 10);
}

.vl-sidebar--mobile.vl-sidebar--open {
  transform: translateX(0);
}

/* Rail mode */
.vl-sidebar--rail {
  width: var(--vl-sidebar-collapsed-width);
}

.vl-sidebar--rail:hover {
  width: var(--vl-sidebar-width);
}

.vl-sidebar__header {
  flex-shrink: 0;
  padding: var(--vl-sidebar-padding);
  border-bottom: 1px solid var(--vl-border-color-light);
}

.vl-sidebar__nav {
  flex: 1;
  padding: var(--vl-sidebar-padding);
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.vl-sidebar__footer {
  flex-shrink: 0;
  padding: var(--vl-sidebar-padding);
  border-top: 1px solid var(--vl-border-color-light);
  margin-top: auto;
}

/* Overlay */
.vl-sidebar-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: calc(var(--vl-navbar-z-index) + 5);
}

/* Transitions */
.vl-fade-enter-active,
.vl-fade-leave-active {
  transition: opacity var(--vl-transition-normal);
}

.vl-fade-enter-from,
.vl-fade-leave-to {
  opacity: 0;
}
</style>
