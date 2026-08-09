<script setup>
import { useHandbook } from '@/composables/useHandbook'

const { setActive } = useHandbook()
</script>

<template>
  <footer class="bg-white border-t border-slate-200/80 py-8 px-6 mt-16 text-center text-xs text-slate-500">
    <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
      <p>&copy; 2026 Laravel Handbook: Laravel Architecture & Code Patterns. Dibuat dengan gaya minimalis.</p>
      <div class="flex items-center space-x-6">
        <button @click="setActive('overview')" class="hover:text-slate-900 transition">Kembali ke Atas</button>
      </div>
    </div>
  </footer>
</template>