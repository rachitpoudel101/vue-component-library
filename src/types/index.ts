/**
 * Shared TypeScript interfaces for Vue Layouts Library
 */

import type { Component } from 'vue'
import type { RouteLocationRaw } from 'vue-router'

/* ========================================
   CONFIGURATION TYPES
   ======================================== */

export interface LayoutConfig {
  /** Primary brand color */
  primaryColor?: string
  /** Primary color on hover */
  primaryHoverColor?: string
  /** Navbar configuration */
  navbar?: {
    height?: string
    backgroundColor?: string
    borderColor?: string
    shadow?: boolean
  }
  /** Sidebar configuration */
  sidebar?: {
    width?: string
    collapsedWidth?: string
    backgroundColor?: string
    borderColor?: string
  }
  /** Footer configuration */
  footer?: {
    height?: string
    backgroundColor?: string
    borderColor?: string
  }
}

export interface PluginOptions extends LayoutConfig {
  /** Prefix for component registration (default: '') */
  prefix?: string
}

/* ========================================
   SIDEBAR TYPES
   ======================================== */

export interface SidebarItem {
  /** Unique key for the item */
  key?: string
  /** Route destination (string path or route object) */
  to?: RouteLocationRaw
  /** External link URL */
  href?: string
  /** Icon name, class, or component */
  icon?: string | Component
  /** Item label text */
  label: string
  /** Badge content */
  badge?: string | number
  /** Badge variant */
  badgeVariant?: 'primary' | 'success' | 'warning' | 'error' | 'info'
  /** Whether item is disabled */
  disabled?: boolean
  /** Child items (makes this a group) */
  children?: SidebarItem[]
  /** Click handler for custom actions */
  onClick?: () => void
}

export interface SidebarState {
  /** Whether sidebar is collapsed */
  isCollapsed: boolean
  /** Whether mobile drawer is open */
  isOpen: boolean
  /** Whether sidebar is in rail mode (hover to expand) */
  isRail: boolean
}

/* ========================================
   BREADCRUMB TYPES
   ======================================== */

export interface BreadcrumbItem {
  /** Display label */
  label: string
  /** Route destination */
  to?: RouteLocationRaw
  /** Icon (optional) */
  icon?: string | Component
  /** Whether this is the current page */
  current?: boolean
}

/* ========================================
   THEME TYPES
   ======================================== */

export type ThemeMode = 'light' | 'dark' | 'system'

export interface ThemeState {
  /** Current theme setting */
  mode: ThemeMode
  /** Resolved theme (light or dark) */
  resolved: 'light' | 'dark'
}

/* ========================================
   BREAKPOINT TYPES
   ======================================== */

export type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'

export interface BreakpointState {
  /** Current breakpoint */
  current: Breakpoint
  /** Screen width in pixels */
  width: number
  /** Whether on mobile (xs, sm) */
  isMobile: boolean
  /** Whether on tablet (md) */
  isTablet: boolean
  /** Whether on desktop (lg+) */
  isDesktop: boolean
}

/* ========================================
   LAYOUT TYPES
   ======================================== */

export type LayoutName = 'dashboard' | 'auth' | 'public' | 'blank' | 'error'

export interface LayoutState {
  /** Current layout name */
  current: LayoutName
  /** Layout-specific configuration */
  config: LayoutConfig
}

/* ========================================
   COMPONENT PROP TYPES
   ======================================== */

export interface NavbarProps {
  /** Navbar height */
  height?: string
  /** Fixed to top of viewport */
  fixed?: boolean
  /** Show bottom border */
  bordered?: boolean
  /** Show drop shadow */
  shadow?: boolean
  /** Transparent background */
  transparent?: boolean
}

export interface SidebarProps {
  /** Collapsed state (v-model) */
  collapsed?: boolean
  /** Expanded width */
  width?: string
  /** Collapsed width */
  collapsedWidth?: string
  /** Rail mode - show icons only, expand on hover */
  rail?: boolean
  /** Sidebar items array */
  items?: SidebarItem[]
  /** Fixed to left of viewport */
  fixed?: boolean
}

export interface FooterProps {
  /** Footer height */
  height?: string
  /** Fixed to bottom of viewport */
  fixed?: boolean
  /** Show top border */
  bordered?: boolean
}

export interface ContentProps {
  /** Apply padding */
  padded?: boolean
  /** Maximum content width */
  maxWidth?: string
  /** Center content horizontally */
  centered?: boolean
}

export interface LogoProps {
  /** Logo image source */
  src?: string
  /** Alt text */
  alt?: string
  /** Collapsed state (show icon variant) */
  collapsed?: boolean
  /** Collapsed logo source */
  collapsedSrc?: string
  /** Logo height */
  height?: string
}

export interface BreadcrumbsProps {
  /** Breadcrumb items */
  items?: BreadcrumbItem[]
  /** Separator character */
  separator?: string
  /** Home icon */
  homeIcon?: string | Component
  /** Auto-generate from route */
  autoGenerate?: boolean
}

/* ========================================
   LAYOUT PROP TYPES
   ======================================== */

export interface DashboardLayoutProps {
  /** Initial sidebar collapsed state */
  sidebarCollapsed?: boolean
  /** Sidebar position */
  sidebarPosition?: 'left' | 'right'
  /** Fixed navbar */
  fixedNavbar?: boolean
  /** Fixed sidebar */
  fixedSidebar?: boolean
  /** Show footer */
  showFooter?: boolean
  /** Sidebar menu items */
  sidebarItems?: SidebarItem[]
}

export interface AuthLayoutProps {
  /** Card max width */
  maxWidth?: string
  /** Show logo above card */
  showLogo?: boolean
  /** Background variant */
  backgroundVariant?: 'default' | 'gradient' | 'pattern'
}

export interface PublicLayoutProps {
  /** Transparent navbar on scroll */
  transparentNavbar?: boolean
  /** Fixed navbar */
  fixedNavbar?: boolean
  /** Show footer */
  showFooter?: boolean
}

export interface ErrorLayoutProps {
  /** Error code (404, 500, etc.) */
  code?: string | number
  /** Error title */
  title?: string
  /** Error description */
  description?: string
  /** Show home button */
  showHomeButton?: boolean
  /** Home button text */
  homeButtonText?: string
  /** Home route */
  homeRoute?: RouteLocationRaw
}
