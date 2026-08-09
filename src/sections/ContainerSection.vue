<script setup>
import CodeBlock from '@/components/CodeBlock.vue'
import InfoBox from '@/components/InfoBox.vue'
import DoDontBox from '@/components/DoDontBox.vue'
import SectionHeader from '@/components/SectionHeader.vue'
</script>

<template>
  <section class="content-section mb-20 pb-16">
    <SectionHeader
      number="3"
      title="Laravel Service Container"
      description="Pusat manajemen ketergantungan kelas dan instansiasi objek otomatis di Laravel"
      bg-class="bg-emerald-600 shadow-emerald-600/30"
    />

    <InfoBox tone="emerald">
      <template #label>⚡ Konsep Inti Service Container</template>
      Service Container adalah alat yang sangat kuat untuk mengelola dependensi kelas dan melakukan *Dependency Injection* di Laravel. Container mengetahui cara membuat instans objek berdasarkan definisi binding yang Anda daftarkan di service provider.
    </InfoBox>

    <div class="mb-12">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Lokasi File Service Provider &amp; Binding</h3>
      <p class="text-slate-600 text-sm mb-4">
        Binding ke Service Container biasanya didaftarkan di dalam method <code class="font-mono text-emerald-600">register()</code> pada file <code class="font-mono">app/Providers/AppServiceProvider.php</code> atau provider khusus.
      </p>
      <CodeBlock title="Provider Structure">app/
└── Providers/
    ├── AppServiceProvider.php
    └── PaymentServiceProvider.php</CodeBlock>
    </div>

    <div>
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Contoh Syntax Binding Interface ke Implementasi</h3>
      <div class="grid grid-cols-1 gap-6 max-w-2xl">
        <CodeBlock filename="app/Providers/AppServiceProvider.php" badge="Service Provider" badge-class="text-emerald-600">&lt;?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use App\Contracts\PaymentGatewayInterface;
use App\Services\StripePaymentGateway;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        <span class="text-slate-500">// Mendaftarkan binding interface ke implementasi konkret</span>
        $this->app->bind(PaymentGatewayInterface::class, function ($app) {
            return new StripePaymentGateway(config('services.stripe.key'));
        });
    }

    public function boot(): void
    {
        //
    }
}</CodeBlock>
      </div>
    </div>

    <div class="mt-12 pt-8 border-t border-slate-200">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4 flex items-center space-x-2">
        <span>💡 Don'ts &amp; Do's Service Container</span>
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <DoDontBox type="dont">Jangan melakukan binding manual untuk setiap kelas konkrit sederhana yang sudah dapat di-resolve secara otomatis oleh Laravel Reflection.</DoDontBox>
        <DoDontBox type="do">Gunakan Service Container untuk mengikat (bind) Interface ke kelas konkret implementasinya agar arsitektur aplikasi mudah diganti di masa depan.</DoDontBox>
      </div>
    </div>
  </section>
</template>