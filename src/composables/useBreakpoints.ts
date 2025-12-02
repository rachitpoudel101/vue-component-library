import { ref, readonly, computed } from 'vue'
import type { Breakpoint, BreakpointState } from '@/types'

// Breakpoint values in pixels
const BREAKPOINTS: Record<Breakpoint, number> = {
  'xs': 0,
  'sm': 640,
  'md': 768,
  'lg': 1024,
  'xl': 1280,
  '2xl': 1536
}

// Global state
const width = ref(typeof window !== 'undefined' ? window.innerWidth : 1024)
const current = ref<Breakpoint>('lg')

function updateBreakpoint() {
  if (typeof window === 'undefined') return
  
  width.value = window.innerWidth
  
  // Determine current breakpoint
  if (width.value >= BREAKPOINTS['2xl']) {
    current.value = '2xl'
  } else if (width.value >= BREAKPOINTS.xl) {
    current.value = 'xl'
  } else if (width.value >= BREAKPOINTS.lg) {
    current.value = 'lg'
  } else if (width.value >= BREAKPOINTS.md) {
    current.value = 'md'
  } else if (width.value >= BREAKPOINTS.sm) {
    current.value = 'sm'
  } else {
    current.value = 'xs'
  }
}

// Initialize on first import
if (typeof window !== 'undefined') {
  updateBreakpoint()
  window.addEventListener('resize', updateBreakpoint)
}

/**
 * Composable for reactive breakpoint detection
 * 
 * @example
 * ```ts
 * const { current, isMobile, isDesktop, isGreaterThan, isLessThan } = useBreakpoints()
 * 
 * // Check current breakpoint
 * if (current.value === 'lg') { ... }
 * 
 * // Use helper computed properties
 * if (isMobile.value) { ... }
 * 
 * // Check against specific breakpoints
 * if (isGreaterThan('md')) { ... }
 * if (isLessThan('lg')) { ... }
 * ```
 */
export function useBreakpoints() {
  // Computed helpers
  const isMobile = computed(() => ['xs', 'sm'].includes(current.value))
  const isTablet = computed(() => current.value === 'md')
  const isDesktop = computed(() => ['lg', 'xl', '2xl'].includes(current.value))

  /**
   * Check if current width is greater than or equal to breakpoint
   */
  function isGreaterThan(breakpoint: Breakpoint): boolean {
    return width.value >= BREAKPOINTS[breakpoint]
  }

  /**
   * Check if current width is less than breakpoint
   */
  function isLessThan(breakpoint: Breakpoint): boolean {
    return width.value < BREAKPOINTS[breakpoint]
  }

  /**
   * Check if current width is between two breakpoints
   */
  function isBetween(min: Breakpoint, max: Breakpoint): boolean {
    return width.value >= BREAKPOINTS[min] && width.value < BREAKPOINTS[max]
  }

  const state = computed<BreakpointState>(() => ({
    current: current.value,
    width: width.value,
    isMobile: isMobile.value,
    isTablet: isTablet.value,
    isDesktop: isDesktop.value
  }))

  return {
    /** Current breakpoint name */
    current: readonly(current),
    /** Current screen width in pixels */
    width: readonly(width),
    /** Whether on mobile (xs, sm) */
    isMobile,
    /** Whether on tablet (md) */
    isTablet,
    /** Whether on desktop (lg, xl, 2xl) */
    isDesktop,
    /** Check if >= breakpoint */
    isGreaterThan,
    /** Check if < breakpoint */
    isLessThan,
    /** Check if between two breakpoints */
    isBetween,
    /** All breakpoint values */
    breakpoints: BREAKPOINTS,
    /** Current state object */
    state
  }
}
