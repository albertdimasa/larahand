<script setup>
import { useTheme } from '@/composables/useTheme'
import { useHandbook } from '@/composables/useHandbook'

const { dark, toggle } = useTheme()
const { toggleSidebar, mobileOpen } = useHandbook()
</script>

<template>
  <header class="sticky top-0 z-50 bg-white/85 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
      <div class="flex items-center space-x-3 min-w-0">
        <button @click="mobileOpen"
          class="md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center justify-center shrink-0"
          title="Buka Menu">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M4 6h16M4 12h16M4 18h7"></path>
          </svg>
        </button>
        <button @click="toggleSidebar"
          class="hidden md:flex p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center justify-center"
          title="Toggle Sidebar">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M4 6h16M4 12h16M4 18h7"></path>
          </svg>
        </button>
        <div
          class="w-9 h-9 bg-rose-500 rounded-xl flex items-center justify-center text-white font-bold shadow-sm shadow-rose-500/30 shrink-0">
          L
        </div>
        <span class="font-bold tracking-tight text-lg dark:text-white truncate">Laravel Handbook <span class="hidden sm:inline text-xs font-normal text-slate-400 dark:text-slate-500">Architecture & Code Patterns</span></span>
      </div>
      <div class="flex items-center space-x-3 shrink-0">
        <span
          class="hidden sm:inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-900/50">
          Laravel v10 - v13 Ready
        </span>
        <button @click="toggle"
          class="p-2 rounded-xl text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition flex items-center justify-center border border-slate-200/80 dark:border-slate-700"
          title="Switch Theme">
          <span class="text-base leading-none">{{ dark ? '☀️' : '🌙' }}</span>
        </button>
      </div>
    </div>
  </header>
</template>