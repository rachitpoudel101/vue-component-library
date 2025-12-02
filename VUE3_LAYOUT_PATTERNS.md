# Professional Vue 3 Layout Component Patterns Guide

> A comprehensive research summary of layout patterns used by experienced frontend engineers and production Vue libraries.

---

## Table of Contents
1. [Layout Component Patterns from Production Libraries](#1-layout-component-patterns-from-production-libraries)
2. [Component Composition Hierarchy](#2-component-composition-hierarchy)
3. [Layout Variations & Use Cases](#3-layout-variations--use-cases)
4. [Professional Folder Structure](#4-professional-folder-structure)
5. [Layout Switching Patterns](#5-layout-switching-patterns)
6. [Essential Composables](#6-essential-composables)
7. [Complete Component List](#7-complete-component-list)
8. [Code Examples](#8-code-examples)

---

## 1. Layout Component Patterns from Production Libraries

### Vuetify (30k+ stars)
Vuetify uses a structured application shell pattern:
- **VApp** - Root application wrapper (required)
- **VMain** - Main content container
- **VAppBar** - Top navigation/app bar
- **VNavigationDrawer** - Sidebar/drawer component
- **VFooter** - Footer component
- **VSystemBar** - Optional system bar (status bar style)
- **VToolbar** - Flexible toolbar

### Naive UI (16k+ stars)
Uses semantic layout components:
- **NLayout** - Root layout wrapper
- **NLayoutHeader** - Header section
- **NLayoutSider** - Sidebar with collapse support
- **NLayoutContent** - Main content area
- **NLayoutFooter** - Footer section

### Element Plus (24k+ stars)
Container-based flex layout system:
- **ElContainer** - Wrapper container (auto vertical/horizontal based on children)
- **ElHeader** - Header (default 60px height)
- **ElAside** - Sidebar (default 300px width)
- **ElMain** - Main content area
- **ElFooter** - Footer (default 60px height)

### Quasar (26k+ stars)
Matrix-based layout system with "view" prop:
- **QLayout** - Root layout with 3x3 matrix configuration
- **QHeader** - Top header section
- **QFooter** - Bottom footer section
- **QDrawer** - Left/right drawer with mini-mode support
- **QPage** - Page content wrapper
- **QPageContainer** - Container for pages
- **QPageSticky** - Sticky elements within page
- **QPageScroller** - Scroll-to-top functionality

---

## 2. Component Composition Hierarchy

### The Standard Hierarchy
```
App.vue (Root)
├── AppShell / LayoutProvider
│   ├── Layout (DashboardLayout, AuthLayout, etc.)
│   │   ├── LayoutHeader / Navbar
│   │   │   ├── Logo
│   │   │   ├── NavMenu (horizontal)
│   │   │   ├── SearchBar
│   │   │   ├── NotificationBell
│   │   │   ├── ThemeToggle
│   │   │   └── UserDropdown
│   │   ├── LayoutSidebar / NavigationDrawer
│   │   │   ├── SidebarHeader
│   │   │   ├── SidebarMenu
│   │   │   │   ├── MenuItem
│   │   │   │   └── MenuGroup (collapsible)
│   │   │   ├── SidebarFooter
│   │   │   └── CollapseToggle
│   │   ├── LayoutContent / Main
│   │   │   ├── PageHeader (breadcrumbs, title, actions)
│   │   │   ├── RouterView / PageContent
│   │   │   └── ContentFooter
│   │   └── LayoutFooter
│   └── GlobalComponents (Modals, Notifications, etc.)
```

### Relationship Between Components
```
┌─────────────────────────────────────────────────────────────┐
│ App.vue                                                      │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ Layout (via router-view or dynamic component)          │  │
│  │  ┌─────────────────────────────────────────────────┐  │  │
│  │  │ Header/Navbar                                    │  │  │
│  │  └─────────────────────────────────────────────────┘  │  │
│  │  ┌──────────┐ ┌─────────────────────────────────────┐ │  │
│  │  │ Sidebar  │ │ Main Content                        │ │  │
│  │  │          │ │  ┌───────────────────────────────┐  │ │  │
│  │  │          │ │  │ <router-view /> (Pages)       │  │ │  │
│  │  │          │ │  └───────────────────────────────┘  │ │  │
│  │  └──────────┘ └─────────────────────────────────────┘ │  │
│  │  ┌─────────────────────────────────────────────────┐  │  │
│  │  │ Footer                                           │  │  │
│  │  └─────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## 3. Layout Variations & Use Cases

### AuthLayout
**Purpose:** Login, register, forgot password, email verification pages
**Characteristics:**
- Centered content
- Minimal navigation (no sidebar)
- Optional branding/logo
- Clean, distraction-free design
- Often split-screen (form + illustration)

**Key Components:**
- `AuthCard` - Centered container for forms
- `AuthHeader` - Logo/branding only
- `AuthFooter` - Legal links (privacy, terms)
- `SocialAuthButtons` - OAuth providers

### DashboardLayout
**Purpose:** Admin panels, user dashboards, data-heavy interfaces
**Characteristics:**
- Full sidebar navigation
- Header with user menu
- Breadcrumbs
- Responsive (drawer on mobile)
- Often has tabs or secondary navigation

**Key Components:**
- `DashboardHeader` - With search, notifications, user menu
- `DashboardSidebar` - Collapsible with mini-mode
- `DashboardBreadcrumbs` - Navigation trail
- `PageHeader` - Title + actions per page
- `QuickActions` - FAB or floating actions

### PublicLayout
**Purpose:** Marketing pages, landing pages, public-facing content
**Characteristics:**
- Horizontal navigation
- No sidebar
- Full-width sections
- Marketing-focused header/footer
- CTA buttons prominent

**Key Components:**
- `PublicHeader` - Logo + nav + CTA
- `HeroSection` - Landing page hero
- `PublicFooter` - Links, social, newsletter
- `MobileMenu` - Hamburger menu for mobile

### BlankLayout
**Purpose:** Minimal wrapper for special pages
**Characteristics:**
- No navigation
- No header/footer
- Full viewport control
- Used for: print pages, embeds, presentations

**Key Components:**
- `BlankContainer` - Just a slot wrapper

### ErrorLayout
**Purpose:** 404, 500, maintenance pages
**Characteristics:**
- Centered error message
- Illustration/icon
- Navigation back home
- Minimal branding

**Key Components:**
- `ErrorContainer` - Centered box
- `ErrorIllustration` - SVG/image
- `ErrorActions` - Go home, go back buttons

---

## 4. Professional Folder Structure

### Recommended Structure (Based on vue-vben-admin, vue-pure-admin, vitesse)

```
src/
├── layouts/                      # Layout components
│   ├── default/                  # Default/Dashboard layout
│   │   ├── index.vue             # Main layout component
│   │   ├── components/           # Layout-specific components
│   │   │   ├── Header/
│   │   │   │   ├── index.vue
│   │   │   │   ├── Logo.vue
│   │   │   │   ├── NavMenu.vue
│   │   │   │   ├── SearchBar.vue
│   │   │   │   ├── NotificationBell.vue
│   │   │   │   ├── ThemeToggle.vue
│   │   │   │   └── UserDropdown.vue
│   │   │   ├── Sidebar/
│   │   │   │   ├── index.vue
│   │   │   │   ├── SidebarMenu.vue
│   │   │   │   ├── MenuItem.vue
│   │   │   │   ├── MenuGroup.vue
│   │   │   │   └── SidebarFooter.vue
│   │   │   ├── Content/
│   │   │   │   ├── index.vue
│   │   │   │   ├── PageHeader.vue
│   │   │   │   └── Breadcrumbs.vue
│   │   │   ├── Footer/
│   │   │   │   └── index.vue
│   │   │   └── Settings/          # Layout settings panel
│   │   │       └── index.vue
│   │   └── hooks/                 # Layout-specific hooks
│   │       ├── useLayout.ts
│   │       └── useSidebar.ts
│   ├── auth/                      # Auth layout
│   │   ├── index.vue
│   │   └── components/
│   │       ├── AuthCard.vue
│   │       └── AuthFooter.vue
│   ├── public/                    # Public/marketing layout
│   │   ├── index.vue
│   │   └── components/
│   │       ├── PublicHeader.vue
│   │       └── PublicFooter.vue
│   ├── blank/                     # Blank layout
│   │   └── index.vue
│   └── error/                     # Error pages layout
│       ├── index.vue
│       └── components/
│           └── ErrorContainer.vue
│
├── components/                    # Shared/global components
│   ├── base/                      # Base UI components
│   │   ├── BaseButton.vue
│   │   ├── BaseCard.vue
│   │   ├── BaseModal.vue
│   │   └── BaseDrawer.vue
│   ├── common/                    # Common reusable components
│   │   ├── AppLogo.vue
│   │   ├── AppLoader.vue
│   │   ├── PageTransition.vue
│   │   └── ScrollToTop.vue
│   └── business/                  # Business-specific components
│
├── composables/                   # Global composables
│   ├── useBreakpoints.ts          # Responsive breakpoints
│   ├── useTheme.ts                # Theme management
│   ├── usePermission.ts           # Permission checks
│   ├── useSettings.ts             # App settings
│   └── useTransition.ts           # Page transitions
│
├── stores/                        # Pinia stores
│   ├── modules/
│   │   ├── app.ts                 # App state (sidebar, theme)
│   │   ├── user.ts                # User state
│   │   └── permission.ts          # Permissions/routes
│   └── index.ts
│
├── router/
│   ├── index.ts
│   ├── routes/
│   │   ├── index.ts
│   │   ├── modules/               # Route modules by feature
│   │   │   ├── dashboard.ts
│   │   │   ├── auth.ts
│   │   │   └── settings.ts
│   │   └── static.ts              # Static routes (404, etc.)
│   └── guards/                    # Navigation guards
│       ├── auth.ts
│       └── permission.ts
│
├── views/                         # Page components
│   ├── dashboard/
│   ├── auth/
│   │   ├── Login.vue
│   │   ├── Register.vue
│   │   └── ForgotPassword.vue
│   ├── error/
│   │   ├── 404.vue
│   │   └── 500.vue
│   └── [feature]/
│
├── styles/
│   ├── variables/
│   │   ├── _colors.scss
│   │   ├── _layout.scss           # Layout dimensions
│   │   └── _breakpoints.scss
│   ├── layouts/                   # Layout-specific styles
│   │   ├── _sidebar.scss
│   │   └── _header.scss
│   └── main.scss
│
└── utils/
    └── layout/
        └── menuHelper.ts          # Menu utilities
```

### Alternative Flat Structure (Simpler Projects)
```
src/
├── layouts/
│   ├── DefaultLayout.vue
│   ├── AuthLayout.vue
│   ├── PublicLayout.vue
│   ├── BlankLayout.vue
│   └── components/
│       ├── TheHeader.vue
│       ├── TheSidebar.vue
│       ├── TheFooter.vue
│       └── TheBreadcrumbs.vue
├── composables/
│   ├── useLayout.ts
│   └── useSidebar.ts
└── ...
```

---

## 5. Layout Switching Patterns

### Pattern 1: Route Meta + Dynamic Component (Recommended)
```typescript
// router/index.ts
const routes = [
  {
    path: '/dashboard',
    component: () => import('@/views/Dashboard.vue'),
    meta: { layout: 'default' }
  },
  {
    path: '/login',
    component: () => import('@/views/Login.vue'),
    meta: { layout: 'auth' }
  },
  {
    path: '/landing',
    component: () => import('@/views/Landing.vue'),
    meta: { layout: 'public' }
  }
]

// App.vue
<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import DefaultLayout from '@/layouts/default/index.vue'
import AuthLayout from '@/layouts/auth/index.vue'
import PublicLayout from '@/layouts/public/index.vue'
import BlankLayout from '@/layouts/blank/index.vue'

const route = useRoute()

const layouts = {
  default: DefaultLayout,
  auth: AuthLayout,
  public: PublicLayout,
  blank: BlankLayout
}

const layout = computed(() => {
  return layouts[route.meta.layout as keyof typeof layouts] || DefaultLayout
})
</script>

<template>
  <component :is="layout">
    <router-view />
  </component>
</template>
```

### Pattern 2: Nested Routes (Quasar Pattern)
```typescript
// router/index.ts
const routes = [
  {
    path: '/',
    component: () => import('@/layouts/default/index.vue'),
    children: [
      { path: 'dashboard', component: () => import('@/views/Dashboard.vue') },
      { path: 'settings', component: () => import('@/views/Settings.vue') }
    ]
  },
  {
    path: '/auth',
    component: () => import('@/layouts/auth/index.vue'),
    children: [
      { path: 'login', component: () => import('@/views/Login.vue') },
      { path: 'register', component: () => import('@/views/Register.vue') }
    ]
  }
]
```

### Pattern 3: Layout Plugin (vite-plugin-vue-layouts)
```typescript
// vite.config.ts
import Layouts from 'vite-plugin-vue-layouts'

export default {
  plugins: [
    Layouts({
      layoutsDirs: 'src/layouts',
      defaultLayout: 'default'
    })
  ]
}

// In page component
<route lang="yaml">
meta:
  layout: auth
</route>
```

---

## 6. Essential Composables

### useLayout
```typescript
// composables/useLayout.ts
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useBreakpoints } from '@vueuse/core'

export function useLayout() {
  const route = useRoute()
  const breakpoints = useBreakpoints({
    mobile: 0,
    tablet: 640,
    laptop: 1024,
    desktop: 1280
  })
  
  const isMobile = breakpoints.smaller('tablet')
  const isTablet = breakpoints.between('tablet', 'laptop')
  const isDesktop = breakpoints.greater('laptop')
  
  const currentLayout = computed(() => route.meta.layout || 'default')
  
  const layoutClasses = computed(() => ({
    'layout--mobile': isMobile.value,
    'layout--tablet': isTablet.value,
    'layout--desktop': isDesktop.value,
    [`layout--${currentLayout.value}`]: true
  }))
  
  return {
    isMobile,
    isTablet,
    isDesktop,
    currentLayout,
    layoutClasses
  }
}
```

### useSidebar
```typescript
// composables/useSidebar.ts
import { ref, computed, watch } from 'vue'
import { useBreakpoints, useStorage } from '@vueuse/core'

export function useSidebar() {
  const breakpoints = useBreakpoints({ mobile: 0, tablet: 768, desktop: 1024 })
  const isMobile = breakpoints.smaller('tablet')
  
  // Persist collapsed state
  const isCollapsed = useStorage('sidebar-collapsed', false)
  const isOpen = ref(!isMobile.value)
  
  // Mini mode (icons only)
  const isMini = ref(false)
  
  // Auto-close on mobile when route changes
  const sidebarWidth = computed(() => {
    if (!isOpen.value) return '0px'
    if (isMini.value) return '64px'
    return isCollapsed.value ? '64px' : '256px'
  })
  
  function toggle() {
    if (isMobile.value) {
      isOpen.value = !isOpen.value
    } else {
      isCollapsed.value = !isCollapsed.value
    }
  }
  
  function open() {
    isOpen.value = true
  }
  
  function close() {
    isOpen.value = false
  }
  
  function setMini(value: boolean) {
    isMini.value = value
  }
  
  // Auto-handle responsive
  watch(isMobile, (mobile) => {
    if (mobile) {
      isOpen.value = false
    } else {
      isOpen.value = true
    }
  })
  
  return {
    isOpen,
    isCollapsed,
    isMini,
    isMobile,
    sidebarWidth,
    toggle,
    open,
    close,
    setMini
  }
}
```

### useTheme
```typescript
// composables/useTheme.ts
import { ref, watch } from 'vue'
import { useStorage, usePreferredDark } from '@vueuse/core'

export type ThemeMode = 'light' | 'dark' | 'system'

export function useTheme() {
  const prefersDark = usePreferredDark()
  const themeMode = useStorage<ThemeMode>('theme-mode', 'system')
  
  const isDark = computed(() => {
    if (themeMode.value === 'system') {
      return prefersDark.value
    }
    return themeMode.value === 'dark'
  })
  
  function setTheme(mode: ThemeMode) {
    themeMode.value = mode
  }
  
  function toggleTheme() {
    if (themeMode.value === 'light') {
      themeMode.value = 'dark'
    } else if (themeMode.value === 'dark') {
      themeMode.value = 'light'
    } else {
      themeMode.value = prefersDark.value ? 'light' : 'dark'
    }
  }
  
  // Apply to document
  watch(isDark, (dark) => {
    document.documentElement.classList.toggle('dark', dark)
  }, { immediate: true })
  
  return {
    themeMode,
    isDark,
    setTheme,
    toggleTheme
  }
}
```

### useBreadcrumbs
```typescript
// composables/useBreadcrumbs.ts
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export interface BreadcrumbItem {
  title: string
  path?: string
  icon?: string
}

export function useBreadcrumbs() {
  const route = useRoute()
  const router = useRouter()
  
  const breadcrumbs = computed<BreadcrumbItem[]>(() => {
    const matched = route.matched.filter(r => r.meta.title)
    
    const crumbs: BreadcrumbItem[] = [
      { title: 'Home', path: '/', icon: 'home' }
    ]
    
    matched.forEach(record => {
      crumbs.push({
        title: record.meta.title as string,
        path: record.path,
        icon: record.meta.icon as string
      })
    })
    
    return crumbs
  })
  
  return {
    breadcrumbs
  }
}
```

### usePageTransition
```typescript
// composables/usePageTransition.ts
import { ref, computed } from 'vue'
import { useStorage } from '@vueuse/core'

export type TransitionName = 'fade' | 'slide-left' | 'slide-right' | 'slide-up' | 'zoom' | 'none'

export function usePageTransition() {
  const transitionName = useStorage<TransitionName>('page-transition', 'fade')
  const isLoading = ref(false)
  
  function setTransition(name: TransitionName) {
    transitionName.value = name
  }
  
  function startLoading() {
    isLoading.value = true
  }
  
  function stopLoading() {
    isLoading.value = false
  }
  
  return {
    transitionName,
    isLoading,
    setTransition,
    startLoading,
    stopLoading
  }
}
```

---

## 7. Complete Component List

### Core Layout Components
| Component | Purpose | Required |
|-----------|---------|----------|
| `AppLayout` | Root layout wrapper | ✅ |
| `LayoutHeader` | Top navigation bar | ✅ |
| `LayoutSidebar` | Side navigation drawer | For dashboard |
| `LayoutContent` | Main content wrapper | ✅ |
| `LayoutFooter` | Bottom footer | Optional |

### Header Components
| Component | Purpose |
|-----------|---------|
| `HeaderLogo` | Brand logo with link to home |
| `HeaderNavMenu` | Horizontal navigation links |
| `HeaderSearch` | Global search input |
| `HeaderNotifications` | Notification bell with dropdown |
| `HeaderThemeToggle` | Light/dark mode switch |
| `HeaderUserDropdown` | User avatar with menu |
| `HeaderBreadcrumbs` | Navigation breadcrumb trail |
| `HeaderMobileMenuBtn` | Hamburger button for mobile |

### Sidebar Components
| Component | Purpose |
|-----------|---------|
| `SidebarHeader` | Logo/brand section in sidebar |
| `SidebarMenu` | Navigation menu container |
| `SidebarMenuItem` | Single navigation item |
| `SidebarMenuGroup` | Collapsible menu group |
| `SidebarSubmenu` | Nested submenu |
| `SidebarFooter` | User info/logout in sidebar |
| `SidebarCollapseBtn` | Toggle sidebar width |
| `SidebarOverlay` | Mobile overlay backdrop |

### Content Components
| Component | Purpose |
|-----------|---------|
| `PageHeader` | Page title + actions bar |
| `PageBreadcrumbs` | Breadcrumb navigation |
| `PageTabs` | Tab navigation within page |
| `ContentCard` | Content section wrapper |
| `PageLoading` | Loading state overlay |
| `EmptyState` | No data placeholder |

### Utility Components
| Component | Purpose |
|-----------|---------|
| `ScrollToTop` | Scroll to top button |
| `BackToTop` | Floating back button |
| `PageTransition` | Route transition wrapper |
| `Teleport` | For modals outside layout |
| `SettingsDrawer` | Theme/layout settings panel |

---

## 8. Code Examples

### Basic DefaultLayout
```vue
<!-- layouts/default/index.vue -->
<script setup lang="ts">
import { useSidebar } from './hooks/useSidebar'
import { useLayout } from '@/composables/useLayout'

import LayoutHeader from './components/Header/index.vue'
import LayoutSidebar from './components/Sidebar/index.vue'
import LayoutContent from './components/Content/index.vue'
import LayoutFooter from './components/Footer/index.vue'

const { isMobile, layoutClasses } = useLayout()
const { isOpen, isCollapsed, sidebarWidth, toggle } = useSidebar()
</script>

<template>
  <div class="layout" :class="layoutClasses">
    <!-- Mobile Overlay -->
    <div 
      v-if="isMobile && isOpen" 
      class="layout__overlay"
      @click="toggle"
    />
    
    <!-- Sidebar -->
    <LayoutSidebar
      :is-open="isOpen"
      :is-collapsed="isCollapsed"
      :width="sidebarWidth"
      @toggle="toggle"
    />
    
    <!-- Main Container -->
    <div 
      class="layout__main"
      :style="{ marginLeft: isMobile ? 0 : sidebarWidth }"
    >
      <LayoutHeader @toggle-sidebar="toggle" />
      
      <LayoutContent>
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </LayoutContent>
      
      <LayoutFooter />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.layout {
  display: flex;
  min-height: 100vh;
  
  &__overlay {
    position: fixed;
    inset: 0;
    z-index: 40;
    background: rgba(0, 0, 0, 0.5);
  }
  
  &__main {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    transition: margin-left 0.3s;
  }
}
</style>
```

### Responsive Sidebar with Mini Mode
```vue
<!-- layouts/default/components/Sidebar/index.vue -->
<script setup lang="ts">
import { computed } from 'vue'
import SidebarMenu from './SidebarMenu.vue'
import SidebarFooter from './SidebarFooter.vue'

interface Props {
  isOpen: boolean
  isCollapsed: boolean
  width: string
}

const props = defineProps<Props>()
const emit = defineEmits<{
  toggle: []
}>()

const sidebarClasses = computed(() => ({
  'sidebar--open': props.isOpen,
  'sidebar--collapsed': props.isCollapsed
}))
</script>

<template>
  <aside 
    class="sidebar" 
    :class="sidebarClasses"
    :style="{ width }"
  >
    <!-- Logo -->
    <div class="sidebar__header">
      <img src="@/assets/logo.svg" alt="Logo" class="sidebar__logo" />
      <span v-show="!isCollapsed" class="sidebar__title">App Name</span>
    </div>
    
    <!-- Navigation -->
    <nav class="sidebar__nav">
      <SidebarMenu :collapsed="isCollapsed" />
    </nav>
    
    <!-- Footer -->
    <SidebarFooter :collapsed="isCollapsed" />
    
    <!-- Collapse Toggle -->
    <button 
      class="sidebar__toggle"
      @click="emit('toggle')"
    >
      <icon :name="isCollapsed ? 'chevron-right' : 'chevron-left'" />
    </button>
  </aside>
</template>

<style lang="scss" scoped>
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 50;
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: var(--sidebar-bg);
  border-right: 1px solid var(--border-color);
  transition: width 0.3s, transform 0.3s;
  
  @media (max-width: 768px) {
    transform: translateX(-100%);
    
    &--open {
      transform: translateX(0);
    }
  }
  
  &__header {
    display: flex;
    align-items: center;
    padding: 1rem;
    gap: 0.75rem;
  }
  
  &__logo {
    width: 32px;
    height: 32px;
  }
  
  &__nav {
    flex: 1;
    overflow-y: auto;
  }
  
  &__toggle {
    position: absolute;
    right: -12px;
    top: 50%;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: var(--primary);
    color: white;
    display: none;
    
    @media (min-width: 769px) {
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
}
</style>
```

### AuthLayout Example
```vue
<!-- layouts/auth/index.vue -->
<script setup lang="ts">
import AuthFooter from './components/AuthFooter.vue'
</script>

<template>
  <div class="auth-layout">
    <!-- Left: Form Section -->
    <div class="auth-layout__form">
      <div class="auth-layout__logo">
        <img src="@/assets/logo.svg" alt="Logo" />
      </div>
      
      <div class="auth-layout__content">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
      
      <AuthFooter />
    </div>
    
    <!-- Right: Illustration Section (Desktop only) -->
    <div class="auth-layout__illustration">
      <img src="@/assets/auth-illustration.svg" alt="" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.auth-layout {
  display: flex;
  min-height: 100vh;
  
  &__form {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 2rem;
    max-width: 500px;
    margin: 0 auto;
    
    @media (min-width: 1024px) {
      max-width: none;
      flex: 0 0 50%;
    }
  }
  
  &__logo {
    margin-bottom: 2rem;
  }
  
  &__content {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  
  &__illustration {
    display: none;
    
    @media (min-width: 1024px) {
      display: flex;
      flex: 0 0 50%;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, var(--primary-light), var(--primary));
      
      img {
        max-width: 80%;
      }
    }
  }
}
</style>
```

---

## Key Takeaways

1. **Use established patterns** from libraries like Vuetify, Quasar, Naive UI
2. **Organize layouts separately** from regular components
3. **Create dedicated composables** for layout state (useSidebar, useLayout)
4. **Implement responsive behavior** with breakpoint composables
5. **Use route meta** for layout switching
6. **Support multiple layout modes** (collapsed, mini, overlay for mobile)
7. **Persist user preferences** (sidebar state, theme) with localStorage
8. **Keep layouts minimal** - they orchestrate, components implement
9. **Use CSS custom properties** for theming consistency
10. **Follow naming conventions** (PascalCase, descriptive prefixes)

---

## Resources

- [Vuetify Components](https://vuetifyjs.com/en/components/application/)
- [Quasar Layout](https://quasar.dev/layout/layout)
- [Element Plus Container](https://element-plus.org/en-US/component/container.html)
- [Naive UI Layout](https://www.naiveui.com/en-US/os-theme/components/layout)
- [VueUse useBreakpoints](https://vueuse.org/core/useBreakpoints/)
- [vite-plugin-vue-layouts](https://github.com/JohnCampionJr/vite-plugin-vue-layouts)
- [Vue Pure Admin](https://github.com/pure-admin/vue-pure-admin)
- [Vue Vben Admin](https://github.com/vbenjs/vue-vben-admin)
- [Vitesse Template](https://github.com/antfu-collective/vitesse)
