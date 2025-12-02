<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const name = ref('')
const email = ref('')
const password = ref('')

function handleRegister() {
  // Demo: just redirect to dashboard
  router.push('/dashboard')
}
</script>

<template>
  <div>
    <h1 style="font-size: 1.5rem; font-weight: 600; text-align: center; margin-bottom: 0.5rem;">
      Create Account
    </h1>
    <p style="color: var(--vl-text-secondary); text-align: center; margin-bottom: 2rem;">
      Get started with your free account
    </p>
    
    <form @submit.prevent="handleRegister">
      <div style="margin-bottom: 1rem;">
        <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Name</label>
        <input 
          v-model="name"
          type="text" 
          placeholder="John Doe"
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
      
      <div style="margin-bottom: 1rem;">
        <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Email</label>
        <input 
          v-model="email"
          type="email" 
          placeholder="you@example.com"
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
        <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Password</label>
        <input 
          v-model="password"
          type="password" 
          placeholder="••••••••"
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
      
      <button 
        type="submit"
        style="
          width: 100%;
          padding: 0.75rem 1.5rem;
          background: var(--vl-color-primary);
          color: white;
          border: none;
          border-radius: var(--vl-radius-md);
          font-weight: 500;
          cursor: pointer;
          margin-bottom: 1rem;
        "
      >
        Create Account
      </button>
      
      <p style="text-align: center; color: var(--vl-text-secondary); font-size: 0.875rem;">
        Already have an account? 
        <router-link to="/login" style="color: var(--vl-color-primary);">Sign in</router-link>
      </p>
    </form>
  </div>
</template>
