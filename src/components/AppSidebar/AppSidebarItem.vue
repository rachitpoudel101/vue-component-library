<script setup lang="ts">
import { computed, type Component } from 'vue'
import type { RouteLocationRaw } from 'vue-router'

export interface AppSidebarItemProps {
  /** Route destination */
  to?: RouteLocationRaw
  /** External link */
  href?: string
  /** Icon name, class, or component */
  icon?: string | Component
  /** Item label */
  label: string
  /** Badge content */
  badge?: string | number
  /** Badge variant */
  badgeVariant?: 'primary' | 'success' | 'warning' | 'error' | 'info'
  /** Whether item is disabled */
  disabled?: boolean
  /** Whether sidebar is collapsed (passed from parent) */
  collapsed?: boolean
  /** Force active state */
  active?: boolean
}

const props = withDefaults(defineProps<AppSidebarItemProps>(), {
  to: undefined,
  href: undefined,
  icon: undefined,
  badge: undefined,
  badgeVariant: 'primary',
  disabled: false,
  collapsed: false,
  active: false
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

// Determine which element to render
const componentTag = computed(() => {
  if (props.to) return 'router-link'
  if (props.href) return 'a'
  return 'button'
})

const componentProps = computed(() => {
  if (props.to) {
    return { to: props.to }
  }
  if (props.href) {
    return { 
      href: props.href,
      target: '_blank',
      rel: 'noopener noreferrer'
    }
  }
  return { type: 'button' as const }
})

const itemClasses = computed(() => [
  'vl-sidebar-item',
  `vl-sidebar-item--${props.badgeVariant}`,
  {
    'vl-sidebar-item--disabled': props.disabled,
    'vl-sidebar-item--collapsed': props.collapsed,
    'vl-sidebar-item--active': props.active
  }
])

function handleClick(event: MouseEvent) {
  if (props.disabled) {
    event.preventDefault()
    return
  }
  emit('click', event)
}

// Check if icon is a component
const isIconComponent = computed(() => 
  props.icon && typeof props.icon !== 'string'
)
</script>

<template>
  <component
    :is="componentTag"
    v-bind="componentProps"
    :class="itemClasses"
    :disabled="disabled"
    @click="handleClick"
  >
    <!-- Icon -->
    <span v-if="icon" class="vl-sidebar-item__icon">
      <component v-if="isIconComponent" :is="icon" />
      <span v-else class="vl-sidebar-item__icon-text">{{ icon }}</span>
    </span>

    <!-- Label -->
    <span class="vl-sidebar-item__label">{{ label }}</span>

    <!-- Badge -->
    <span v-if="badge !== undefined" class="vl-sidebar-item__badge">
      {{ badge }}
    </span>
  </component>
</template>

<style scoped>
.vl-sidebar-item {
  display: flex;
  align-items: center;
  gap: var(--vl-sidebar-item-gap);
  height: var(--vl-sidebar-item-height);
  padding: var(--vl-sidebar-item-padding);
  border-radius: var(--vl-sidebar-item-radius);
  color: var(--vl-sidebar-item-color);
  font-size: var(--vl-sidebar-item-font-size);
  font-weight: var(--vl-sidebar-item-font-weight);
  text-decoration: none;
  cursor: pointer;
  transition: background-color var(--vl-transition-fast),
              color var(--vl-transition-fast);
  width: 100%;
  text-align: left;
  border: none;
  background: none;
  white-space: nowrap;
  overflow: hidden;
}

.vl-sidebar-item:hover:not(.vl-sidebar-item--disabled) {
  background-color: var(--vl-sidebar-item-hover-bg);
  color: var(--vl-sidebar-item-hover-color);
}

.vl-sidebar-item--active,
.vl-sidebar-item.router-link-active {
  background-color: var(--vl-sidebar-item-active-bg);
  color: var(--vl-sidebar-item-active-color);
}

.vl-sidebar-item--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.vl-sidebar-item__icon {
  flex-shrink: 0;
  width: 1.25rem;
  height: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.vl-sidebar-item__icon-text {
  font-size: 1rem;
}

.vl-sidebar-item__label {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: opacity var(--vl-transition-fast);
}

.vl-sidebar-item--collapsed .vl-sidebar-item__label {
  opacity: 0;
  width: 0;
}

.vl-sidebar-item__badge {
  flex-shrink: 0;
  padding: 0.125rem 0.5rem;
  border-radius: var(--vl-radius-full);
  font-size: 0.75rem;
  font-weight: 600;
  background-color: var(--vl-color-primary);
  color: var(--vl-color-white);
}

.vl-sidebar-item--collapsed .vl-sidebar-item__badge {
  display: none;
}

/* Badge variants */
.vl-sidebar-item--success .vl-sidebar-item__badge {
  background-color: var(--vl-color-success);
}

.vl-sidebar-item--warning .vl-sidebar-item__badge {
  background-color: var(--vl-color-warning);
}

.vl-sidebar-item--error .vl-sidebar-item__badge {
  background-color: var(--vl-color-error);
}

.vl-sidebar-item--info .vl-sidebar-item__badge {
  background-color: var(--vl-color-info);
}
</style>
