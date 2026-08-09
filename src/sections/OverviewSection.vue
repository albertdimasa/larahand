<script setup>
import { useHandbook } from '@/composables/useHandbook'
import { sectionsList } from '@/data/sectionsList'

const { setActive } = useHandbook()
</script>

<template>
  <section class="content-section mb-16">
    <div class="inline-flex items-center space-x-2 px-3 py-1 bg-slate-200/60 rounded-full text-xs font-semibold text-slate-700 mb-6">
      <span>⚡ Panduan Arsitektur & Pola Kode Laravel</span>
    </div>
    <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
      Panduan Arsitektur & Pola Kode <span class="text-rose-500">Laravel</span>
    </h1>
    <p class="text-base text-slate-600 mb-8 leading-relaxed">
      Dokumentasi komprehensif ini dirancang khusus untuk membantu Anda memahami pemisahan logika bisnis
      melalui single-action classes, penggunaan ulang perilaku lewat PHP Traits, manajemen objek via
      Service Container, penerapan Dependency Injection, pengelolaan logika bisnis kompleks via Services
      Layer, abstraksi akses database lewat Repositories Layer, auto-wiring via PHP Reflection API,
      pemecahan N+1 Query Problem, hingga arsitektur terdekopel berbasis Model Observers, Events &
      Listeners, serta Queue Jobs di Laravel.
    </p>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 mb-12">
      <div v-for="s in sectionsList" :key="s.id" @click="setActive(s.id)"
        class="cursor-pointer bg-white p-6 rounded-2xl border border-slate-200 shadow-sm transition group"
        :class="s.cardClass">
        <div
          class="w-10 h-10 rounded-xl font-bold flex items-center justify-center text-lg mb-4 transition"
          :class="[s.numClass, 'group-hover:text-white']">
          {{ s.number }}
        </div>
        <h3 class="text-lg font-bold text-slate-900 mb-2">{{ s.shortTitle || s.title }}</h3>
        <p class="text-xs text-slate-600 leading-relaxed">{{ s.description }}</p>
      </div>
    </div>

    <div class="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Ringkasan Penggunaan Materi 1-21</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-xs">
        <div v-for="s in sectionsList" :key="s.number" class="p-4 bg-slate-50 rounded-2xl border border-slate-100">
          <strong class="font-semibold text-sm block mb-1" :class="s.textColor">{{ s.number }}. {{ s.shortTitle || s.title }}</strong>
          <p class="text-slate-600 leading-relaxed">{{ s.summary }}</p>
        </div>
      </div>
    </div>
  </section>
</template>