<script setup>
import { ref, computed } from 'vue'
import { useHandbook } from '@/composables/useHandbook'
import { sectionsList } from '@/data/sectionsList'

const { activeSection, setActive } = useHandbook()
const searchQuery = ref('')

const filteredSections = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  if (!query) return sectionsList
  return sectionsList.filter(sec => 
    sec.title.toLowerCase().includes(query) ||
    sec.description.toLowerCase().includes(query) ||
    sec.summary.toLowerCase().includes(query) ||
    sec.sidebarTitle.toLowerCase().includes(query) ||
    sec.label.toLowerCase().includes(query)
  )
})
</script>

<template>
  <div class="space-y-3 text-sm">
    <div class="px-1">
      <div class="relative">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Cari materi (misal: redis, dto)..."
          class="w-full px-3 py-1.5 pl-8 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200/60 dark:border-slate-700/60 focus:border-rose-500 focus:outline-none transition"
        />
        <svg class="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
    </div>

    <nav class="space-y-1">
      <button @click="setActive('overview')"
        class="w-full text-left flex items-center px-3 py-2 rounded-xl transition"
        :class="activeSection === 'overview' ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 hover:text-rose-500'">
        🏠 Overview Handbook
      </button>

      <div v-if="filteredSections.length === 0" class="px-3 py-4 text-xs text-slate-400 text-center">
        Materi tidak ditemukan
      </div>

      <template v-for="sec in filteredSections" :key="sec.id">
        <div class="pt-2 pb-1 px-3 text-xs font-semibold uppercase tracking-wider" :class="sec.textColor">{{ sec.sidebarTitle }}</div>
        <button @click="setActive(sec.id)"
          class="w-full text-left pl-6 pr-3 py-1.5 rounded-lg text-xs font-medium transition"
          :class="activeSection === sec.id ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold' : ['text-slate-600 dark:text-slate-400', 'hover:bg-slate-50', sec.hoverColor]">
          {{ sec.label }}
        </button>
      </template>
    </nav>
  </div>
</template>