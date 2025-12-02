<script setup lang="ts">
import { AppBreadcrumbs } from '../../src'
import type { BreadcrumbItem } from '../../src/types'

const breadcrumbs: BreadcrumbItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Management', to: '/users' },
  { label: 'Users', current: true }
]
</script>

<template>
  <div>
    <AppBreadcrumbs :items="breadcrumbs" />
    
    <h1 style="margin: 1.5rem 0 1rem; font-size: 1.5rem; font-weight: 600;">
      Users
    </h1>
    
    <p style="color: var(--vl-text-secondary); margin-bottom: 2rem;">
      Manage your users here.
    </p>

    <!-- User Table -->
    <div style="background: var(--vl-bg-elevated); border-radius: var(--vl-radius-lg); border: 1px solid var(--vl-border-color); overflow: hidden;">
      <table style="width: 100%; border-collapse: collapse;">
        <thead>
          <tr style="background: var(--vl-bg-hover);">
            <th style="padding: 1rem; text-align: left; font-weight: 600;">Name</th>
            <th style="padding: 1rem; text-align: left; font-weight: 600;">Email</th>
            <th style="padding: 1rem; text-align: left; font-weight: 600;">Role</th>
            <th style="padding: 1rem; text-align: left; font-weight: 600;">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr style="border-top: 1px solid var(--vl-border-color);">
            <td style="padding: 1rem;">John Doe</td>
            <td style="padding: 1rem; color: var(--vl-text-secondary);">john@example.com</td>
            <td style="padding: 1rem;">Admin</td>
            <td style="padding: 1rem;"><span style="color: var(--vl-color-success);">Active</span></td>
          </tr>
          <tr style="border-top: 1px solid var(--vl-border-color);">
            <td style="padding: 1rem;">Jane Smith</td>
            <td style="padding: 1rem; color: var(--vl-text-secondary);">jane@example.com</td>
            <td style="padding: 1rem;">User</td>
            <td style="padding: 1rem;"><span style="color: var(--vl-color-success);">Active</span></td>
          </tr>
          <tr style="border-top: 1px solid var(--vl-border-color);">
            <td style="padding: 1rem;">Bob Johnson</td>
            <td style="padding: 1rem; color: var(--vl-text-secondary);">bob@example.com</td>
            <td style="padding: 1rem;">User</td>
            <td style="padding: 1rem;"><span style="color: var(--vl-text-muted);">Inactive</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
