<script setup>
import { useHandbook } from '@/composables/useHandbook'
import { sectionsList } from '@/data/sectionsList'

const { activeSection, setActive } = useHandbook()
</script>

<template>
  <nav class="space-y-1 text-sm">
    <button @click="setActive('overview')"
      class="w-full text-left flex items-center px-3 py-2 rounded-xl transition"
      :class="activeSection === 'overview' ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 hover:text-rose-500'">
      🏠 Overview Handbook
    </button>

    <template v-for="sec in sectionsList" :key="sec.id">
      <div class="pt-2 pb-1 px-3 text-xs font-semibold uppercase tracking-wider" :class="sec.textColor">{{ sec.sidebarTitle }}</div>
      <button @click="setActive(sec.id)"
        class="w-full text-left pl-6 pr-3 py-1.5 rounded-lg text-xs font-medium transition"
        :class="activeSection === sec.id ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold' : ['text-slate-600 dark:text-slate-400', 'hover:bg-slate-50', sec.hoverColor]">
        {{ sec.label }}
      </button>
    </template>
  </nav>
</template>