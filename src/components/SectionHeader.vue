<script setup>
defineProps({
  number: { type: [Number, String], required: true },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  bgClass: { type: String, default: 'bg-indigo-600 shadow-indigo-600/30' },
})
</script>

<template>
  <div class="flex items-center space-x-3 mb-8">
    <div class="w-10 h-10 rounded-xl text-white font-bold flex items-center justify-center text-lg shadow-sm"
      :class="bgClass">
      {{ number }}
    </div>
    <div>
      <h2 class="text-2xl font-bold tracking-tight text-slate-900">{{ title }}</h2>
      <p v-if="description" class="text-sm text-slate-500">{{ description }}</p>
    </div>
  </div>
</template>
