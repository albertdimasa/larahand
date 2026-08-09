<script setup>
import CodeBlock from '@/components/CodeBlock.vue'
import InfoBox from '@/components/InfoBox.vue'
import DoDontBox from '@/components/DoDontBox.vue'
</script>

<template>
  <section class="content-section mb-20 pb-16">
    <div class="flex items-center space-x-3 mb-8">
      <div class="w-10 h-10 rounded-xl bg-teal-600 text-white font-bold flex items-center justify-center text-lg shadow-sm shadow-teal-600/30">6</div>
      <div>
        <h2 class="text-2xl font-bold tracking-tight text-slate-900">Laravel Repositories Layer</h2>
        <p class="text-sm text-slate-500">Abstraksi akses data untuk memisahkan query Eloquent dari Controller &amp; Service</p>
      </div>
    </div>

    <InfoBox tone="teal">
      <template #label>⚡ Kapan Menggunakan Repositories Layer?</template>
      Gunakan Repositories Layer ketika aplikasi Anda memiliki query database yang kompleks, sering digunakan kembali di berbagai tempat, atau jika Anda berencana mempermudah pengujian (unit testing) dengan melakukan *mocking* pada akses database tanpa menyentuh database asli.
    </InfoBox>

    <div class="mb-12">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Struktur Folder &amp; Pembuatan</h3>
      <p class="text-slate-600 text-sm mb-4">
        Secara konvensi di Laravel, repositori biasanya ditempatkan di dalam folder <code class="font-mono">app/Repositories/</code>, seringkali dipisahkan antara Interface dan Implementasi konkretnya.
      </p>
      <div class="max-w-2xl space-y-4">
        <div class="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between">
          <div>
            <h4 class="font-bold text-slate-900 text-xs uppercase tracking-wider mb-2">Artisan Generation Note</h4>
            <p class="text-xs text-slate-600 leading-relaxed mb-4">
              Laravel tidak menyediakan perintah <code class="font-mono">make:repository</code> bawaan. Anda dapat membuat interface dan kelas repositori secara manual di folder <code class="font-mono">app/Repositories/</code>.
            </p>
          </div>
          <div class="p-3 bg-slate-50 rounded-xl border border-slate-100 font-mono text-xs text-slate-700">
            <span class="text-slate-400"># Contoh pembuatan manual</span><br>
            touch app/Repositories/UserRepository.php
          </div>
        </div>
        <CodeBlock title="Directory Structure">app/
├── Interfaces/
│   └── UserRepositoryInterface.php
├── Repositories/
│   └── UserRepository.php
├── Http/
│   └── Controllers/
│       └── UserController.php</CodeBlock>
      </div>
    </div>

    <div>
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Contoh Syntax Implementasi Repository Pattern</h3>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CodeBlock filename="app/Repositories/UserRepository.php" badge="Repository Class" badge-class="text-teal-600">&lt;?php

namespace App\Repositories;

use App\Models\User;
use Illuminate\Database\Eloquent\Collection;

class UserRepository
{
    public function getAllActive(): Collection
    {
        <span class="text-slate-500">// Abstraksi query Eloquent terpusat</span>
        return User::where('is_active', true)->get();
    }

    public function findById(int $id): ?User
    {
        return User::find($id);
    }
}</CodeBlock>
        <CodeBlock filename="app/Http/Controllers/UserController.php" badge="Controller" badge-class="text-slate-500">&lt;?php

namespace App\Http\Controllers;

use App\Repositories\UserRepository;

class UserController extends Controller
{
    <span class="text-slate-500">// Menyuntikkan Repository lewat Dependency Injection</span>
    public function __construct(
        protected UserRepository $userRepository
    ) {}

    public function index()
    {
        $users = $this->userRepository->getAllActive();

        return response()->json([
            'data' => $users
        ]);
    }
}</CodeBlock>
      </div>
    </div>

    <div class="mt-12 pt-8 border-t border-slate-200">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4 flex items-center space-x-2">
        <span>💡 Don'ts &amp; Do's Repositories Layer</span>
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <DoDontBox type="dont">Jangan memaksakan penggunaan Repository Pattern jika aplikasi Anda adalah aplikasi CRUD standar kecil, karena Laravel Eloquent sendiri sudah bertindak sebagai Active Record pattern yang sangat bagus.</DoDontBox>
        <DoDontBox type="do">Gunakan Repositories Layer saat query database Anda sangat kompleks, sering berubah, atau perlu diuji dengan *mock database*.</DoDontBox>
      </div>
    </div>
  </section>
</template>