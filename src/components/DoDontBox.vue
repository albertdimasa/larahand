<script setup>
const props = defineProps({
  type: { type: String, default: 'do' },
})

const variants = {
  do: {
    box: 'bg-emerald-50/80 border-emerald-100',
    label: 'text-emerald-700',
    emoji: '✅',
    title: 'DO:',
  },
  dont: {
    box: 'bg-red-50/80 border-red-100',
    label: 'text-red-700',
    emoji: '❌',
    title: "DON'T:",
  },
}
</script>

<template>
  <div class="p-4 rounded-2xl border" :class="variants[type].box">
    <strong class="font-bold block mb-1" :class="variants[type].label">
      {{ variants[type].emoji }} {{ variants[type].title }}
    </strong>
    <p class="text-slate-600 leading-relaxed">
      <slot />
    </p>
  </div>
</template>