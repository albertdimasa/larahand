<script setup>
import CodeBlock from '@/components/CodeBlock.vue'
import InfoBox from '@/components/InfoBox.vue'
import DoDontBox from '@/components/DoDontBox.vue'
</script>

<template>
  <section class="content-section mb-20 pb-16">
    <div class="flex items-center space-x-3 mb-8">
      <div class="w-10 h-10 rounded-xl bg-amber-600 text-white font-bold flex items-center justify-center text-lg shadow-sm shadow-amber-600/30">4</div>
      <div>
        <h2 class="text-2xl font-bold tracking-tight text-slate-900">Laravel Dependency Injection (DI)</h2>
        <p class="text-sm text-slate-500">Teknik menyuntikkan dependensi secara otomatis ke dalam constructor atau method</p>
      </div>
    </div>

    <InfoBox tone="amber">
      <template #label>⚡ Konsep Inti Dependency Injection</template>
      Alih-alih membuat instance objek secara manual di dalam kelas menggunakan <code class="font-mono text-amber-600">new MyService()</code>, Laravel Service Container akan secara otomatis mendeteksi tipe data (type-hint) pada constructor atau method controller lalu menyediakannya secara instan.
    </InfoBox>

    <p class="text-slate-600 text-sm leading-relaxed mb-8 max-w-3xl">
      Dependency Injection membuat kode Anda sangat modular, mudah diuji (testable), dan mematuhi prinsip *Inversion of Control* (IoC). Anda cukup mendefinisikan tipe interface atau kelas yang dibutuhkan pada parameter constructor controller atau action.
    </p>

    <div class="max-w-2xl space-y-4 mb-12">
      <div>
        <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-3">Cara Kerja Dependency Injection</h3>
        <p class="text-slate-600 text-sm leading-relaxed mb-4">
          Ketika Laravel menerima request HTTP, router akan meneruskan request tersebut ke Controller. Laravel Reflection API membaca tipe parameter pada constructor controller lalu secara otomatis mencarikan objek yang terdaftar di Service Container.
        </p>
        <div class="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 text-xs leading-relaxed">
          <strong>Keunggulan Utama:</strong> Unit testing menjadi sangat mudah karena Anda dapat melakukan *mocking* objek layanan dengan mudah.
        </div>
      </div>
      <CodeBlock title="Constructor Injection Flow">HTTP Request 
    ↓
Laravel Router 
    ↓
Service Container (Resolves dependencies via Type-Hint)
    ↓
Controller Constructor Injection (Injected automatically)
    ↓
Execution &amp; Response</CodeBlock>
    </div>

    <div>
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Contoh Syntax Constructor &amp; Method Injection</h3>
      <div class="grid grid-cols-1 gap-6 max-w-2xl">
        <CodeBlock filename="app/Http/Controllers/OrderController.php (Constructor DI)" badge="PHP" badge-class="text-slate-500">&lt;?php

namespace App\Http\Controllers;

use App\Contracts\PaymentGatewayInterface;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    <span class="text-slate-500">// Menyuntikkan interface lewat Constructor Injection</span>
    public function __construct(
        protected PaymentGatewayInterface $paymentGateway
    ) {}

    public function checkout(Request $request)
    {
        $success = $this->paymentGateway->charge(150000);

        return response()->json([
            'status' => $success ? 'success' : 'failed'
        ]);
    }
}</CodeBlock>
      </div>
    </div>

    <div class="mt-12 pt-8 border-t border-slate-200">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4 flex items-center space-x-2">
        <span>💡 Don'ts &amp; Do's Dependency Injection</span>
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <DoDontBox type="dont">Jangan memanggil <code class="font-mono text-red-700">new ClassName()</code> secara langsung di dalam Controller jika kelas tersebut bergantung pada konfigurasi eksternal atau service eksternal.</DoDontBox>
        <DoDontBox type="do">Selalu manfaatkan Constructor Injection atau Method Injection pada Controller/Action agar framework secara otomatis menangani instansiasinya.</DoDontBox>
      </div>
    </div>
  </section>
</template>