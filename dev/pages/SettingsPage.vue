<script setup lang="ts">
import { AppBreadcrumbs } from '../../src'
import type { BreadcrumbItem } from '../../src/types'

const breadcrumbs: BreadcrumbItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Settings', current: true }
]
</script>

<template>
  <div>
    <AppBreadcrumbs :items="breadcrumbs" />
    
    <h1 style="margin: 1.5rem 0 1rem; font-size: 1.5rem; font-weight: 600;">
      Settings
    </h1>
    
    <p style="color: var(--vl-text-secondary); margin-bottom: 2rem;">
      Configure your application settings.
    </p>

    <!-- Settings Form -->
    <div style="background: var(--vl-bg-elevated); padding: 1.5rem; border-radius: var(--vl-radius-lg); border: 1px solid var(--vl-border-color); max-width: 600px;">
      <div style="margin-bottom: 1.5rem;">
        <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Site Name</label>
        <input 
          type="text" 
          value="My Application"
          style="
            width: 100%;
            padding: 0.75rem;
            border: 1px solid var(--vl-border-color);
            border-radius: var(--vl-radius-md);
            background: var(--vl-bg-body);
            color: var(--vl-text-primary);
          "
        />
      </div>
      
      <div style="margin-bottom: 1.5rem;">
        <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Email</label>
        <input 
          type="email" 
          value="admin@example.com"
          style="
            width: 100%;
            padding: 0.75rem;
            border: 1px solid var(--vl-border-color);
            border-radius: var(--vl-radius-md);
            background: var(--vl-bg-body);
            color: var(--vl-text-primary);
          "
        />
      </div>
      
      <div style="margin-bottom: 1.5rem;">
        <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
          <input type="checkbox" checked />
          <span>Enable notifications</span>
        </label>
      </div>
      
      <button style="
        padding: 0.75rem 1.5rem;
        background: var(--vl-color-primary);
        color: white;
        border: none;
        border-radius: var(--vl-radius-md);
        font-weight: 500;
        cursor: pointer;
      ">
        Save Changes
      </button>
    </div>
  </div>
</template>
