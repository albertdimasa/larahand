<script setup>
import CodeBlock from '@/components/CodeBlock.vue'
import InfoBox from '@/components/InfoBox.vue'
import DoDontBox from '@/components/DoDontBox.vue'
</script>

<template>
  <section class="content-section mb-20 pb-16">
    <div class="flex items-center space-x-3 mb-8">
      <div class="w-10 h-10 rounded-xl bg-indigo-600 text-white font-bold flex items-center justify-center text-lg shadow-sm shadow-indigo-600/30">2</div>
      <div>
        <h2 class="text-2xl font-bold tracking-tight text-slate-900">Laravel Traits (Horizontal Code Reuse)</h2>
        <p class="text-sm text-slate-500">Mekanisme berbagi kumpulan method antar kelas secara horizontal di PHP</p>
      </div>
    </div>

    <InfoBox tone="indigo">
      <template #label>⚡ Kapan Menggunakan Traits?</template>
      Gunakan Traits ketika Anda memiliki sekumpulan method helper atau logika fungsionalitas yang perlu digunakan bersama oleh beberapa Model, Controller, atau Service yang tidak berada dalam satu garis keturunan turunan (inheritance) yang sama.
    </InfoBox>

    <div class="mb-12">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Struktur Folder &amp; Pembuatan</h3>
      <p class="text-slate-600 text-sm mb-4">
        Di Laravel, traits umumnya disimpan di dalam folder <code class="font-mono">app/Traits/</code>. Sama seperti Action, Traits juga tidak memiliki perintah bawaan langsung <code class="font-mono text-indigo-600">php artisan make:trait</code> secara default di beberapa versi, namun Anda dapat membuatnya secara manual.
      </p>
      <div class="max-w-2xl space-y-4">
        <div class="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between">
          <div>
            <h4 class="font-bold text-slate-900 text-xs uppercase tracking-wider mb-2">Artisan Generation Note</h4>
            <p class="text-xs text-slate-600 leading-relaxed mb-4">
              Anda dapat membuat trait secara manual di direktori <code class="font-mono">app/Traits/</code> dengan deklarasi keyword <code class="font-mono text-indigo-600">trait NamaTrait</code>.
            </p>
          </div>
          <div class="p-3 bg-slate-50 rounded-xl border border-slate-100 font-mono text-xs text-slate-700">
            <span class="text-slate-400"># Contoh pembuatan manual</span><br>
            touch app/Traits/LogsActivity.php
          </div>
        </div>
        <CodeBlock title="Directory Structure">app/
├── Traits/
│   ├── LogsActivity.php
│   └── ApiResponser.php
├── Models/
│   ├── User.php
│   └── Post.php</CodeBlock>
      </div>
    </div>

    <div>
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Contoh Syntax Implementasi (LogsActivity Trait)</h3>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CodeBlock filename="app/Traits/LogsActivity.php" badge="Trait" badge-class="text-indigo-600">&lt;?php

namespace App\Traits;

use Illuminate\Support\Facades\Log;

trait LogsActivity
{
    public function recordActivity(string $message): void
    {
        Log::info("[Activity Log] " . static::class . " : " . $message);
    }
}</CodeBlock>
        <CodeBlock filename="app/Models/User.php" badge="Eloquent Model" badge-class="text-slate-500">&lt;?php

namespace App\Models;

use App\Traits\LogsActivity;
use Illuminate\Foundation\Auth\User as Authenticatable;

class User extends Authenticatable
{
    use LogsActivity; <span class="text-slate-500">// Menggunakan trait</span>

    protected $fillable = ['name', 'email', 'password'];

    public function notifyAdminLogin()
    {
        <span class="text-slate-500">// Memanggil method yang tersedia di trait</span>
        $this->recordActivity('User logged into system.');
    }
}</CodeBlock>
      </div>
    </div>

    <div class="mt-12 pt-8 border-t border-slate-200">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4 flex items-center space-x-2">
        <span>💡 Don'ts &amp; Do's Laravel Traits</span>
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <DoDontBox type="dont">Jangan menumpuk terlalu banyak method bisnis inti atau query database yang kompleks ke dalam satu Traits raksasa (God Trait), karena akan menyulitkan pelacakan sumber method.</DoDontBox>
        <DoDontBox type="do">Gunakan Traits untuk fungsi helper kecil yang bersifat lintas kelas yang konsisten (misal: <code class="font-mono text-emerald-700">LogsActivity</code> atau <code class="font-mono text-emerald-700">HasSlug</code>).</DoDontBox>
      </div>
    </div>
  </section>
</template>