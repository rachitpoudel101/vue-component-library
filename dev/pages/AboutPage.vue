<template>
  <div style="padding: 4rem 2rem; text-align: center;">
    <h1 style="font-size: 2.5rem; font-weight: 700; margin-bottom: 1rem;">
      About Vue Layouts
    </h1>
    
    <p style="color: var(--vl-text-secondary); max-width: 600px; margin: 0 auto 2rem; font-size: 1.125rem; line-height: 1.7;">
      A professional Vue 3 component library providing a complete layout system 
      with multiple layout types, reusable components, and composables.
    </p>

    <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap; margin-bottom: 3rem;">
      <router-link 
        to="/dashboard"
        style="
          padding: 0.75rem 1.5rem;
          background: var(--vl-color-primary);
          color: white;
          border-radius: var(--vl-radius-md);
          font-weight: 500;
          text-decoration: none;
        "
      >
        View Dashboard
      </router-link>
      <router-link 
        to="/login"
        style="
          padding: 0.75rem 1.5rem;
          background: var(--vl-bg-elevated);
          color: var(--vl-text-primary);
          border: 1px solid var(--vl-border-color);
          border-radius: var(--vl-radius-md);
          font-weight: 500;
          text-decoration: none;
        "
      >
        Try Auth Layout
      </router-link>
    </div>

    <!-- Features -->
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem; max-width: 900px; margin: 0 auto; text-align: left;">
      <div style="background: var(--vl-bg-elevated); padding: 1.5rem; border-radius: var(--vl-radius-lg); border: 1px solid var(--vl-border-color);">
        <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">🎨</div>
        <h3 style="font-weight: 600; margin-bottom: 0.5rem;">CSS Variables Theming</h3>
        <p style="color: var(--vl-text-secondary); font-size: 0.875rem;">
          Fully customizable via CSS custom properties. Override colors, dimensions, and more.
        </p>
      </div>
      
      <div style="background: var(--vl-bg-elevated); padding: 1.5rem; border-radius: var(--vl-radius-lg); border: 1px solid var(--vl-border-color);">
        <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">📱</div>
        <h3 style="font-weight: 600; margin-bottom: 0.5rem;">Responsive Design</h3>
        <p style="color: var(--vl-text-secondary); font-size: 0.875rem;">
          Mobile-first approach with automatic sidebar drawer on small screens.
        </p>
      </div>
      
      <div style="background: var(--vl-bg-elevated); padding: 1.5rem; border-radius: var(--vl-radius-lg); border: 1px solid var(--vl-border-color);">
        <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">🔧</div>
        <h3 style="font-weight: 600; margin-bottom: 0.5rem;">Composables</h3>
        <p style="color: var(--vl-text-secondary); font-size: 0.875rem;">
          useSidebar, useTheme, useBreakpoints, and useLayout for state management.
        </p>
      </div>
    </div>
  </div>
</template>
