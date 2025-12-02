import type { App, Plugin } from 'vue'
import type { PluginOptions, LayoutConfig } from './types'

// Styles
import './styles/variables.css'
import './styles/base.css'

// Layouts
export {
  DashboardLayout,
  AuthLayout,
  PublicLayout,
  BlankLayout,
  ErrorLayout
} from './layouts'

// Components
export {
  AppNavbar,
  AppSidebar,
  AppSidebarItem,
  AppSidebarGroup,
  AppFooter,
  AppContent,
  AppLogo,
  AppBreadcrumbs
} from './components'

// Composables
export {
  useTheme,
  useBreakpoints,
  useSidebar,
  useLayout
} from './composables'

// Types
export type {
  // Config types
  LayoutConfig,
  PluginOptions,
  
  // Sidebar types
  SidebarItem,
  SidebarState,
  
  // Other types
  BreadcrumbItem,
  ThemeMode,
  ThemeState,
  Breakpoint,
  BreakpointState,
  LayoutName,
  LayoutState,
  
  // Component prop types
  NavbarProps,
  SidebarProps,
  FooterProps,
  ContentProps,
  LogoProps,
  BreadcrumbsProps,
  
  // Layout prop types
  DashboardLayoutProps,
  AuthLayoutProps,
  PublicLayoutProps,
  ErrorLayoutProps
} from './types'

// Import components for plugin registration
import { DashboardLayout, AuthLayout, PublicLayout, BlankLayout, ErrorLayout } from './layouts'
import { AppNavbar, AppSidebar, AppSidebarItem, AppSidebarGroup, AppFooter, AppContent, AppLogo, AppBreadcrumbs } from './components'
import { useLayout } from './composables'

/**
 * Vue plugin for global component registration
 * 
 * @example
 * ```ts
 * import { createApp } from 'vue'
 * import VueLayouts from '@starter/vue-layouts'
 * import '@starter/vue-layouts/style.css'
 * 
 * const app = createApp(App)
 * 
 * // Basic usage
 * app.use(VueLayouts)
 * 
 * // With configuration
 * app.use(VueLayouts, {
 *   primaryColor: '#8b5cf6',
 *   sidebar: {
 *     width: '280px'
 *   }
 * })
 * ```
 */
export const VueLayouts: Plugin = {
  install(app: App, options?: PluginOptions) {
    const prefix = options?.prefix || ''
    
    // Register layout components
    app.component(`${prefix}DashboardLayout`, DashboardLayout)
    app.component(`${prefix}AuthLayout`, AuthLayout)
    app.component(`${prefix}PublicLayout`, PublicLayout)
    app.component(`${prefix}BlankLayout`, BlankLayout)
    app.component(`${prefix}ErrorLayout`, ErrorLayout)
    
    // Register UI components
    app.component(`${prefix}AppNavbar`, AppNavbar)
    app.component(`${prefix}AppSidebar`, AppSidebar)
    app.component(`${prefix}AppSidebarItem`, AppSidebarItem)
    app.component(`${prefix}AppSidebarGroup`, AppSidebarGroup)
    app.component(`${prefix}AppFooter`, AppFooter)
    app.component(`${prefix}AppContent`, AppContent)
    app.component(`${prefix}AppLogo`, AppLogo)
    app.component(`${prefix}AppBreadcrumbs`, AppBreadcrumbs)
    
    // Apply global configuration if provided
    if (options) {
      const { prefix: _, ...config } = options
      const { updateConfig } = useLayout()
      updateConfig(config as LayoutConfig)
    }
  }
}

// Default export
export default VueLayouts
