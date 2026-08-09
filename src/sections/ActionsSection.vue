<script setup>
import CodeBlock from '@/components/CodeBlock.vue'
import InfoBox from '@/components/InfoBox.vue'
import DoDontBox from '@/components/DoDontBox.vue'
</script>

<template>
  <section class="content-section mb-20 pb-16">
    <div class="flex items-center space-x-3 mb-8">
      <div class="w-10 h-10 rounded-xl bg-rose-500 text-white font-bold flex items-center justify-center text-lg shadow-sm shadow-rose-500/30">1</div>
      <div>
        <h2 class="text-2xl font-bold tracking-tight text-slate-900">Laravel Actions (Single-Action Classes)</h2>
        <p class="text-sm text-slate-500">Pola arsitektur untuk memisahkan logika bisnis tunggal dari Controller</p>
      </div>
    </div>

    <InfoBox tone="rose">
      <template #label>⚡ Kapan Menggunakan Actions?</template>
      Gunakan Actions ketika Anda memiliki satu proses bisnis spesifik yang kompleks dan panjang (misal: <code class="font-mono text-rose-500">RegisterUserAction</code> atau <code class="font-mono text-rose-500">ProcessCheckoutAction</code>) yang membuat Controller Anda menjadi gemuk (Fat Controller).
    </InfoBox>

    <div class="mb-12">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Struktur Folder &amp; Pembuatan</h3>
      <p class="text-slate-600 text-sm mb-4">
        Di Laravel, belum ada perintah bawaan seperti <code class="font-mono text-rose-500">php artisan make:action</code> secara default, namun biasanya developer menempatkan file action di dalam folder <code class="font-mono">app/Actions/</code>. Anda dapat membuatnya secara manual atau menggunakan artisan command kustom:
      </p>
      <div class="max-w-2xl space-y-4">
        <div class="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between">
          <div>
            <h4 class="font-bold text-slate-900 text-xs uppercase tracking-wider mb-2">Artisan Generation Note</h4>
            <p class="text-xs text-slate-600 leading-relaxed mb-4">
              Karena Laravel tidak memiliki perintah bawaan <code class="font-mono">make:action</code>, Anda bisa membuat file PHP biasa di direktori <code class="font-mono">app/Actions</code> atau membuat custom Artisan command <code class="font-mono">php artisan make:action</code> sendiri.
            </p>
          </div>
          <div class="p-3 bg-slate-50 rounded-xl border border-slate-100 font-mono text-xs text-slate-700">
            <span class="text-slate-400"># Contoh pembuatan manual</span><br>
            touch app/Actions/CreateUserAction.php
          </div>
        </div>
        <CodeBlock title="Directory Structure">app/
├── Actions/
│   ├── CreateUserAction.php
│   └── ProcessCheckoutAction.php
├── Http/
│   └── Controllers/
│       └── UserController.php</CodeBlock>
      </div>
    </div>

    <div>
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Contoh Syntax Implementasi</h3>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CodeBlock filename="app/Actions/CreateUserAction.php" badge="Action Class" badge-class="text-rose-500">&lt;?php

namespace App\Actions;

use App\Models\User;
use Illuminate\Support\Facades\Hash;

class CreateUserAction
{
    public function execute(array $data): User
    {
        <span class="text-slate-500">// Logika bisnis pembuatan user terpusat di sini</span>
        return User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => Hash::make($data['password']),
        ]);
    }
}</CodeBlock>
        <CodeBlock filename="app/Http/Controllers/UserController.php" badge="Controller" badge-class="text-slate-500">&lt;?php

namespace App\Http\Controllers;

use App\Actions\CreateUserAction;
use Illuminate\Http\Request;

class UserController extends Controller
{
    public function store(Request $request, CreateUserAction $action)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users',
            'password' => 'required|min:6',
        ]);

        <span class="text-slate-500">// Memanggil action class yang bersih</span>
        $user = $action->execute($validated);

        return response()->json([
            'message' => 'User berhasil dibuat',
            'user' => $user
        ], 201);
    }
}</CodeBlock>
      </div>
    </div>

    <div class="mt-12 pt-8 border-t border-slate-200">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4 flex items-center space-x-2">
        <span>💡 Don'ts &amp; Do's Laravel Actions</span>
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <DoDontBox type="dont">Jangan membuat Action untuk operasi CRUD sederhana satu baris (misal: mengambil data user berdasarkan ID) karena hanya akan menambah kerumitan file tanpa manfaat nyata.</DoDontBox>
        <DoDontBox type="do">Gunakan Actions untuk proses bisnis tunggal yang kompleks dan melibatkan banyak aksi (misal: <code class="font-mono text-emerald-700">RegisterUserAction</code> yang mengirim email verifikasi, mencatat log, dan membuat profil sekaligus).</DoDontBox>
      </div>
    </div>
  </section>
</template>