<script setup lang="ts">
import { computed, type Component } from 'vue'
import type { BreadcrumbsProps } from '@/types'

withDefaults(defineProps<BreadcrumbsProps>(), {
  items: () => [],
  separator: '/',
  homeIcon: undefined,
  autoGenerate: false
})

// Check if icon is a component
function isIconComponent(icon: string | Component | undefined): boolean {
  return !!icon && typeof icon !== 'string'
}

const breadcrumbClasses = computed(() => [
  'vl-breadcrumbs'
])
</script>

<template>
  <nav :class="breadcrumbClasses" aria-label="Breadcrumb">
    <ol class="vl-breadcrumbs__list">
      <li 
        v-for="(item, index) in items" 
        :key="index"
        class="vl-breadcrumbs__item"
      >
        <!-- Separator (not for first item) -->
        <span 
          v-if="index > 0" 
          class="vl-breadcrumbs__separator"
          aria-hidden="true"
        >
          {{ separator }}
        </span>

        <!-- Link or current -->
        <component
          :is="item.to && !item.current ? 'router-link' : 'span'"
          :to="item.to && !item.current ? item.to : undefined"
          :class="[
            'vl-breadcrumbs__link',
            { 'vl-breadcrumbs__link--current': item.current }
          ]"
          :aria-current="item.current ? 'page' : undefined"
        >
          <!-- Icon -->
          <span v-if="item.icon" class="vl-breadcrumbs__icon">
            <component v-if="isIconComponent(item.icon)" :is="item.icon" />
            <span v-else>{{ item.icon }}</span>
          </span>

          <!-- Label -->
          <span class="vl-breadcrumbs__label">{{ item.label }}</span>
        </component>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.vl-breadcrumbs {
  font-size: 0.875rem;
}

.vl-breadcrumbs__list {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.25rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.vl-breadcrumbs__item {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.vl-breadcrumbs__separator {
  color: var(--vl-text-muted);
  margin: 0 0.25rem;
}

.vl-breadcrumbs__link {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  color: var(--vl-text-secondary);
  text-decoration: none;
  transition: color var(--vl-transition-fast);
}

.vl-breadcrumbs__link:hover:not(.vl-breadcrumbs__link--current) {
  color: var(--vl-color-primary);
}

.vl-breadcrumbs__link--current {
  color: var(--vl-text-primary);
  font-weight: 500;
  pointer-events: none;
}

.vl-breadcrumbs__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1rem;
  height: 1rem;
}

.vl-breadcrumbs__label {
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
