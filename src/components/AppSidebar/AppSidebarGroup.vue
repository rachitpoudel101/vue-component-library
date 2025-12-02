<script setup lang="ts">
import { ref, computed, type Component } from 'vue'
import type { SidebarItem } from '@/types'
import AppSidebarItem from './AppSidebarItem.vue'

export interface AppSidebarGroupProps {
  /** Group label */
  label: string
  /** Group icon */
  icon?: string | Component
  /** Child items */
  children?: SidebarItem[]
  /** Initial expanded state */
  expanded?: boolean
  /** Whether sidebar is collapsed */
  collapsed?: boolean
}

const props = withDefaults(defineProps<AppSidebarGroupProps>(), {
  icon: undefined,
  children: () => [],
  expanded: false,
  collapsed: false
})

const isExpanded = ref(props.expanded)

function toggleExpanded() {
  if (!props.collapsed) {
    isExpanded.value = !isExpanded.value
  }
}

const groupClasses = computed(() => [
  'vl-sidebar-group',
  {
    'vl-sidebar-group--expanded': isExpanded.value,
    'vl-sidebar-group--collapsed': props.collapsed
  }
])

// Check if icon is a component
const isIconComponent = computed(() => 
  props.icon && typeof props.icon !== 'string'
)
</script>

<template>
  <div :class="groupClasses">
    <!-- Group Header -->
    <button 
      class="vl-sidebar-group__header"
      type="button"
      @click="toggleExpanded"
    >
      <!-- Icon -->
      <span v-if="icon" class="vl-sidebar-group__icon">
        <component v-if="isIconComponent" :is="icon" />
        <span v-else>{{ icon }}</span>
      </span>

      <!-- Label -->
      <span class="vl-sidebar-group__label">{{ label }}</span>

      <!-- Chevron -->
      <span class="vl-sidebar-group__chevron">
        <svg 
          width="16" 
          height="16" 
          viewBox="0 0 16 16" 
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            d="M6 4L10 8L6 12" 
            stroke="currentColor" 
            stroke-width="1.5" 
            stroke-linecap="round" 
            stroke-linejoin="round"
          />
        </svg>
      </span>
    </button>

    <!-- Group Content -->
    <Transition name="vl-expand">
      <div v-show="isExpanded && !collapsed" class="vl-sidebar-group__content">
        <slot>
          <AppSidebarItem
            v-for="child in children"
            :key="child.key || child.label"
            :to="child.to"
            :href="child.href"
            :icon="child.icon"
            :label="child.label"
            :badge="child.badge"
            :badge-variant="child.badgeVariant"
            :disabled="child.disabled"
            :collapsed="collapsed"
            @click="child.onClick"
          />
        </slot>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.vl-sidebar-group {
  display: flex;
  flex-direction: column;
}

.vl-sidebar-group__header {
  display: flex;
  align-items: center;
  gap: var(--vl-sidebar-item-gap);
  height: var(--vl-sidebar-item-height);
  padding: var(--vl-sidebar-item-padding);
  border-radius: var(--vl-sidebar-item-radius);
  color: var(--vl-sidebar-item-color);
  font-size: var(--vl-sidebar-item-font-size);
  font-weight: var(--vl-sidebar-item-font-weight);
  cursor: pointer;
  transition: background-color var(--vl-transition-fast),
              color var(--vl-transition-fast);
  width: 100%;
  text-align: left;
  border: none;
  background: none;
}

.vl-sidebar-group__header:hover {
  background-color: var(--vl-sidebar-item-hover-bg);
  color: var(--vl-sidebar-item-hover-color);
}

.vl-sidebar-group__icon {
  flex-shrink: 0;
  width: 1.25rem;
  height: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.vl-sidebar-group__label {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.vl-sidebar-group--collapsed .vl-sidebar-group__label {
  opacity: 0;
  width: 0;
}

.vl-sidebar-group__chevron {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform var(--vl-transition-fast);
}

.vl-sidebar-group--expanded .vl-sidebar-group__chevron {
  transform: rotate(90deg);
}

.vl-sidebar-group--collapsed .vl-sidebar-group__chevron {
  display: none;
}

.vl-sidebar-group__content {
  padding-left: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  overflow: hidden;
}

/* Expand transition */
.vl-expand-enter-active,
.vl-expand-leave-active {
  transition: all var(--vl-transition-normal);
  overflow: hidden;
}

.vl-expand-enter-from,
.vl-expand-leave-to {
  opacity: 0;
  max-height: 0;
}

.vl-expand-enter-to,
.vl-expand-leave-from {
  opacity: 1;
  max-height: 500px;
}
</style>
