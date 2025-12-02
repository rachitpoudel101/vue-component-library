# Vue 3 Layout Components Library

A professional, production-ready Vue 3 component library providing a complete layout system with multiple layout types, reusable components, and composables—designed to share across internal projects following industry best practices.

## 📋 Project Overview

| Attribute | Value |
|-----------|-------|
| **Framework** | Vue 3.4+ |
| **Build Tool** | Vite 5+ |
| **Language** | TypeScript (strict mode) |
| **Styling** | CSS Variables + Scoped Styles |
| **Package Type** | ES Module + UMD |
| **Architecture** | Layered (Layouts → Components → Composables) |

---

## 🎯 Objectives

- Provide a **complete layout system** with multiple layout types (Dashboard, Auth, Public, etc.)
- Extract shared layout components into a standalone, versioned package
- Promote consistency across three internal Vue 3 projects
- Reduce code duplication and simplify future maintenance
- Provide full TypeScript support with exported types
- Enable theming via CSS custom properties
- Support **route-based layout switching** via meta fields
- Include **composables** for layout state management (sidebar, theme, breakpoints)

---

## 📁 Project Structure

```
vue-layout-components/
├── src/
│   ├── layouts/                        # Full-page layout wrappers
│   │   ├── DashboardLayout.vue         # Admin panel layout (sidebar + navbar + footer)
│   │   ├── AuthLayout.vue              # Centered card layout (login, register)
│   │   ├── PublicLayout.vue            # Marketing pages (navbar + footer only)
│   │   ├── BlankLayout.vue             # Minimal wrapper (print, embeds)
│   │   ├── ErrorLayout.vue             # Error pages (404, 500)
│   │   └── index.ts                    # Layout exports
│   ├── components/                     # Reusable building blocks
│   │   ├── AppSidebar/
│   │   │   ├── AppSidebar.vue          # Main sidebar component
│   │   │   ├── AppSidebarItem.vue      # Navigation item
│   │   │   ├── AppSidebarGroup.vue     # Collapsible group
│   │   │   └── index.ts
│   │   ├── AppNavbar/
│   │   │   ├── AppNavbar.vue           # Top navigation bar
│   │   │   └── index.ts
│   │   ├── AppFooter/
│   │   │   ├── AppFooter.vue           # Page footer
│   │   │   └── index.ts
│   │   ├── AppBreadcrumbs/
│   │   │   ├── AppBreadcrumbs.vue      # Breadcrumb navigation
│   │   │   └── index.ts
│   │   ├── AppLogo/
│   │   │   ├── AppLogo.vue             # Brand logo component
│   │   │   └── index.ts
│   │   ├── AppContent/
│   │   │   ├── AppContent.vue          # Main content wrapper
│   │   │   └── index.ts
│   │   └── index.ts                    # Component exports
│   ├── composables/                    # Shared logic/state
│   │   ├── useLayout.ts                # Layout state & configuration
│   │   ├── useSidebar.ts               # Sidebar collapsed/open state
│   │   ├── useTheme.ts                 # Dark/light mode toggle
│   │   ├── useBreakpoints.ts           # Responsive breakpoint detection
│   │   └── index.ts                    # Composable exports
│   ├── styles/
│   │   ├── variables.css               # CSS custom properties (theming)
│   │   └── base.css                    # Base/reset styles
│   ├── types/
│   │   └── index.ts                    # Shared TypeScript interfaces
│   └── index.ts                        # Library entry point
├── dev/                                # Development playground
│   ├── App.vue
│   ├── main.ts
│   ├── router.ts                       # Demo routes with layout switching
│   └── pages/                          # Demo pages
│       ├── DashboardPage.vue
│       ├── LoginPage.vue
│       └── NotFoundPage.vue
├── dist/                               # Build output (generated)
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── .npmignore
└── README.md
```

---

## 🏗️ Architecture Overview

### Component Hierarchy

```
App.vue
└── LayoutResolver (dynamic component based on route.meta.layout)
    ├── DashboardLayout
    │   ├── AppNavbar
    │   ├── AppSidebar
    │   │   ├── AppLogo
    │   │   ├── AppSidebarGroup
    │   │   └── AppSidebarItem
    │   ├── AppContent
    │   │   ├── AppBreadcrumbs
    │   │   └── <router-view /> (Page)
    │   └── AppFooter
    ├── AuthLayout
    │   └── <router-view /> (Login/Register Page)
    ├── PublicLayout
    │   ├── AppNavbar
    │   ├── AppContent
    │   │   └── <router-view /> (Marketing Page)
    │   └── AppFooter
    ├── BlankLayout
    │   └── <router-view />
    └── ErrorLayout
        └── Error content (404/500)
```

### Layout Types

| Layout | Use Case | Components Used |
|--------|----------|-----------------|
| **DashboardLayout** | Admin panels, data-heavy apps | Navbar + Sidebar + Content + Footer |
| **AuthLayout** | Login, register, forgot password | Centered card, minimal chrome |
| **PublicLayout** | Marketing, landing pages | Navbar + Content + Footer (no sidebar) |
| **BlankLayout** | Print views, embeds, iframes | No chrome, just content |
| **ErrorLayout** | 404, 500, maintenance pages | Centered error display |

---

## 🧩 Components Specification

### Layouts

#### DashboardLayout

Full admin layout with sidebar navigation.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `sidebarCollapsed` | `boolean` | `false` | Initial sidebar state |
| `sidebarPosition` | `'left' \| 'right'` | `'left'` | Sidebar position |
| `fixedNavbar` | `boolean` | `true` | Fixed navbar at top |
| `fixedSidebar` | `boolean` | `true` | Fixed sidebar |
| `showFooter` | `boolean` | `true` | Show footer |

| Slot | Description |
|------|-------------|
| `default` | Main content (router-view) |
| `navbar-left` | Navbar left section |
| `navbar-right` | Navbar right section |
| `sidebar-header` | Sidebar header (logo area) |
| `sidebar-footer` | Sidebar footer (user profile) |

#### AuthLayout

Centered layout for authentication pages.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `maxWidth` | `string` | `'400px'` | Card max width |
| `showLogo` | `boolean` | `true` | Show logo above card |
| `backgroundVariant` | `'default' \| 'gradient' \| 'pattern'` | `'default'` | Background style |

| Slot | Description |
|------|-------------|
| `default` | Auth form content |
| `logo` | Custom logo |
| `footer` | Footer links (terms, privacy) |

#### PublicLayout

Marketing/landing page layout without sidebar.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `transparentNavbar` | `boolean` | `false` | Transparent navbar on scroll |
| `fixedNavbar` | `boolean` | `true` | Fixed navbar |
| `showFooter` | `boolean` | `true` | Show footer |

#### BlankLayout

Minimal wrapper for special pages.

| Slot | Description |
|------|-------------|
| `default` | Page content |

#### ErrorLayout

Error page layout (404, 500).

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `code` | `string \| number` | `'404'` | Error code to display |
| `title` | `string` | `'Page Not Found'` | Error title |
| `description` | `string` | `''` | Error description |
| `showHomeButton` | `boolean` | `true` | Show "Go Home" button |

---

### Components

#### AppSidebar

Collapsible sidebar navigation component.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `collapsed` | `boolean` | `false` | Whether sidebar is collapsed |
| `width` | `string` | `'260px'` | Expanded width |
| `collapsedWidth` | `string` | `'68px'` | Collapsed width |
| `rail` | `boolean` | `false` | Rail mode (icons only, expand on hover) |

| Slot | Description |
|------|-------------|
| `default` | Navigation items |
| `header` | Logo/brand area |
| `footer` | User profile area |

| Event | Payload | Description |
|-------|---------|-------------|
| `update:collapsed` | `boolean` | Collapse state changed |

#### AppSidebarItem

Navigation item for sidebar.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `to` | `string \| RouteLocationRaw` | — | Router link destination |
| `icon` | `string` | — | Icon name/class |
| `label` | `string` | — | Item label |
| `badge` | `string \| number` | — | Badge content |
| `active` | `boolean` | `false` | Force active state |

#### AppSidebarGroup

Collapsible group of sidebar items.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | — | Group label |
| `icon` | `string` | — | Group icon |
| `expanded` | `boolean` | `false` | Initial expanded state |

| Slot | Description |
|------|-------------|
| `default` | Child AppSidebarItem components |

#### AppNavbar

Top navigation bar.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `height` | `string` | `'64px'` | Navbar height |
| `fixed` | `boolean` | `true` | Fixed to top |
| `bordered` | `boolean` | `true` | Show bottom border |
| `shadow` | `boolean` | `false` | Show drop shadow |
| `transparent` | `boolean` | `false` | Transparent background |

| Slot | Description |
|------|-------------|
| `left` | Left section (menu toggle, logo) |
| `center` | Center section (search, etc.) |
| `right` | Right section (actions, profile) |

#### AppFooter

Page footer component.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `height` | `string` | `'60px'` | Footer height |
| `fixed` | `boolean` | `false` | Fixed to bottom |
| `bordered` | `boolean` | `true` | Show top border |

| Slot | Description |
|------|-------------|
| `default` | Footer content |
| `left` | Left section |
| `center` | Center section |
| `right` | Right section |

#### AppBreadcrumbs

Breadcrumb navigation from route.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `homeIcon` | `string` | `'home'` | Home icon |
| `separator` | `string` | `'/'` | Separator character |
| `items` | `BreadcrumbItem[]` | `[]` | Manual items (auto-generated from route if empty) |

#### AppLogo

Brand logo component.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `src` | `string` | — | Logo image source |
| `alt` | `string` | `'Logo'` | Alt text |
| `collapsed` | `boolean` | `false` | Show collapsed variant |
| `collapsedSrc` | `string` | — | Collapsed logo source |

#### AppContent

Main content wrapper with proper spacing.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `padded` | `boolean` | `true` | Apply padding |
| `maxWidth` | `string` | `'none'` | Max content width |
| `centered` | `boolean` | `false` | Center content horizontally |

| Slot | Description |
|------|-------------|
| `default` | Page content |

---

## 🔧 Composables

### useSidebar

Manage sidebar state across the application.

```typescript
import { useSidebar } from '@your-org/vue-layout-components'

const { 
  isCollapsed,      // Ref<boolean> - current state
  isOpen,           // Ref<boolean> - mobile drawer state
  toggle,           // () => void - toggle collapsed
  open,             // () => void - open mobile drawer
  close,            // () => void - close mobile drawer
  setCollapsed      // (value: boolean) => void
} = useSidebar()
```

### useTheme

Manage dark/light theme with system preference support.

```typescript
import { useTheme } from '@your-org/vue-layout-components'

const {
  theme,            // Ref<'light' | 'dark' | 'system'>
  isDark,           // ComputedRef<boolean> - resolved dark state
  toggle,           // () => void - toggle theme
  setTheme          // (theme: 'light' | 'dark' | 'system') => void
} = useTheme()
```

### useBreakpoints

Reactive breakpoint detection.

```typescript
import { useBreakpoints } from '@your-org/vue-layout-components'

const {
  current,          // Ref<'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'>
  isMobile,         // ComputedRef<boolean> - xs or sm
  isTablet,         // ComputedRef<boolean> - md
  isDesktop,        // ComputedRef<boolean> - lg or above
  isGreaterThan,    // (bp: Breakpoint) => boolean
  isLessThan        // (bp: Breakpoint) => boolean
} = useBreakpoints()
```

### useLayout

Central layout configuration and state.

```typescript
import { useLayout } from '@your-org/vue-layout-components'

const {
  currentLayout,    // Ref<string> - current layout name
  layoutConfig,     // Ref<LayoutConfig> - layout settings
  setLayout,        // (name: string) => void
  updateConfig      // (config: Partial<LayoutConfig>) => void
} = useLayout()
```

---

## 🎨 Theming System

The library uses CSS custom properties for theming. Override these variables to customize appearance:

```css
:root {
  /* Colors - Primary */
  --color-primary: #3b82f6;
  --color-primary-hover: #2563eb;
  --color-primary-active: #1d4ed8;
  
  /* Colors - Neutral */
  --color-bg: #f9fafb;
  --color-bg-elevated: #ffffff;
  --color-text: #111827;
  --color-text-muted: #6b7280;
  --color-border: #e5e7eb;
  
  /* Layout */
  --layout-bg: var(--color-bg);
  --layout-text: var(--color-text);
  
  /* Navbar */
  --navbar-height: 64px;
  --navbar-bg: var(--color-bg-elevated);
  --navbar-border: var(--color-border);
  --navbar-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  
  /* Sidebar */
  --sidebar-width: 260px;
  --sidebar-collapsed-width: 68px;
  --sidebar-bg: var(--color-bg-elevated);
  --sidebar-border: var(--color-border);
  --sidebar-transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  --sidebar-item-hover-bg: rgba(0, 0, 0, 0.04);
  --sidebar-item-active-bg: rgba(59, 130, 246, 0.1);
  --sidebar-item-active-color: var(--color-primary);
  
  /* Footer */
  --footer-height: 60px;
  --footer-bg: var(--color-bg-elevated);
  --footer-border: var(--color-border);
  
  /* Content */
  --content-padding: 1.5rem;
  --content-max-width: 1280px;
  
  /* Auth Layout */
  --auth-card-bg: var(--color-bg-elevated);
  --auth-card-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --auth-card-radius: 12px;
  
  /* Transitions */
  --transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-normal: 300ms cubic-bezier(0.4, 0, 0.2, 1);
  
  /* Breakpoints (for reference in JS) */
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
  --breakpoint-2xl: 1536px;
}

/* Dark Theme */
[data-theme="dark"] {
  --color-bg: #0f172a;
  --color-bg-elevated: #1e293b;
  --color-text: #f1f5f9;
  --color-text-muted: #94a3b8;
  --color-border: #334155;
  
  --sidebar-item-hover-bg: rgba(255, 255, 255, 0.04);
  --sidebar-item-active-bg: rgba(59, 130, 246, 0.2);
  
  --auth-card-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3);
}
```

---

## 📦 Installation

### From npm (after publishing)

```bash
npm install @your-org/vue-layout-components
```

### From GitHub Packages

```bash
npm install @your-org/vue-layout-components --registry=https://npm.pkg.github.com
```

### Local Development (npm link)

```bash
# In this library directory
npm link

# In your project
npm link @your-org/vue-layout-components
```

---

## 🚀 Usage

### Route-Based Layout Switching (Recommended)

```typescript
// router.ts
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/dashboard',
    component: () => import('./pages/Dashboard.vue'),
    meta: { layout: 'dashboard' }
  },
  {
    path: '/login',
    component: () => import('./pages/Login.vue'),
    meta: { layout: 'auth' }
  },
  {
    path: '/about',
    component: () => import('./pages/About.vue'),
    meta: { layout: 'public' }
  },
  {
    path: '/:pathMatch(.*)*',
    component: () => import('./pages/NotFound.vue'),
    meta: { layout: 'error' }
  }
]
```

```vue
<!-- App.vue -->
<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { 
  DashboardLayout, 
  AuthLayout, 
  PublicLayout, 
  BlankLayout, 
  ErrorLayout 
} from '@your-org/vue-layout-components'

const route = useRoute()

const layouts = {
  dashboard: DashboardLayout,
  auth: AuthLayout,
  public: PublicLayout,
  blank: BlankLayout,
  error: ErrorLayout
}

const currentLayout = computed(() => {
  const layoutName = route.meta.layout as string || 'dashboard'
  return layouts[layoutName] || DashboardLayout
})
</script>

<template>
  <component :is="currentLayout">
    <router-view />
  </component>
</template>
```

### Global Registration (Plugin)

```typescript
// main.ts
import { createApp } from 'vue'
import App from './App.vue'
import VueLayoutComponents from '@your-org/vue-layout-components'
import '@your-org/vue-layout-components/style.css'

const app = createApp(App)
app.use(VueLayoutComponents)
app.mount('#app')
```

### Individual Component Imports

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { 
  DashboardLayout, 
  AppSidebar, 
  AppSidebarItem,
  AppSidebarGroup,
  useSidebar,
  useTheme
} from '@your-org/vue-layout-components'
import '@your-org/vue-layout-components/style.css'

const { isCollapsed, toggle } = useSidebar()
const { isDark, toggle: toggleTheme } = useTheme()
</script>

<template>
  <DashboardLayout>
    <template #navbar-left>
      <button @click="toggle">☰</button>
    </template>
    
    <template #navbar-right>
      <button @click="toggleTheme">
        {{ isDark ? '☀️' : '🌙' }}
      </button>
    </template>
    
    <template #sidebar-header>
      <AppLogo src="/logo.svg" />
    </template>
    
    <template #default>
      <AppSidebar v-model:collapsed="isCollapsed">
        <AppSidebarItem to="/dashboard" icon="home" label="Dashboard" />
        <AppSidebarGroup label="Management" icon="folder">
          <AppSidebarItem to="/users" icon="users" label="Users" />
          <AppSidebarItem to="/settings" icon="cog" label="Settings" />
        </AppSidebarGroup>
      </AppSidebar>
    </template>
    
    <!-- Page content from router-view -->
    <router-view />
  </DashboardLayout>
</template>
```

### Using AuthLayout for Login

```vue
<!-- LoginPage.vue -->
<script setup lang="ts">
import { ref } from 'vue'
</script>

<template>
  <!-- AuthLayout is applied via route.meta.layout -->
  <div class="login-form">
    <h1>Welcome Back</h1>
    <form @submit.prevent="handleLogin">
      <input v-model="email" type="email" placeholder="Email" />
      <input v-model="password" type="password" placeholder="Password" />
      <button type="submit">Sign In</button>
    </form>
  </div>
</template>
```

---

## 🛠️ Development

### Prerequisites

- Node.js 18+
- npm 9+ or pnpm

### Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build library
npm run build

# Type check
npm run typecheck
```

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with playground |
| `npm run build` | Build library for production |
| `npm run preview` | Preview production build |
| `npm run typecheck` | Run TypeScript type checking |

---

## 📤 Publishing

### To npm

```bash
npm login
npm run build
npm publish --access public
```

### To GitHub Packages

1. Add to `package.json`:
```json
{
  "publishConfig": {
    "registry": "https://npm.pkg.github.com"
  }
}
```

2. Create `.npmrc`:
```
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
@your-org:registry=https://npm.pkg.github.com
```

3. Publish:
```bash
npm publish
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit changes: `git commit -m 'Add my feature'`
4. Push to branch: `git push origin feature/my-feature`
5. Open a Pull Request

### Code Style

- Use Composition API with `<script setup>`
- Define props with `defineProps<T>()` and `withDefaults()`
- Export types for all component props
- Use CSS variables for themeable properties
- Write meaningful commit messages

---

## 📊 Implementation Progress

### Phase 1: Project Setup
- [x] Initialize package.json with dependencies
- [x] Configure vite.config.ts for library build
- [x] Set up tsconfig.json with strict TypeScript
- [x] Create tsconfig.node.json for Vite config

### Phase 2: Styling Foundation
- [x] Create CSS variables file (variables.css)
- [x] Create base styles (base.css)

### Phase 3: Composables Development
- [x] Implement useSidebar composable
- [x] Implement useTheme composable
- [x] Implement useBreakpoints composable
- [x] Implement useLayout composable

### Phase 4: Base Components
- [x] Implement AppNavbar component
- [x] Implement AppSidebar component
- [x] Implement AppSidebarItem component
- [x] Implement AppSidebarGroup component
- [x] Implement AppFooter component
- [x] Implement AppBreadcrumbs component
- [x] Implement AppLogo component
- [x] Implement AppContent component

### Phase 5: Layout Components
- [x] Implement DashboardLayout
- [x] Implement AuthLayout
- [x] Implement PublicLayout
- [x] Implement BlankLayout
- [x] Implement ErrorLayout

### Phase 6: Library Entry Point
- [x] Create main index.ts with all exports
- [x] Export TypeScript types
- [x] Create Vue plugin for global registration

### Phase 7: Development Environment
- [x] Create dev playground (dev/main.ts, dev/App.vue)
- [x] Create demo router with layout switching
- [x] Create demo pages (Dashboard, Login, NotFound)
- [x] Test all components in playground

### Phase 8: Build & Publish Configuration
- [x] Configure package.json exports
- [x] Create .npmignore
- [x] Test production build
- [x] Verify TypeScript declarations

### Phase 9: Documentation & Finalization
- [x] Complete README with examples
- [x] Add inline code documentation
- [x] Final testing and validation

---

## 📄 License

MIT © Your Organization

---

## 📞 Support

For issues and feature requests, please use the GitHub issue tracker.
