import { ref, readonly, computed, reactive } from 'vue'
import type { LayoutName, LayoutConfig, LayoutState } from '@/types'

// Default configuration
const defaultConfig: LayoutConfig = {
  primaryColor: undefined,
  primaryHoverColor: undefined,
  navbar: {
    height: undefined,
    backgroundColor: undefined,
    borderColor: undefined,
    shadow: undefined
  },
  sidebar: {
    width: undefined,
    collapsedWidth: undefined,
    backgroundColor: undefined,
    borderColor: undefined
  },
  footer: {
    height: undefined,
    backgroundColor: undefined,
    borderColor: undefined
  }
}

// Global state
const currentLayout = ref<LayoutName>('dashboard')
const config = reactive<LayoutConfig>({ ...defaultConfig })

/**
 * Apply configuration to CSS variables
 */
function applyConfig(newConfig: Partial<LayoutConfig>) {
  if (typeof document === 'undefined') return
  
  const root = document.documentElement
  
  // Primary colors
  if (newConfig.primaryColor) {
    root.style.setProperty('--vl-color-primary', newConfig.primaryColor)
  }
  if (newConfig.primaryHoverColor) {
    root.style.setProperty('--vl-color-primary-hover', newConfig.primaryHoverColor)
  }
  
  // Navbar
  if (newConfig.navbar) {
    if (newConfig.navbar.height) {
      root.style.setProperty('--vl-navbar-height', newConfig.navbar.height)
    }
    if (newConfig.navbar.backgroundColor) {
      root.style.setProperty('--vl-navbar-bg', newConfig.navbar.backgroundColor)
    }
    if (newConfig.navbar.borderColor) {
      root.style.setProperty('--vl-navbar-border-color', newConfig.navbar.borderColor)
    }
  }
  
  // Sidebar
  if (newConfig.sidebar) {
    if (newConfig.sidebar.width) {
      root.style.setProperty('--vl-sidebar-width', newConfig.sidebar.width)
    }
    if (newConfig.sidebar.collapsedWidth) {
      root.style.setProperty('--vl-sidebar-collapsed-width', newConfig.sidebar.collapsedWidth)
    }
    if (newConfig.sidebar.backgroundColor) {
      root.style.setProperty('--vl-sidebar-bg', newConfig.sidebar.backgroundColor)
    }
    if (newConfig.sidebar.borderColor) {
      root.style.setProperty('--vl-sidebar-border-color', newConfig.sidebar.borderColor)
    }
  }
  
  // Footer
  if (newConfig.footer) {
    if (newConfig.footer.height) {
      root.style.setProperty('--vl-footer-height', newConfig.footer.height)
    }
    if (newConfig.footer.backgroundColor) {
      root.style.setProperty('--vl-footer-bg', newConfig.footer.backgroundColor)
    }
    if (newConfig.footer.borderColor) {
      root.style.setProperty('--vl-footer-border-color', newConfig.footer.borderColor)
    }
  }
}

/**
 * Composable for managing layout configuration
 * 
 * @example
 * ```ts
 * const { currentLayout, config, setLayout, updateConfig } = useLayout()
 * 
 * // Switch layout
 * setLayout('auth')
 * 
 * // Update configuration (applies to CSS variables)
 * updateConfig({
 *   primaryColor: '#8b5cf6',
 *   sidebar: { width: '280px' }
 * })
 * ```
 */
export function useLayout() {
  /**
   * Set current layout
   */
  function setLayout(name: LayoutName) {
    currentLayout.value = name
  }

  /**
   * Update layout configuration
   * Merges with existing config and applies to CSS variables
   */
  function updateConfig(newConfig: Partial<LayoutConfig>) {
    // Merge config
    Object.assign(config, newConfig)
    if (newConfig.navbar) {
      Object.assign(config.navbar!, newConfig.navbar)
    }
    if (newConfig.sidebar) {
      Object.assign(config.sidebar!, newConfig.sidebar)
    }
    if (newConfig.footer) {
      Object.assign(config.footer!, newConfig.footer)
    }
    
    // Apply to CSS
    applyConfig(newConfig)
  }

  /**
   * Reset configuration to defaults
   */
  function resetConfig() {
    Object.assign(config, defaultConfig)
    
    // Remove custom CSS properties
    if (typeof document !== 'undefined') {
      const root = document.documentElement
      root.style.removeProperty('--vl-color-primary')
      root.style.removeProperty('--vl-color-primary-hover')
      root.style.removeProperty('--vl-navbar-height')
      root.style.removeProperty('--vl-navbar-bg')
      root.style.removeProperty('--vl-navbar-border-color')
      root.style.removeProperty('--vl-sidebar-width')
      root.style.removeProperty('--vl-sidebar-collapsed-width')
      root.style.removeProperty('--vl-sidebar-bg')
      root.style.removeProperty('--vl-sidebar-border-color')
      root.style.removeProperty('--vl-footer-height')
      root.style.removeProperty('--vl-footer-bg')
      root.style.removeProperty('--vl-footer-border-color')
    }
  }

  const state = computed<LayoutState>(() => ({
    current: currentLayout.value,
    config: { ...config }
  }))

  return {
    /** Current layout name */
    currentLayout: readonly(currentLayout),
    /** Layout configuration */
    config: readonly(config),
    /** Set current layout */
    setLayout,
    /** Update configuration */
    updateConfig,
    /** Reset configuration to defaults */
    resetConfig,
    /** Apply config to CSS variables */
    applyConfig,
    /** Current state object */
    state
  }
}
