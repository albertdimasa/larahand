<script setup>
import { computed } from 'vue'
import { useHandbook } from '@/composables/useHandbook'
import { sectionsList } from '@/data/sectionsList'

const { activeSection, setActive } = useHandbook()

const currentIndex = computed(() => {
  return sectionsList.findIndex(sec => sec.id === activeSection.value)
})

const prevSection = computed(() => {
  if (currentIndex.value > 0) {
    return sectionsList[currentIndex.value - 1]
  }
  return null
})

const nextSection = computed(() => {
  if (currentIndex.value >= 0 && currentIndex.value < sectionsList.length - 1) {
    return sectionsList[currentIndex.value + 1]
  }
  return null
})
</script>

<template>
  <div v-if="currentIndex >= 0" class="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div>
      <button
        v-if="prevSection"
        @click="setActive(prevSection.id)"
        class="w-full text-left p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm transition group flex flex-col justify-between"
      >
        <span class="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center space-x-1">
          <span>←</span>
          <span>Materi Sebelumnya</span>
        </span>
        <span class="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-rose-500 transition">
          {{ prevSection.number }}. {{ prevSection.shortTitle || prevSection.title }}
        </span>
      </button>
      <button
        v-else
        @click="setActive('overview')"
        class="w-full text-left p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm transition group flex flex-col justify-between"
      >
        <span class="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center space-x-1">
          <span>←</span>
          <span>Halaman Utama</span>
        </span>
        <span class="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-rose-500 transition">
          🏠 Overview Handbook
        </span>
      </button>
    </div>

    <div class="sm:text-right">
      <button
        v-if="nextSection"
        @click="setActive(nextSection.id)"
        class="w-full text-right p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm transition group flex flex-col justify-between items-end"
      >
        <span class="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center space-x-1">
          <span>Materi Selanjutnya</span>
          <span>→</span>
        </span>
        <span class="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-rose-500 transition">
          {{ nextSection.number }}. {{ nextSection.shortTitle || nextSection.title }}
        </span>
      </button>
      <button
        v-else
        @click="setActive('overview')"
        class="w-full text-right p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm transition group flex flex-col justify-between items-end"
      >
        <span class="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center space-x-1">
          <span>Selesai</span>
          <span>🎉</span>
        </span>
        <span class="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-rose-500 transition">
          🏠 Kembali ke Overview
        </span>
      </button>
    </div>
  </div>
</template>
