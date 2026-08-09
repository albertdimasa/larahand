<script setup>
import CodeBlock from '@/components/CodeBlock.vue'
import InfoBox from '@/components/InfoBox.vue'
import DoDontBox from '@/components/DoDontBox.vue'
</script>

<template>
  <section class="content-section mb-20 pb-16">
    <div class="flex items-center space-x-3 mb-8">
      <div class="w-10 h-10 rounded-xl bg-teal-600 text-white font-bold flex items-center justify-center text-lg shadow-sm shadow-teal-600/30">15</div>
      <div>
        <h2 class="text-2xl font-bold tracking-tight text-slate-900">Laravel Cache Management</h2>
        <p class="text-sm text-slate-500">Perbandingan driver (Redis vs File vs Database) &amp; referensi fungsi lengkap Facade Cache</p>
      </div>
    </div>

    <InfoBox tone="teal">
      <template #label>⚡ Mengapa Caching Sangat Penting di Laravel?</template>
      <strong>Caching</strong> menyimpan hasil query database atau pemrosesan berat ke dalam media penyimpanan sementara yang sangat cepat. Dengan caching, query berulang seperti daftar produk populer atau konfigurasi situs tidak perlu membebankan database utama pada setiap permintaan HTTP.
    </InfoBox>

    <div class="mb-12">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">1. Perbandingan Mendetail Driver Cache (Redis vs File vs Database)</h3>
      <div class="overflow-x-auto bg-white rounded-2xl border border-slate-200 shadow-sm">
        <table class="w-full text-left text-xs text-slate-600">
          <thead class="bg-slate-100/80 text-slate-800 font-semibold uppercase tracking-wider text-[11px] border-b border-slate-200">
            <tr>
              <th class="p-3.5">Driver</th>
              <th class="p-3.5">Media Penyimpanan</th>
              <th class="p-3.5">Performa / Kecepatan</th>
              <th class="p-3.5">Multi-Server (Load Balancer)</th>
              <th class="p-3.5">Fitur Khusus (Cache Tags)</th>
              <th class="p-3.5">Rekomendasi Penggunaan</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 font-mono text-[11px]">
            <tr class="hover:bg-slate-50/50 transition">
              <td class="p-3.5 font-bold text-slate-800">File (<code class="text-teal-600">file</code>)</td>
              <td class="p-3.5">Hard Disk Server (<code class="text-slate-500">storage/framework/cache/</code>)</td>
              <td class="p-3.5"><span class="px-2 py-0.5 bg-amber-100 text-amber-800 rounded font-semibold">Sedang</span> (Disk I/O)</td>
              <td class="p-3.5 text-red-600 font-semibold">❌ Tidak Bisa</td>
              <td class="p-3.5 text-red-600 font-semibold">❌ Tidak Didukung</td>
              <td class="p-3.5 font-sans">Local Development, Aplikasi Skala Kecil/Single Server.</td>
            </tr>
            <tr class="hover:bg-slate-50/50 transition">
              <td class="p-3.5 font-bold text-slate-800">Database (<code class="text-teal-600">database</code>)</td>
              <td class="p-3.5">Tabel Database SQL (<code class="text-slate-500">cache</code> table)</td>
              <td class="p-3.5"><span class="px-2 py-0.5 bg-amber-100 text-amber-800 rounded font-semibold">Sedang-Lambat</span> (SQL Overhead)</td>
              <td class="p-3.5 text-emerald-600 font-semibold">✅ Bisa (Shared DB)</td>
              <td class="p-3.5 text-red-600 font-semibold">❌ Tidak Didukung</td>
              <td class="p-3.5 font-sans">Multi-server sederhana tanpa perlu install Redis Service.</td>
            </tr>
            <tr class="hover:bg-slate-50/50 transition bg-teal-50/30">
              <td class="p-3.5 font-bold text-teal-700">Redis (<code class="text-teal-600">redis</code>) ⭐</td>
              <td class="p-3.5">In-Memory RAM (Key-Value Store)</td>
              <td class="p-3.5"><span class="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-semibold">Ultra Cepat</span> (RAM Microseconds)</td>
              <td class="p-3.5 text-emerald-600 font-semibold">✅ Bisa (Centralized Redis)</td>
              <td class="p-3.5 text-emerald-600 font-semibold">✅ Sangat Didukung</td>
              <td class="p-3.5 font-sans font-semibold text-slate-800">Aplikasi Produksi Skala Menengah-Besar, High Traffic, Real-time.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="space-y-8 mb-12">
      <div>
        <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-3">2. Referensi Lengkap Fungsi Facade <code class="font-mono text-xs text-teal-600">Cache</code></h3>
        <p class="text-slate-600 text-sm mb-4">
          Berikut daftar method yang paling sering digunakan dalam pengembangan aplikasi Laravel sehari-hari:
        </p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div class="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <h4 class="font-bold text-teal-700 text-xs uppercase tracking-wider mb-3">📥 Menyimpan Data Cache</h4>
            <ul class="space-y-2.5 font-mono text-[11px] text-slate-700">
              <li><code class="text-teal-700 font-bold">Cache::put('key', $value, $ttl)</code><span class="block font-sans text-slate-500 text-[11px] mt-0.5">Menyimpan data dengan waktu kadaluwarsa (TTL).</span></li>
              <li><code class="text-teal-700 font-bold">Cache::add('key', $value, $ttl)</code><span class="block font-sans text-slate-500 text-[11px] mt-0.5">Menyimpan data HANYA JIKA key belum pernah ada.</span></li>
              <li><code class="text-teal-700 font-bold">Cache::forever('key', $value)</code><span class="block font-sans text-slate-500 text-[11px] mt-0.5">Menyimpan data permanen tanpa batas waktu.</span></li>
            </ul>
          </div>

          <div class="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <h4 class="font-bold text-teal-700 text-xs uppercase tracking-wider mb-3">📤 Mengambil &amp; Memeriksa Cache</h4>
            <ul class="space-y-2.5 font-mono text-[11px] text-slate-700">
              <li><code class="text-teal-700 font-bold">Cache::get('key', 'default')</code><span class="block font-sans text-slate-500 text-[11px] mt-0.5">Mengambil nilai cache. Return default jika tidak ada.</span></li>
              <li><code class="text-teal-700 font-bold">Cache::has('key')</code><span class="block font-sans text-slate-500 text-[11px] mt-0.5">Memeriksa apakah key ada dan masih aktif.</span></li>
              <li><code class="text-teal-700 font-bold">Cache::pull('key')</code><span class="block font-sans text-slate-500 text-[11px] mt-0.5">Mengambil nilai cache lalu LANGSUNG MENGHAPUSNYA (One-time read).</span></li>
            </ul>
          </div>

          <div class="p-5 bg-teal-50/60 rounded-2xl border border-teal-200 shadow-sm md:col-span-2">
            <h4 class="font-bold text-teal-800 text-xs uppercase tracking-wider mb-2">⭐ Pola Emas: Cache::remember() &amp; rememberForever()</h4>
            <p class="text-slate-600 font-sans text-xs mb-3">
              Method ini otomatis mengecek cache. Jika data ada, langsung di-return. Jika <strong>TIDAK ADA</strong>, closure akan dijalankan, hasilnya disimpan ke cache, lalu di-return!
            </p>
            <CodeBlock>&lt;?php

use Illuminate\Support\Facades\Cache;
use App\Models\Product;

<span class="text-slate-500">// Ambil produk populer dari cache selama 1 jam (3600 detik).</span>
<br>
<span class="text-slate-500">// Jika cache expired, query database dijalankan otomatis dan disimpan kembali!</span>
$popularProducts = Cache::remember('products.popular', now()-&gt;addHour(), function () {
    return Product::where('is_featured', true)-&gt;orderBy('sales', 'desc')-&gt;get();
});</CodeBlock>
          </div>

          <div class="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm md:col-span-2">
            <h4 class="font-bold text-teal-700 text-xs uppercase tracking-wider mb-3">🧹 Clearing, Counter, &amp; Cache Tags (Redis)</h4>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-[11px]">
              <div><code class="text-teal-700 font-bold block mb-1">Cache::forget('key')</code><span class="font-sans text-slate-500 text-[11px]">Hapus 1 key tertentu.</span></div>
              <div><code class="text-teal-700 font-bold block mb-1">Cache::flush()</code><span class="font-sans text-slate-500 text-[11px]">Hapus SELURUH isi cache store.</span></div>
              <div><code class="text-teal-700 font-bold block mb-1">Cache::increment('key')</code><span class="font-sans text-slate-500 text-[11px]">Tambah nilai hitungan numerik.</span></div>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-100 font-mono text-[11px]">
              <span class="text-teal-700 font-bold block mb-1">Cache Tags (Khusus Redis / Memcached):</span>
              <code class="text-slate-800 bg-slate-100 px-2 py-1 rounded block overflow-x-auto">Cache::tags(['people', 'artists'])-&gt;put('John', $john, $ttl);</code>
              <code class="text-slate-800 bg-slate-100 px-2 py-1 rounded block overflow-x-auto mt-1">Cache::tags(['people'])-&gt;flush(); // Hapus semua cache ber-tag 'people'</code>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-3">3. Panduan Mendetail Cache Tags (<code class="font-mono text-xs text-teal-600">Cache::tags()</code>)</h3>
        <p class="text-slate-600 text-sm mb-3">
          <strong>Cache Tags</strong> memungkinkan Anda mengelompokkan (*tagging*) beberapa item cache terkait ke dalam satu nama tag, lalu **menghapus semua cache dalam kelompok tersebut sekaligus** hanya dengan 1 perintah tanpa mengganggu cache data lainnya (khusus driver Redis &amp; Memcached).
        </p>
        <CodeBlock>&lt;?php

use Illuminate\Support\Facades\Cache;

<span class="text-slate-500">// 1. Menyimpan cache dengan tag 'authors' dan 'posts'</span>
Cache::tags(['authors', 'posts'])-&gt;put('author.1.posts', $postsData, now()-&gt;addHours(6));
Cache::tags(['authors', 'posts'])-&gt;put('author.2.posts', $postsData, now()-&gt;addHours(6));

<span class="text-slate-500">// 2. Mengambil data ber-tag</span>
$posts = Cache::tags(['authors', 'posts'])-&gt;get('author.1.posts');

<span class="text-slate-500">// 3. Menghapus SELURUH cache yang ber-tag 'authors' sekaligus!</span>
<br>
<span class="text-slate-500">// Kunci 'author.1.posts' &amp; 'author.2.posts' otomatis terhapus tanpa membuang cache 'settings'!</span>
Cache::tags(['authors'])-&gt;flush();</CodeBlock>
      </div>
    </div>

    <div class="mt-12 pt-8 border-t border-slate-200">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4 flex items-center space-x-2">
        <span>💡 Don'ts &amp; Do's Cache Management</span>
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <DoDontBox type="dont">Jangan menjalankan <code class="font-mono text-red-700">Cache::flush()</code> di lingkungan production jika Redis dipakai bersamaan untuk Queue Worker atau User Session, karena akan menghapus seluruh antrean job &amp; sesi login user aktif secara tidak sengaja!</DoDontBox>
        <DoDontBox type="do">Gunakan method <code class="font-mono text-emerald-700">Cache::remember()</code> untuk data yang sering dibaca namun jarang berubah (misal: daftar kategori, setelan situs) untuk mengurangi beban query database hingga 90%.</DoDontBox>
      </div>
    </div>
  </section>
</template>