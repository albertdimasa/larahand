# 🚀 Laravel Architecture & Code Patterns Handbook

A modern, highly-maintainable Vue 3 + Vite SPA handbook documenting 21 essential Laravel architecture concepts, code patterns, and best practices.

![Vue 3](https://img.shields.io/badge/Vue-3.x-emerald?style=flat-square&logo=vue.js)
![Vite](https://img.shields.io/badge/Vite-8.x-purple?style=flat-square&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-blue?style=flat-square&logo=tailwindcss)
![Bun](https://img.shields.io/badge/Package_Manager-Bun-black?style=flat-square&logo=bun)

---

## 📖 Daftar Materi Handbook (21 Sections)

1. **Laravel Actions** — *Single-Action Classes & Business Logic Isolation*
2. **Laravel Traits** — *Horizontal Code Reuse in PHP*
3. **Service Container** — *Inversion of Control & Auto-Wiring Engine*
4. **Dependency Injection** — *Constructor & Method Type-Hinting*
5. **Services Layer** — *Complex Domain Logic & Third-Party Services Integration*
6. **Repositories Layer** — *Data Access Abstraction Layer*
7. **Laravel Reflection** — *PHP Reflection API & Auto-wiring Mechanics*
8. **N+1 & Eager Loading** — *Query Optimization & Strict Mode*
9. **Model Observers** — *Centralized Eloquent Lifecycle Events*
10. **Events & Listeners** — *Decoupled Pub/Sub Architecture*
11. **Queue & Background Jobs** — *Asynchronous Queue Workers & Job Retries*
12. **Form Request & DTO** — *Input Validation & Strongly-Typed Data Transfer Objects*
13. **API Response & Resources** — *JsonResource Transformation & Standard Envelopes*
14. **DB Transactions & Race Conditions** — *ACID Integrity & Pessimistic Locking*
15. **Cache Management** — *Redis vs File vs Database Drivers & Cache Tags*
16. **HTTP Middleware** — *Before/After/Terminable Middleware Filters*
17. **Eloquent Lanjutan** — *Scopes, Accessors/Mutators, & Custom Casting*
18. **File Upload & Storage** — *Storage Abstraction, Disks (Local/S3), & Public Links*
19. **Error Handling & Logging** — *Custom Exception Handler & Log Channels*
20. **Notifications & Mail** — *Mailable Classes & Multi-Channel Queue Notifications*
21. **PHP Enums** — *Native Backed Enums & Eloquent Enum Casting*

---

## 🛠️ Fitur Utama Aplikasi

- ⚡ **Vite + Vue 3 SPA**: Performa rendering sangat cepat tanpa reload halaman.
- 🎨 **Unified CodeBlock Component**: Format kode gelap (`#0f172a`), font monospace (`JetBrains Mono`), dan penanganan baris baru yang presisi (`whitespace-pre`).
- 🔍 **Live Search Sidebar**: Pencarian kata kunci materi secara real-time pada menu navigasi.
- ➡️ **Section Footer Navigation**: Navigation bar otomatis *"← Materi Sebelumnya | Materi Selanjutnya →"* di bagian bawah setiap materi.
- 📊 **Single Source of Truth (`sectionsList.js`)**: Seluruh metadata, judul, deskripsi, dan warna materi dikelola secara terpusat.
- 🌙 **Class-based Dark Mode**: Kompatibilitas mode terang dan gelap dengan CSS kustom Tailwind v4.

---

## 🚀 Perintah Pengembangan (Developer Commands)

Aplikasi ini dikembangkan menggunakan **Bun** sebagai package manager utama.

```bash
# 1. Install dependensi
bun install

# 2. Jalankan Vite Dev Server (Hot Reload)
bun dev

# 3. Build untuk Produksi (Output ke folder dist/)
bun run build
```

---

## 📁 Struktur Folder Project

```
lara-vue/
├── public/                  # Asset statis
├── src/
│   ├── assets/              # Style global (main.css) & Tailwind v4
│   ├── components/          # Reusable Vue components
│   │   ├── CodeBlock.vue    # Komponen standar blok kode
│   │   ├── InfoBox.vue      # Komponen kotak info / tips
│   │   ├── DoDontBox.vue    # Komponen Do's & Don'ts
│   │   ├── SectionHeader.vue# Header judul materi terstandar
│   │   ├── SectionFooter.vue# Tombol navigasi Prev/Next
│   │   └── layout/          # Header, Sidebar, Footer layout
│   ├── composables/         # Reactive singletons (useHandbook.js, useTheme.js)
│   ├── data/                # Centralized metadata (sectionsList.js)
│   ├── sections/            # 21 SFC halaman materi handbook
│   ├── App.vue              # Root Application Component
│   └── main.js              # Entry point Vue app
├── index.html               # Entry HTML template
├── vite.config.js           # Konfigurasi Vite & Vue compiler options
└── package.json             # Dependensi & script bun
```

---

## 📜 Lisensi

Aplikasi ini dikembangkan untuk kebutuhan dokumentasi arsitektur dan *handbook* pembelajaran internal Laravel.
