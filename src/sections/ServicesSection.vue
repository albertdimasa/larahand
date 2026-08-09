<script setup>
import CodeBlock from '@/components/CodeBlock.vue'
import InfoBox from '@/components/InfoBox.vue'
import DoDontBox from '@/components/DoDontBox.vue'
</script>

<template>
  <section class="content-section mb-20 pb-16">
    <div class="flex items-center space-x-3 mb-8">
      <div class="w-10 h-10 rounded-xl bg-purple-600 text-white font-bold flex items-center justify-center text-lg shadow-sm shadow-purple-600/30">5</div>
      <div>
        <h2 class="text-2xl font-bold tracking-tight text-slate-900">Laravel Services Layer</h2>
        <p class="text-sm text-slate-500">Lapisan khusus untuk mengelola logika bisnis kompleks dan integrasi pihak ketiga</p>
      </div>
    </div>

    <InfoBox tone="purple">
      <template #label>⚡ Kapan Menggunakan Services Layer?</template>
      Gunakan Services Layer ketika aplikasi Anda berinteraksi dengan API eksternal (seperti Midtrans, RajaOngkir, OpenAI), atau memiliki proses bisnis bertingkat yang melibatkan banyak model dan aturan yang rumit agar kode controller tetap bersih (*Fat Controller Prevention*).
    </InfoBox>

    <div class="mb-12">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Struktur Folder &amp; Pembuatan</h3>
      <p class="text-slate-600 text-sm mb-4">
        Di Laravel, folder <code class="font-mono">app/Services/</code> digunakan secara konvensi untuk menampung kelas-kelas service bisnis.
      </p>
      <div class="max-w-2xl space-y-4">
        <div class="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between">
          <div>
            <h4 class="font-bold text-slate-900 text-xs uppercase tracking-wider mb-2">Artisan Generation Note</h4>
            <p class="text-xs text-slate-600 leading-relaxed mb-4">
              Laravel tidak memiliki perintah <code class="font-mono">make:service</code> bawaan secara default, namun Anda dapat membuatnya secara manual di folder <code class="font-mono">app/Services/</code>.
            </p>
          </div>
          <div class="p-3 bg-slate-50 rounded-xl border border-slate-100 font-mono text-xs text-slate-700">
            <span class="text-slate-400"># Contoh pembuatan manual</span><br>
            touch app/Services/MidtransPaymentService.php
          </div>
        </div>
        <CodeBlock title="Directory Structure">app/
├── Services/
│   ├── MidtransPaymentService.php
│   └── NotificationService.php
├── Http/
│   └── Controllers/
│       └── CheckoutController.php</CodeBlock>
      </div>
    </div>

    <div>
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Contoh Syntax Implementasi Services Layer</h3>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CodeBlock filename="app/Services/MidtransPaymentService.php" badge="Service Class" badge-class="text-purple-600">&lt;?php

namespace App\Services;

class MidtransPaymentService
{
    protected string $serverKey;

    public function __construct()
    {
        $this->serverKey = config('services.midtrans.key');
    }

    public function createTransaction(array $orderData): array
    {
        <span class="text-slate-500">// Logika integrasi API Midtrans pihak ketiga</span>
        return [
            'transaction_id' => 'TRX-' . rand(10000, 99999),
            'payment_url' => 'https://app.midtrans.com/snap/v1/redirect...',
            'amount' => $orderData['total']
        ];
    }
}</CodeBlock>
        <CodeBlock filename="app/Http/Controllers/CheckoutController.php" badge="Controller" badge-class="text-slate-500">&lt;?php

namespace App\Http\Controllers;

use App\Services\MidtransPaymentService;
use Illuminate\Http\Request;

class CheckoutController extends Controller
{
    <span class="text-slate-500">// Menggunakan Dependency Injection untuk Service</span>
    public function __construct(
        protected MidtransPaymentService $paymentService
    ) {}

    public function store(Request $request)
    {
        $orderData = [
            'total' => $request->input('total'),
            'item' => $request->input('item')
        ];

        $payment = $this->paymentService->createTransaction($orderData);

        return response()->json([
            'message' => 'Transaksi berhasil diinisiasi',
            'data' => $payment
        ]);
    }
}</CodeBlock>
      </div>
    </div>

    <div class="mt-12 pt-8 border-t border-slate-200">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4 flex items-center space-x-2">
        <span>💡 Don'ts &amp; Do's Services Layer</span>
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <DoDontBox type="dont">Jangan meletakkan validasi HTTP Request mentah atau kode merespon JSON di dalam Services Layer, karena layer ini harus murni menangani logika bisnis.</DoDontBox>
        <DoDontBox type="do">Gunakan Services Layer untuk memproses integrasi API pihak ketiga (payment gateway, SMS provider, AI) dan transaksi rumit.</DoDontBox>
      </div>
    </div>
  </section>
</template>