<script setup>
import { useHandbook } from '@/composables/useHandbook'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import AppMobileSidebar from '@/components/layout/AppMobileSidebar.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import SectionFooter from '@/components/SectionFooter.vue'
import OverviewSection from '@/sections/OverviewSection.vue'
import ActionsSection from '@/sections/ActionsSection.vue'
import TraitsSection from '@/sections/TraitsSection.vue'
import ContainerSection from '@/sections/ContainerSection.vue'
import DiSection from '@/sections/DiSection.vue'
import ServicesSection from '@/sections/ServicesSection.vue'
import RepositoriesSection from '@/sections/RepositoriesSection.vue'
import ReflectionSection from '@/sections/ReflectionSection.vue'
import NPlusOneSection from '@/sections/NPlusOneSection.vue'
import ObserversSection from '@/sections/ObserversSection.vue'
import EventsSection from '@/sections/EventsSection.vue'
import JobsSection from '@/sections/JobsSection.vue'
import FormDtoSection from '@/sections/FormDtoSection.vue'
import ApiResponseSection from '@/sections/ApiResponseSection.vue'
import DbTransactionsSection from '@/sections/DbTransactionsSection.vue'
import CacheSection from '@/sections/CacheSection.vue'
import MiddlewareSection from '@/sections/MiddlewareSection.vue'
import EloquentSection from '@/sections/EloquentSection.vue'
import UploadSection from '@/sections/UploadSection.vue'
import ErrorSection from '@/sections/ErrorSection.vue'
import NotifSection from '@/sections/NotifSection.vue'
import EnumSection from '@/sections/EnumSection.vue'

const { activeSection } = useHandbook()
</script>

<template>
  <AppHeader />
  <AppMobileSidebar />

  <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col md:flex-row gap-8">
    <AppSidebar />

    <main class="flex-1 min-w-0 transition-all duration-300">
      <OverviewSection v-show="activeSection === 'overview'" />
      <ActionsSection v-show="activeSection === 'actions-main'" />
      <TraitsSection v-show="activeSection === 'traits-main'" />
      <ContainerSection v-show="activeSection === 'container-main'" />
      <DiSection v-show="activeSection === 'di-main'" />
      <ServicesSection v-show="activeSection === 'services-main'" />
      <RepositoriesSection v-show="activeSection === 'repositories-main'" />
      <ReflectionSection v-show="activeSection === 'reflection-main'" />
      <NPlusOneSection v-show="activeSection === 'nplusone-main'" />
      <ObserversSection v-show="activeSection === 'observers-main'" />
      <EventsSection v-show="activeSection === 'events-main'" />
      <JobsSection v-show="activeSection === 'jobs-main'" />
      <FormDtoSection v-show="activeSection === 'form-dto-main'" />
      <ApiResponseSection v-show="activeSection === 'api-response-main'" />
      <DbTransactionsSection v-show="activeSection === 'db-transactions-main'" />
      <CacheSection v-show="activeSection === 'cache-main'" />
      <MiddlewareSection v-show="activeSection === 'middleware-main'" />
      <EloquentSection v-show="activeSection === 'eloquent-main'" />
      <UploadSection v-show="activeSection === 'upload-main'" />
      <ErrorSection v-show="activeSection === 'error-main'" />
      <NotifSection v-show="activeSection === 'notif-main'" />
      <EnumSection v-show="activeSection === 'enum-main'" />

      <SectionFooter v-if="activeSection !== 'overview'" />
    </main>
  </div>

  <AppFooter />
</template>