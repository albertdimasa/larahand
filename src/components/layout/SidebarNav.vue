<script setup>
import { useHandbook } from '@/composables/useHandbook'

const { activeSection, setActive } = useHandbook()

const groups = [
  { title: '1. Laravel Actions', color: 'text-rose-500', items: [{ id: 'actions-main', label: 'Panduan Lengkap Actions', hover: 'hover:text-rose-500' }] },
  { title: '2. Laravel Traits', color: 'text-indigo-600', items: [{ id: 'traits-main', label: 'Panduan Lengkap Traits', hover: 'hover:text-indigo-600' }] },
  { title: '3. Service Container', color: 'text-emerald-600', items: [{ id: 'container-main', label: 'Panduan Service Container', hover: 'hover:text-emerald-600' }] },
  { title: '4. Dependency Injection', color: 'text-amber-600', items: [{ id: 'di-main', label: 'Panduan Dependency Injection', hover: 'hover:text-amber-600' }] },
  { title: '5. Services Layer', color: 'text-purple-600', items: [{ id: 'services-main', label: 'Panduan Services Layer', hover: 'hover:text-purple-600' }] },
  { title: '6. Repositories Layer', color: 'text-teal-600', items: [{ id: 'repositories-main', label: 'Panduan Repositories Layer', hover: 'hover:text-teal-600' }] },
  { title: '7. Laravel Reflection', color: 'text-cyan-600', items: [{ id: 'reflection-main', label: 'Panduan Laravel Reflection', hover: 'hover:text-cyan-600' }] },
  { title: '8. N+1 & Eager Loading', color: 'text-orange-600', items: [{ id: 'nplusone-main', label: 'Panduan N+1 Problem', hover: 'hover:text-orange-500' }] },
  { title: '9. Model Observers', color: 'text-sky-600', items: [{ id: 'observers-main', label: 'Panduan Model Observers', hover: 'hover:text-sky-500' }] },
  { title: '10. Events & Listeners', color: 'text-indigo-600', items: [{ id: 'events-main', label: 'Panduan Events & Listeners', hover: 'hover:text-indigo-600' }] },
  { title: '11. Queue & Background Jobs', color: 'text-violet-600', items: [{ id: 'jobs-main', label: 'Panduan Queue & Jobs', hover: 'hover:text-violet-600' }] },
  { title: '12. Form Request & DTO', color: 'text-blue-600', items: [{ id: 'form-dto-main', label: 'Panduan Form Request & DTO', hover: 'hover:text-blue-600' }] },
  { title: '13. API Response & Resources', color: 'text-fuchsia-600', items: [{ id: 'api-response-main', label: 'Panduan API Response & Resources', hover: 'hover:text-fuchsia-600' }] },
  { title: '14. DB Transactions & Race Condition', color: 'text-red-600', items: [{ id: 'db-transactions-main', label: 'Panduan DB Transactions & Locking', hover: 'hover:text-red-600' }] },
  { title: '15. Cache Management', color: 'text-teal-600', items: [{ id: 'cache-main', label: 'Panduan Cache (Redis, File, DB)', hover: 'hover:text-teal-600' }] },
  { title: '16. Middleware', color: 'text-emerald-600', items: [{ id: 'middleware-main', label: 'Panduan HTTP Middleware', hover: 'hover:text-emerald-600' }] },
  { title: '17. Eloquent Lanjutan', color: 'text-sky-600', items: [{ id: 'eloquent-main', label: 'Panduan Eloquent Lanjutan', hover: 'hover:text-sky-600' }] },
  { title: '18. File Upload & Storage', color: 'text-orange-600', items: [{ id: 'upload-main', label: 'Panduan File Upload & Storage', hover: 'hover:text-orange-600' }] },
  { title: '19. Error Handling & Logging', color: 'text-red-600', items: [{ id: 'error-main', label: 'Panduan Error Handling & Logging', hover: 'hover:text-red-600' }] },
  { title: '20. Notifications & Mail', color: 'text-violet-600', items: [{ id: 'notif-main', label: 'Panduan Notifications & Mail', hover: 'hover:text-violet-600' }] },
  { title: '21. PHP Enums', color: 'text-lime-600', items: [{ id: 'enum-main', label: 'Panduan PHP Enums', hover: 'hover:text-lime-600' }] },
]
</script>

<template>
  <nav class="space-y-1 text-sm">
    <button @click="setActive('overview')"
      class="w-full text-left flex items-center px-3 py-2 rounded-xl transition"
      :class="activeSection === 'overview' ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 hover:text-rose-500'">
      🏠 Overview Handbook
    </button>

    <template v-for="group in groups" :key="group.title">
      <div class="pt-2 pb-1 px-3 text-xs font-semibold uppercase tracking-wider" :class="group.color">{{ group.title }}</div>
      <button v-for="item in group.items" :key="item.id" @click="setActive(item.id)"
        class="w-full text-left pl-6 pr-3 py-1.5 rounded-lg text-xs font-medium transition"
        :class="activeSection === item.id ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold' : ['text-slate-600 dark:text-slate-400', 'hover:bg-slate-50', item.hover]">
        {{ item.label }}
      </button>
    </template>
  </nav>
</template>