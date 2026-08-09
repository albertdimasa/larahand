<script setup>
const props = defineProps({
  tone: { type: String, default: 'rose' },
})

const tones = {
  rose: 'from-rose-500/10 via-rose-500/5 border-rose-500 bg-gradient-to-r to-transparent',
  indigo: 'from-indigo-600/10 via-indigo-600/5 border-indigo-600 bg-gradient-to-r to-transparent',
  emerald: 'from-emerald-600/10 via-emerald-600/5 border-emerald-600 bg-gradient-to-r to-transparent',
  amber: 'from-amber-600/10 via-amber-600/5 border-amber-600 bg-gradient-to-r to-transparent',
  purple: 'from-purple-600/10 via-purple-600/5 border-purple-600 bg-gradient-to-r to-transparent',
  teal: 'from-teal-600/10 via-teal-600/5 border-teal-600 bg-gradient-to-r to-transparent',
  cyan: 'from-cyan-600/10 via-cyan-600/5 border-cyan-600 bg-gradient-to-r to-transparent',
  orange: 'from-orange-500/10 via-orange-500/5 border-orange-500 bg-gradient-to-r to-transparent',
  orange600: 'from-orange-600/10 via-orange-600/5 border-orange-600 bg-gradient-to-r to-transparent',
  sky: 'from-sky-500/10 via-sky-500/5 border-sky-500 bg-gradient-to-r to-transparent',
  sky600: 'from-sky-600/10 via-sky-600/5 border-sky-600 bg-gradient-to-r to-transparent',
  blue: 'from-blue-600/10 via-blue-600/5 border-blue-600 bg-gradient-to-r to-transparent',
  violet: 'from-violet-600/10 via-violet-600/5 border-violet-600 bg-gradient-to-r to-transparent',
  red: 'from-red-600/10 via-red-600/5 border-red-600 bg-gradient-to-r to-transparent',
  fuchsia: 'from-fuchsia-600/10 via-fuchsia-600/5 border-fuchsia-600 bg-gradient-to-r to-transparent',
  lime: 'from-lime-600/10 via-lime-600/5 border-lime-600 bg-gradient-to-r to-transparent',
}

const label = {
  rose: 'text-rose-600',
  indigo: 'text-indigo-600',
  emerald: 'text-emerald-600',
  amber: 'text-amber-600',
  purple: 'text-purple-600',
  teal: 'text-teal-600',
  cyan: 'text-cyan-600',
  orange: 'text-orange-500',
  orange600: 'text-orange-600',
  sky: 'text-sky-500',
  sky600: 'text-sky-600',
  blue: 'text-blue-600',
  violet: 'text-violet-600',
  red: 'text-red-600',
  fuchsia: 'text-fuchsia-600',
  lime: 'text-lime-600',
}
</script>

<template>
  <div class="border-l-4 p-4 sm:p-5 rounded-2xl mb-8" :class="[tones[tone]]">
    <div class="flex items-center space-x-2 font-semibold mb-2 text-sm" :class="label[tone]">
      <span><slot name="label" /></span>
    </div>
    <p class="text-xs text-slate-600 leading-relaxed mb-0">
      <slot />
    </p>
  </div>
</template>