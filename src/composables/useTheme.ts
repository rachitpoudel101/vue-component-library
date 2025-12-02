import { ref, readonly, watch } from 'vue'
import type { ThemeMode, ThemeState } from '@/types'

// Global state (shared across all usages)
const mode = ref<ThemeMode>('system')
const resolved = ref<'light' | 'dark'>('light')

// Initialize from localStorage and system preference
function initTheme() {
  if (typeof window === 'undefined') return
  
  // Check localStorage first
  const stored = localStorage.getItem('vl-theme') as ThemeMode | null
  if (stored && ['light', 'dark', 'system'].includes(stored)) {
    mode.value = stored
  }
  
  // Resolve actual theme
  updateResolved()
  
  // Listen for system preference changes
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  mediaQuery.addEventListener('change', updateResolved)
}

function updateResolved() {
  if (mode.value === 'system') {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    resolved.value = prefersDark ? 'dark' : 'light'
  } else {
    resolved.value = mode.value
  }
  
  // Apply to document
  applyTheme()
}

function applyTheme() {
  if (typeof document === 'undefined') return
  
  const html = document.documentElement
  html.setAttribute('data-theme', resolved.value)
  
  if (resolved.value === 'dark') {
    html.classList.add('dark')
  } else {
    html.classList.remove('dark')
  }
}

// Watch mode changes
watch(mode, (newMode) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('vl-theme', newMode)
  }
  updateResolved()
})

// Auto-initialize on first import (client-side only)
if (typeof window !== 'undefined') {
  initTheme()
}

/**
 * Composable for managing theme (light/dark mode)
 * 
 * @example
 * ```ts
 * const { mode, isDark, toggle, setTheme } = useTheme()
 * 
 * // Toggle between light and dark
 * toggle()
 * 
 * // Set specific theme
 * setTheme('dark')
 * setTheme('system') // Follow system preference
 * 
 * // Check current state
 * if (isDark.value) { ... }
 * ```
 */
export function useTheme() {
  const state: ThemeState = {
    mode: mode.value,
    resolved: resolved.value
  }

  /**
   * Toggle between light and dark mode
   */
  function toggle() {
    mode.value = resolved.value === 'dark' ? 'light' : 'dark'
  }

  /**
   * Set theme mode
   */
  function setTheme(newMode: ThemeMode) {
    mode.value = newMode
  }

  return {
    /** Current theme mode setting */
    mode: readonly(mode),
    /** Resolved theme (light or dark) */
    resolved: readonly(resolved),
    /** Whether dark mode is active */
    isDark: resolved,
    /** Toggle between light and dark */
    toggle,
    /** Set theme mode */
    setTheme,
    /** Current state object */
    state
  }
}
