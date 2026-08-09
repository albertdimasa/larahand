<script setup>
import { useHandbook } from '@/composables/useHandbook'
import SidebarNav from '@/components/layout/SidebarNav.vue'

const { sidebarCollapsed, toggleSidebar } = useHandbook()
</script>

<template>
  <aside
    id="sidebar"
    class="hidden w-64 shrink-0 transition-all duration-300 ease-in-out md:block"
    :class="sidebarCollapsed ? 'md:hidden' : ''"
  >
    <div class="sticky top-24 bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm">
      <div class="flex items-center justify-between mb-3 px-3">
        <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Daftar Materi</span>
        <button @click="toggleSidebar"
          class="text-slate-400 hover:text-slate-600 text-xs font-medium md:flex hidden items-center space-x-1"
          title="Collapse Sidebar">
          <span>Sembunyikan</span>
        </button>
      </div>
      <SidebarNav />
    </div>
  </aside>
</template>