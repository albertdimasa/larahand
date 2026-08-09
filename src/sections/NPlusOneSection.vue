<script setup>
import CodeBlock from '@/components/CodeBlock.vue'
import InfoBox from '@/components/InfoBox.vue'
import DoDontBox from '@/components/DoDontBox.vue'
</script>

<template>
  <section class="content-section mb-20 pb-16">
    <div class="flex items-center space-x-3 mb-8">
      <div class="w-10 h-10 rounded-xl bg-orange-500 text-white font-bold flex items-center justify-center text-lg shadow-sm shadow-orange-500/30">8</div>
      <div>
        <h2 class="text-2xl font-bold tracking-tight text-slate-900">N+1 Query Problem &amp; Eager Loading</h2>
        <p class="text-sm text-slate-500">Mencegah bottleneck performa database akibat eksekusi query Eloquent berulang di dalam perulangan</p>
      </div>
    </div>

    <InfoBox tone="orange">
      <template #label>⚡ Apa Itu Masalah N+1 Query?</template>
      Masalah <strong>N+1 Query</strong> terjadi ketika kode Anda mengambil 1 query utama untuk mengambil data induk (misal: 100 User), kemudian melakukan 1 query tambahan di setiap iterasi loop untuk mengambil relasi data anak (misal: Post milik masing-masing User). Hasilnya adalah <strong>1 + 100 = 101 query database!</strong>
    </InfoBox>

    <div class="mb-12">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Perbandingan Kode &amp; Solusi Eager Loading</h3>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CodeBlock filename="❌ Problem: Lazy Loading (N+1 Queries)" badge="101 Queries!" badge-class="text-red-600 font-bold" header-class="bg-red-100/80 text-red-800">&lt;?php

<span class="text-slate-500">// 1 Query: SELECT * FROM users</span>
$users = User::all();

foreach ($users as $user) {
    <span class="text-slate-500">// N Queries: SELECT * FROM posts WHERE user_id = ?</span>
    <span class="text-red-400">echo $user->posts->count();</span> 
}</CodeBlock>
        <CodeBlock filename="✅ Solusi: Eager Loading (with)" badge="Hanya 2 Queries!" badge-class="text-emerald-600 font-bold" header-class="bg-emerald-100/80 text-emerald-800">&lt;?php

<span class="text-slate-500">// Query 1: SELECT * FROM users</span>
<span class="text-slate-500">// Query 2: SELECT * FROM posts WHERE user_id IN (1, 2, 3...)</span>
$users = User::<span class="text-emerald-400">with('posts')</span>->get();

foreach ($users as $user) {
    <span class="text-slate-500">// Tidak ada query tambahan! Data sudah di-load di memori</span>
    echo $user->posts->count();
}</CodeBlock>
      </div>
    </div>

    <div class="mb-12">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Mencegah N+1 Otomatis dengan Model Strict Mode</h3>
      <p class="text-slate-600 text-sm mb-4">
        Di Laravel 8.43+, Anda dapat mengaktifkan proteksi otomatis agar Laravel melempar exception saat terjadi Lazy Loading yang tidak disengaja selama masa pengembangan (<em>development</em>).
      </p>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CodeBlock filename="app/Providers/AppServiceProvider.php" badge="Strict Mode" badge-class="text-orange-500 font-bold">&lt;?php

namespace App\Providers;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        <span class="text-slate-500">// Blokir Lazy Loading di Local / Testing (Error jika ada N+1)</span>
        Model::preventLazyLoading(! $this->app->isProduction());
    }
}</CodeBlock>
        <div class="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between">
          <div>
            <h4 class="font-bold text-slate-900 text-xs uppercase tracking-wider mb-2">Variasi Eager Loading Lainnya</h4>
            <ul class="text-xs text-slate-600 leading-relaxed space-y-2">
              <li><code class="font-mono text-orange-600">User::withCount('posts')</code> — Mengambil jumlah relasi tanpa memuat seluruh model post.</li>
              <li><code class="font-mono text-orange-600">$user->load('posts')</code> — Lazy Eager Loading jika collection sudah terlanjur di-fetch.</li>
              <li><code class="font-mono text-orange-600">User::with(['posts' =&gt; fn($q) =&gt; $q->where('active', true)])</code> — Eager loading dengan kondisi query spesifik.</li>
            </ul>
          </div>
          <div class="p-3 bg-orange-50 rounded-xl border border-orange-100 font-mono text-xs text-orange-900 mt-4">
            💡 <strong>Tips Profiling:</strong> Gunakan package <strong>Laravel Debugbar</strong> atau <strong>Laravel Telescope</strong> untuk memantau jumlah query yang dieksekusi per request.
          </div>
        </div>
      </div>
    </div>

    <div class="mt-12 pt-8 border-t border-slate-200">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4 flex items-center space-x-2">
        <span>💡 Don'ts &amp; Do's N+1 Query Problem</span>
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <DoDontBox type="dont">Jangan mengakses properti relasi Eloquent (misal: <code class="font-mono text-red-700">$item-&gt;category-&gt;name</code>) di dalam perulangan <code class="font-mono">foreach</code> atau Blade View tanpa memuat relasinya terlebih dahulu via <code class="font-mono">with()</code>.</DoDontBox>
        <DoDontBox type="do">Selalu gunakan Eager Loading (<code class="font-mono text-emerald-700">with()</code>, <code class="font-mono text-emerald-700">load()</code>, atau <code class="font-mono text-emerald-700">withCount()</code>) saat mengambil data bertingkat, dan aktifkan <code class="font-mono text-emerald-700">Model::preventLazyLoading()</code> di lingkungan pengembangan.</DoDontBox>
      </div>
    </div>
  </section>
</template>