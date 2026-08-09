<script setup>
import { useHandbook } from '@/composables/useHandbook'

const { setActive } = useHandbook()

const sections = [
  { id: 'actions-main', num: '1', title: 'Laravel Actions', desc: 'Pelajari single-action classes untuk merampingkan Controller & Service Layer aplikasi Laravel Anda.', numClass: 'bg-rose-50 text-rose-500 group-hover:bg-rose-500', cardClass: 'hover:border-rose-500' },
  { id: 'traits-main', num: '2', title: 'Laravel Traits', desc: 'Pahami mekanisme code reuse horizontal untuk berbagi method antar kelas di PHP secara bersih.', numClass: 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600', cardClass: 'hover:border-indigo-600' },
  { id: 'container-main', num: '3', title: 'Service Container', desc: 'Pusat manajemen ketergantungan kelas dan instansiasi objek otomatis di balik layar Laravel.', numClass: 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600', cardClass: 'hover:border-emerald-600' },
  { id: 'di-main', num: '4', title: 'Dependency Injection', desc: 'Teknik menyuntikkan dependensi secara otomatis ke dalam constructor atau method.', numClass: 'bg-amber-50 text-amber-600 group-hover:bg-amber-600', cardClass: 'hover:border-amber-600' },
  { id: 'services-main', num: '5', title: 'Services Layer', desc: 'Lapisan khusus untuk menghandle operasi bisnis berlapis atau integrasi pihak ketiga (misal: Payment Gateway).', numClass: 'bg-purple-50 text-purple-600 group-hover:bg-purple-600', cardClass: 'hover:border-purple-600' },
  { id: 'repositories-main', num: '6', title: 'Repositories Layer', desc: 'Abstraksi akses database untuk memisahkan logika query Eloquent dari Controller dan Service.', numClass: 'bg-teal-50 text-teal-600 group-hover:bg-teal-600', cardClass: 'hover:border-teal-600' },
  { id: 'reflection-main', num: '7', title: 'Laravel Reflection', desc: 'Mekanisme auto-wiring Laravel yang memanfaatkan PHP Reflection API untuk inspeksi kelas dan instansiasi otomatis.', numClass: 'bg-cyan-50 text-cyan-600 group-hover:bg-cyan-600', cardClass: 'hover:border-cyan-600' },
  { id: 'nplusone-main', num: '8', title: 'N+1 & Eager Loading', desc: 'Identifikasi dan perbaikan bottleneck query Eloquent berulang dengan teknik Eager Loading dan Strict Mode.', numClass: 'bg-orange-50 text-orange-500 group-hover:bg-orange-500', cardClass: 'hover:border-orange-500' },
  { id: 'observers-main', num: '9', title: 'Model Observers', desc: 'Mendengarkan dan merespon perubahan siklus hidup (*lifecycle*) Eloquent Model secara terpusat.', numClass: 'bg-sky-50 text-sky-500 group-hover:bg-sky-500', cardClass: 'hover:border-sky-500' },
  { id: 'events-main', num: '10', title: 'Events & Listeners', desc: 'Pola Pub/Sub terdekopel untuk menyiarkan event bisnis dan mengeksekusi banyak listener terpisah.', numClass: 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600', cardClass: 'hover:border-indigo-600' },
  { id: 'jobs-main', num: '11', title: 'Queue & Background Jobs', desc: 'Pengolahan tugas asynchronous di latar belakang agar respon HTTP aplikasi tetap cepat.', numClass: 'bg-violet-50 text-violet-600 group-hover:bg-violet-600', cardClass: 'hover:border-violet-600' },
  { id: 'form-dto-main', num: '12', title: 'Form Request & DTO', desc: 'Validasi HTTP request kustom dan enkapsulasi data aman dengan Data Transfer Object (DTO).', numClass: 'bg-blue-50 text-blue-600 group-hover:bg-blue-600', cardClass: 'hover:border-blue-600' },
  { id: 'api-response-main', num: '13', title: 'API Response & Resources', desc: 'Transformasi data Eloquent via API Resources (JsonResource) dan standardisasi JSON envelope.', numClass: 'bg-fuchsia-50 text-fuchsia-600 group-hover:bg-fuchsia-600', cardClass: 'hover:border-fuchsia-600' },
  { id: 'db-transactions-main', num: '14', title: 'DB Transactions & Race Condition', desc: 'Integritas data multi-query dengan DB Transaction & penanganan race condition via Lock.', numClass: 'bg-red-50 text-red-600 group-hover:bg-red-600', cardClass: 'hover:border-red-600' },
  { id: 'cache-main', num: '15', title: 'Cache Management', desc: 'Perbandingan driver (Redis vs File vs DB) dan referensi fungsi lengkap Facade Cache.', numClass: 'bg-teal-50 text-teal-600 group-hover:bg-teal-600', cardClass: 'hover:border-teal-600' },
  { id: 'middleware-main', num: '16', title: 'HTTP Middleware', desc: 'Penyaringan request HTTP, otorisasi role, Before/After/Terminable Middleware, & pendaftaran Laravel 11/10.', numClass: 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600', cardClass: 'hover:border-emerald-600' },
  { id: 'eloquent-main', num: '17', title: 'Eloquent Lanjutan', desc: 'Query scopes, accessor & mutator, casting maju, cast enum, hingga relasi polimorfik.', numClass: 'bg-sky-50 text-sky-600 group-hover:bg-sky-600', cardClass: 'hover:border-sky-600' },
  { id: 'upload-main', num: '18', title: 'File Upload & Storage', desc: 'Upload file, validasi, driver Local/S3/Public, served via storage, dan penyimpanan media.', numClass: 'bg-orange-50 text-orange-600 group-hover:bg-orange-600', cardClass: 'hover:border-orange-600' },
  { id: 'error-main', num: '19', title: 'Error Handling & Logging', desc: 'Reportable exceptions, Log channels, helper report(), dan custom error JSON API.', numClass: 'bg-red-50 text-red-600 group-hover:bg-red-600', cardClass: 'hover:border-red-600' },
  { id: 'notif-main', num: '20', title: 'Notifications & Mail', desc: 'Mailable class, Notification multi-channel, queue notifikasi, dan on-demand notifications.', numClass: 'bg-violet-50 text-violet-600 group-hover:bg-violet-600', cardClass: 'hover:border-violet-600' },
  { id: 'enum-main', num: '21', title: 'PHP Enums', desc: 'Backed Enum, case method helper, dan integrasi Eloquent casting untuk status kolom yang aman.', numClass: 'bg-lime-50 text-lime-600 group-hover:bg-lime-600', cardClass: 'hover:border-lime-600' },
]

const summaries = [
  { num: '1', title: 'Laravel Actions', color: 'text-rose-500', desc: 'Digunakan untuk mengekstrak proses bisnis tunggal yang spesifik dari Controller.' },
  { num: '2', title: 'Laravel Traits', color: 'text-indigo-600', desc: 'Digunakan untuk berbagi potongan method helper atau perilaku lintas kelas secara horizontal.' },
  { num: '3', title: 'Service Container', color: 'text-emerald-600', desc: 'Pusat registrasi dan binding objek atau interface agar otomatis dikelola framework.' },
  { num: '4', title: 'Dependency Injection', color: 'text-amber-600', desc: 'Teknik menyuntikkan objek secara otomatis melalui type-hint pada constructor/method.' },
  { num: '5', title: 'Services Layer', color: 'text-purple-600', desc: 'Lapisan pembungkus logika bisnis kompleks dan integrasi layanan pihak ketiga.' },
  { num: '6', title: 'Repositories Layer', color: 'text-teal-600', desc: 'Abstraksi query database untuk memisahkan logika pengambilan data dari Controller & Model.' },
  { num: '7', title: 'Laravel Reflection', color: 'text-cyan-600', desc: 'Pondasi utama di balik Service Container untuk mendeteksi type-hint dan auto-wiring dependensi secara otomatis.' },
  { num: '8', title: 'N+1 & Eager Loading', color: 'text-orange-500', desc: 'Teknik mengoptimalkan performa query Eloquent dengan memuat relasi sekaligus (Eager Loading).' },
  { num: '9', title: 'Model Observers', color: 'text-sky-600', desc: 'Otomatisasi reaksi terhadap event lifecycle Model (seperti auto log audit, pembersihan file).' },
  { num: '10', title: 'Events & Listeners', color: 'text-indigo-600', desc: 'Pola Pub/Sub terdekopel untuk memicu berbagai reaksi bisnis tanpa membebankan Controller utama.' },
  { num: '11', title: 'Queue & Jobs', color: 'text-violet-600', desc: 'Pemrosesan tugas latar belakang (background queue worker) untuk menjaga respon HTTP sangat cepat.' },
  { num: '12', title: 'Form Request & DTO', color: 'text-blue-600', desc: 'Memvalidasi input HTTP secara terpisah dan mengompresnya ke dalam objek DTO yang terstruktur & strongly-typed.' },
  { num: '13', title: 'API Response & Resources', color: 'text-fuchsia-600', desc: 'Mentransformasikan Model Eloquent menjadi JSON aman via API Resource dan menyertakan envelope HTTP status terstandar.' },
  { num: '14', title: 'DB Transactions & Race Condition', color: 'text-red-600', desc: 'Menjaga integritas data multi-query (Commit/Rollback) dan mencegah data ganda/stok minus dengan DB Locking.' },
  { num: '15', title: 'Cache Management', color: 'text-teal-600', desc: 'Menggunakan Redis/File/Database untuk mempercepat data query berulang dan referensi fungsi Cache lengkap.' },
  { num: '16', title: 'HTTP Middleware', color: 'text-emerald-600', desc: 'Layer penyaring permintaan HTTP sebelum/sesudah masuk ke Controller untuk otorisasi & manipulasi header.' },
  { num: '17', title: 'Eloquent Lanjutan', color: 'text-sky-600', desc: 'Menulis query Eloquent yang bersih & reusable lewat query scopes, casting tipe data, dan relasi polimorfik.' },
  { num: '18', title: 'File Upload & Storage', color: 'text-orange-600', desc: 'Menangani upload berkas, validasi tipe/ukuran, dan abstraksi penyimpanan Local/S3 yang aman.' },
  { num: '19', title: 'Error Handling & Logging', color: 'text-red-600', desc: 'Memetakan pengecualian ke deskripsi yang ramah dan mencatat jejak kesalahan ke beragam channels.' },
  { num: '20', title: 'Notifications & Mail', color: 'text-violet-600', desc: 'Mengirim email & notifikasi multi-channel via Mailable dan Notification serta dukungan queue.' },
  { num: '21', title: 'PHP Enums', color: 'text-lime-600', desc: 'Mengganti string ajaib dengan backed enum yang aman dan meng-cast kolom status ke tipe PHP yang kuat.' },
]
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
      <div v-for="s in sections" :key="s.id" @click="setActive(s.id)"
        class="cursor-pointer bg-white p-6 rounded-2xl border border-slate-200 shadow-sm transition group"
        :class="s.cardClass">
        <div
          class="w-10 h-10 rounded-xl font-bold flex items-center justify-center text-lg mb-4 transition"
          :class="[s.numClass, 'group-hover:text-white']">
          {{ s.num }}
        </div>
        <h3 class="text-lg font-bold text-slate-900 mb-2">{{ s.title }}</h3>
        <p class="text-xs text-slate-600 leading-relaxed">{{ s.desc }}</p>
      </div>
    </div>

    <div class="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Ringkasan Penggunaan Materi 1-21</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-xs">
        <div v-for="s in summaries" :key="s.num" class="p-4 bg-slate-50 rounded-2xl border border-slate-100">
          <strong class="font-semibold text-sm block mb-1" :class="s.color">{{ s.num }}. {{ s.title }}</strong>
          <p class="text-slate-600 leading-relaxed">{{ s.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>