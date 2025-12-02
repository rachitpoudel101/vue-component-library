import { ref, readonly, computed, watch } from 'vue'
import type { SidebarState } from '@/types'
import { useBreakpoints } from './useBreakpoints'

// Global state (shared across all usages)
const isCollapsed = ref(false)
const isOpen = ref(false) // Mobile drawer state
const isRail = ref(false)

/**
 * Composable for managing sidebar state
 * 
 * @example
 * ```ts
 * const { 
 *   isCollapsed, 
 *   isOpen, 
 *   toggle, 
 *   open, 
 *   close,
 *   setCollapsed 
 * } = useSidebar()
 * 
 * // Toggle sidebar
 * toggle()
 * 
 * // Open mobile drawer
 * open()
 * 
 * // Collapse sidebar (desktop)
 * setCollapsed(true)
 * ```
 */
export function useSidebar() {
  const { isMobile, isDesktop } = useBreakpoints()

  /**
   * Toggle sidebar collapsed state (desktop) or drawer (mobile)
   */
  function toggle() {
    if (isMobile.value) {
      isOpen.value = !isOpen.value
    } else {
      isCollapsed.value = !isCollapsed.value
    }
  }

  /**
   * Open mobile drawer
   */
  function open() {
    isOpen.value = true
  }

  /**
   * Close mobile drawer
   */
  function close() {
    isOpen.value = false
  }

  /**
   * Set collapsed state
   */
  function setCollapsed(value: boolean) {
    isCollapsed.value = value
  }

  /**
   * Set rail mode
   */
  function setRail(value: boolean) {
    isRail.value = value
  }

  /**
   * Reset sidebar to default state
   */
  function reset() {
    isCollapsed.value = false
    isOpen.value = false
    isRail.value = false
  }

  // Auto-close mobile drawer when switching to desktop
  watch(isDesktop, (desktop) => {
    if (desktop && isOpen.value) {
      isOpen.value = false
    }
  })

  // Auto-open drawer state check based on mobile
  const shouldShowOverlay = computed(() => isMobile.value && isOpen.value)

  const state = computed<SidebarState>(() => ({
    isCollapsed: isCollapsed.value,
    isOpen: isOpen.value,
    isRail: isRail.value
  }))

  return {
    /** Whether sidebar is collapsed (desktop) */
    isCollapsed: readonly(isCollapsed),
    /** Whether mobile drawer is open */
    isOpen: readonly(isOpen),
    /** Whether in rail mode */
    isRail: readonly(isRail),
    /** Whether to show overlay (mobile drawer open) */
    shouldShowOverlay,
    /** Toggle collapsed/drawer */
    toggle,
    /** Open mobile drawer */
    open,
    /** Close mobile drawer */
    close,
    /** Set collapsed state */
    setCollapsed,
    /** Set rail mode */
    setRail,
    /** Reset to default state */
    reset,
    /** Current state object */
    state
  }
}
