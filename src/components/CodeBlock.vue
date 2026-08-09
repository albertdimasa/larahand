<script setup>
defineProps({
  title: { type: String, default: '' },
  filename: { type: String, default: '' },
  badge: { type: String, default: '' },
  badgeClass: { type: String, default: 'text-slate-500' },
  headerClass: { type: String, default: '' },
})
</script>

<template>
  <div class="flex flex-col my-3">
    <div v-if="filename || badge" class="flex items-center justify-between px-4 py-2 rounded-t-xl text-xs font-mono font-medium border-b border-slate-700/50"
      :class="headerClass || 'bg-slate-800 text-slate-300'">
      <span class="font-bold">{{ filename }}</span>
      <span v-if="badge" :class="badgeClass" class="px-2 py-0.5 rounded bg-slate-900/60 text-[11px] font-semibold">{{ badge }}</span>
    </div>
    <div class="code-block p-5 font-mono text-xs overflow-x-auto shadow-sm relative border border-slate-800"
      :class="filename || badge ? 'rounded-b-xl' : 'rounded-2xl'">
      <div v-if="title" class="flex items-center space-x-2 pb-3 mb-3 border-b border-slate-800 text-slate-400">
        <div class="w-3 h-3 rounded-full bg-rose-500/80"></div>
        <div class="w-3 h-3 rounded-full bg-amber-500/80"></div>
        <div class="w-3 h-3 rounded-full bg-emerald-500/80"></div>
        <span class="pl-2 font-semibold text-slate-300">{{ title }}</span>
      </div>
      <pre class="overflow-x-auto text-slate-300 leading-relaxed whitespace-pre font-mono"><slot /></pre>
    </div>
  </div>
</template>