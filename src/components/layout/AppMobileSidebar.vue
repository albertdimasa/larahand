<script setup>
import { useHandbook } from '@/composables/useHandbook'
import SidebarNav from '@/components/layout/SidebarNav.vue'

const { mobileSidebarOpen, mobileClose } = useHandbook()
</script>

<template>
  <Transition name="drawer">
    <div v-if="mobileSidebarOpen" class="md:hidden fixed inset-0 z-40">
      <div class="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" @click="mobileClose"></div>
      <aside class="absolute inset-y-0 left-0 w-[18rem] max-w-[85vw] bg-white dark:bg-slate-950 shadow-2xl overflow-y-auto p-4">
        <div class="flex items-center justify-between mb-3 px-3">
          <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Daftar Materi</span>
          <button @click="mobileClose"
            class="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            title="Tutup Menu">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
        <SidebarNav />
      </aside>
    </div>
  </Transition>
</template>

<style scoped>
.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.25s ease;
}

.drawer-enter-active aside,
.drawer-leave-active aside {
  transition: transform 0.25s ease;
}

.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}

.drawer-enter-from aside,
.drawer-leave-to aside {
  transform: translateX(-100%);
}
</style>