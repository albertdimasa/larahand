import { ref } from 'vue'

const slugToId = {
  overview: 'overview',
  action: 'actions-main',
  traits: 'traits-main',
  'service-container': 'container-main',
  'dependency-injection': 'di-main',
  'services-layer': 'services-main',
  'repositories-layer': 'repositories-main',
  reflection: 'reflection-main',
  'n-plus-one': 'nplusone-main',
  observers: 'observers-main',
  'events-listeners': 'events-main',
  'queue-jobs': 'jobs-main',
  'form-request-dto': 'form-dto-main',
  'api-resources': 'api-response-main',
  'db-transactions': 'db-transactions-main',
  cache: 'cache-main',
  middleware: 'middleware-main',
  eloquent: 'eloquent-main',
  storage: 'upload-main',
  'error-handling': 'error-main',
  'notifications-mail': 'notif-main',
  enums: 'enum-main',
}

const idToSlug = Object.fromEntries(
  Object.entries(slugToId).map(([slug, id]) => [id, slug])
)

function slugFromHash() {
  const slug = window.location.hash.replace(/^#\/?/, '')
  return slugToId[slug] || null
}

const activeSection = ref(slugFromHash() || 'overview')
const sidebarCollapsed = ref(false)
const mobileSidebarOpen = ref(false)

function setActive(id) {
  const slug = idToSlug[id]
  if (window.location.hash !== `#/${slug}`) {
    window.location.hash = `/${slug}`
  }
  activeSection.value = id
  mobileSidebarOpen.value = false
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

window.addEventListener('hashchange', () => {
  const id = slugFromHash()
  if (id) {
    activeSection.value = id
  }
})

function toggleSidebar() {
  sidebarCollapsed.value = !sidebarCollapsed.value
}

function mobileOpen() {
  mobileSidebarOpen.value = true
}

function mobileClose() {
  mobileSidebarOpen.value = false
}

export function useHandbook() {
  return { activeSection, sidebarCollapsed, mobileSidebarOpen, setActive, toggleSidebar, mobileOpen, mobileClose }
}