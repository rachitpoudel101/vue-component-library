<script setup lang="ts">
import { AppBreadcrumbs } from '../../src'
import type { BreadcrumbItem } from '../../src/types'

const breadcrumbs: BreadcrumbItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Dashboard', current: true }
]
</script>

<template>
  <div>
    <AppBreadcrumbs :items="breadcrumbs" />
    
    <h1 style="margin: 1.5rem 0 1rem; font-size: 1.5rem; font-weight: 600;">
      Dashboard
    </h1>
    
    <p style="color: var(--vl-text-secondary); margin-bottom: 2rem;">
      Welcome to the dashboard. This page uses the DashboardLayout.
    </p>

    <!-- Stats Cards -->
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 2rem;">
      <div style="background: var(--vl-bg-elevated); padding: 1.5rem; border-radius: var(--vl-radius-lg); border: 1px solid var(--vl-border-color);">
        <div style="font-size: 0.875rem; color: var(--vl-text-secondary);">Total Users</div>
        <div style="font-size: 2rem; font-weight: 700; color: var(--vl-text-primary);">1,234</div>
      </div>
      <div style="background: var(--vl-bg-elevated); padding: 1.5rem; border-radius: var(--vl-radius-lg); border: 1px solid var(--vl-border-color);">
        <div style="font-size: 0.875rem; color: var(--vl-text-secondary);">Active Sessions</div>
        <div style="font-size: 2rem; font-weight: 700; color: var(--vl-text-primary);">89</div>
      </div>
      <div style="background: var(--vl-bg-elevated); padding: 1.5rem; border-radius: var(--vl-radius-lg); border: 1px solid var(--vl-border-color);">
        <div style="font-size: 0.875rem; color: var(--vl-text-secondary);">Revenue</div>
        <div style="font-size: 2rem; font-weight: 700; color: var(--vl-text-primary);">$12.5k</div>
      </div>
      <div style="background: var(--vl-bg-elevated); padding: 1.5rem; border-radius: var(--vl-radius-lg); border: 1px solid var(--vl-border-color);">
        <div style="font-size: 0.875rem; color: var(--vl-text-secondary);">Growth</div>
        <div style="font-size: 2rem; font-weight: 700; color: var(--vl-color-success);">+24%</div>
      </div>
    </div>

    <!-- Recent Activity -->
    <div style="background: var(--vl-bg-elevated); padding: 1.5rem; border-radius: var(--vl-radius-lg); border: 1px solid var(--vl-border-color);">
      <h2 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 1rem;">Recent Activity</h2>
      <div style="display: flex; flex-direction: column; gap: 0.75rem;">
        <div style="display: flex; justify-content: space-between; padding: 0.75rem; background: var(--vl-bg-hover); border-radius: var(--vl-radius-md);">
          <span>User registration</span>
          <span style="color: var(--vl-text-muted);">2 min ago</span>
        </div>
        <div style="display: flex; justify-content: space-between; padding: 0.75rem; background: var(--vl-bg-hover); border-radius: var(--vl-radius-md);">
          <span>New order placed</span>
          <span style="color: var(--vl-text-muted);">15 min ago</span>
        </div>
        <div style="display: flex; justify-content: space-between; padding: 0.75rem; background: var(--vl-bg-hover); border-radius: var(--vl-radius-md);">
          <span>Payment received</span>
          <span style="color: var(--vl-text-muted);">1 hour ago</span>
        </div>
      </div>
    </div>
  </div>
</template>
