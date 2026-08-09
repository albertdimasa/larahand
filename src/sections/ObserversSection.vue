<script setup>
import CodeBlock from '@/components/CodeBlock.vue'
import InfoBox from '@/components/InfoBox.vue'
import DoDontBox from '@/components/DoDontBox.vue'
</script>

<template>
  <section class="content-section mb-20 pb-16">
    <div class="flex items-center space-x-3 mb-8">
      <div class="w-10 h-10 rounded-xl bg-sky-500 text-white font-bold flex items-center justify-center text-lg shadow-sm shadow-sky-500/30">9</div>
      <div>
        <h2 class="text-2xl font-bold tracking-tight text-slate-900">Laravel Model Observers</h2>
        <p class="text-sm text-slate-500">Mendengarkan dan merespon event siklus hidup (<em>lifecycle</em>) Eloquent Model secara terpusat</p>
      </div>
    </div>

    <InfoBox tone="sky">
      <template #label>⚡ Kapan Menggunakan Observers?</template>
      Gunakan <strong>Model Observer</strong> jika Anda ingin menjalankan aksi tertentu secara otomatis setiap kali sebuah Model mengalami perubahan state lifecycle (misal: <code class="font-mono text-sky-600">creating</code>, <code class="font-mono text-sky-600">created</code>, <code class="font-mono text-sky-600">updated</code>, <code class="font-mono text-sky-600">deleted</code>) tanpa harus mengotori controller atau model itu sendiri.
    </InfoBox>

    <div class="mb-12">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Pembuatan &amp; Registrasi Observer</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between">
          <div>
            <h4 class="font-bold text-slate-900 text-xs uppercase tracking-wider mb-2">Artisan Generator</h4>
            <p class="text-xs text-slate-600 leading-relaxed mb-4">
              Laravel menyediakan perintah bawaan untuk menggenerate kelas Observer beserta method event utamanya:
            </p>
          </div>
          <div class="p-3 bg-slate-50 rounded-xl border border-slate-100 font-mono text-xs text-slate-700">
            php artisan make:observer UserObserver --model=User
          </div>
        </div>
        <div class="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between">
          <div>
            <h4 class="font-bold text-slate-900 text-xs uppercase tracking-wider mb-2">Registrasi Observer (Laravel 10+)</h4>
            <p class="text-xs text-slate-600 leading-relaxed mb-4">
              Anda dapat mendaftarkan observer menggunakan Attribute <code class="font-mono text-sky-600">#[ObservedBy]</code> langsung pada model atau via <code class="font-mono text-sky-600">boot()</code> method di <code class="font-mono">AppServiceProvider</code>.
            </p>
          </div>
          <div class="p-3 bg-sky-50 rounded-xl border border-sky-100 font-mono text-xs text-sky-900">
            #[ObservedBy([UserObserver::class])]<br>
            class User extends Authenticatable { ... }
          </div>
        </div>
      </div>
    </div>

    <div class="mb-12">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Contoh Implementasi UserObserver</h3>
      <CodeBlock>&lt;?php

namespace App\Observers;

use App\Models\User;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Log;

class UserObserver
{
    <span class="text-slate-500">// Dipanggil SEBELUM user disimpan ke database</span>
    public function creating(User $user): void
    {
        $user-&gt;uuid = (string) Str::uuid();
    }

    <span class="text-slate-500">// Dipanggil SETELAH user berhasil dibuat</span>
    public function created(User $user): void
    {
        Log::info("User baru terdaftar ID: {$user-&gt;id}");
    }

    <span class="text-slate-500">// Dipanggil SETELAH user dihapus</span>
    public function deleted(User $user): void
    {
        <span class="text-slate-500">// Bersihkan file avatar fisik di storage</span>
    }
}</CodeBlock>
    </div>

    <div class="mt-12 pt-8 border-t border-slate-200">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4 flex items-center space-x-2">
        <span>💡 Don'ts &amp; Do's Model Observer</span>
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <DoDontBox type="dont">Jangan memanggil <code class="font-mono text-red-700">$user-&gt;save()</code> di dalam method <code class="font-mono">updated()</code> atau <code class="font-mono">saved()</code> tanpa menonaktifkan event (<code class="font-mono">saveQuietly()</code>), karena akan memicu perulangan tak terbatas (<em>infinite recursion loop</em>).</DoDontBox>
        <DoDontBox type="do">Gunakan Observers untuk tugas otomatis seperti audit logging, pembentukan UUID/Slug, dan pembersihan file storage saat record dihapus.</DoDontBox>
      </div>
    </div>
  </section>
</template>