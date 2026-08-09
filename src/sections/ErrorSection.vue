<script setup>
import CodeBlock from '@/components/CodeBlock.vue'
import InfoBox from '@/components/InfoBox.vue'
import DoDontBox from '@/components/DoDontBox.vue'
</script>

<template>
  <section class="content-section mb-20 pb-16">
    <div class="flex items-center space-x-3 mb-8">
      <div class="w-10 h-10 rounded-xl bg-red-600 text-white font-bold flex items-center justify-center text-lg shadow-sm shadow-red-600/30">19</div>
      <div>
        <h2 class="text-2xl font-bold tracking-tight text-slate-900">Error Handling &amp; Logging</h2>
        <p class="text-sm text-slate-500">Menangkap pengecualian dengan ramah dan mencatat jejak kesalahan ke channels</p>
      </div>
    </div>

    <InfoBox tone="red">
      <template #label>⚡ Kapan Menggunakan Custom Error Handling?</template>
      Gunakan exception <code class="font-mono text-red-600">render()</code> &amp; <code class="font-mono text-red-600">report()</code> untuk mengubah error menjadi respons API yang terstruktur, dan Log channels untuk mencatat informasi penting ke file, stderr, atau layanan monitoring eksternal.
    </InfoBox>

    <div class="mb-12">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Contoh Custom Exception &amp; Logging</h3>
      <div class="grid grid-cols-1 gap-6 max-w-2xl">
        <CodeBlock filename="app/Exceptions/OrderException.php" badge="Custom Exception" badge-class="text-red-600">&lt;?php

namespace App\Exceptions;

use Exception;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Log;

class OrderException extends Exception
{
    public function report(): void
    {
        <span class="text-slate-500">// Catat ke channel tertentu</span>
        Log::channel('payments')-&gt;error($this-&gt;getMessage());
    }

    public function render(Request $request): Response
    {
        return response()-&gt;json([
            'error' =&gt; [
                'message' =&gt; 'Transaksi gagal diproses.',
                'detail' =&gt; $this-&gt;getMessage(),
            ],
        ], 422);
    }
}</CodeBlock>
      </div>
    </div>

    <div>
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">Menggunakan report() di Controller</h3>
      <div class="grid grid-cols-1 gap-6 max-w-2xl">
        <CodeBlock filename="app/Http/Controllers/OrderController.php" badge="Controller" badge-class="text-slate-500">&lt;?php

use App\Exceptions\OrderException;

public function store(Request $request)
{
    try {
        <span class="text-slate-500">// proses checkout...</span>
        throw new OrderException('Saldo tidak mencukupi');
    } catch (OrderException $e) {
        <span class="text-slate-500">// report() memanggil report() di Exception OrderException</span>
        report($e);
        throw $e;
    }
}</CodeBlock>
      </div>
    </div>

    <div class="mt-12 pt-8 border-t border-slate-200">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4 flex items-center space-x-2">
        <span>💡 Don'ts &amp; Do's Error Handling</span>
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <DoDontBox type="dont">Jangan membocorkan stack trace atau pesan error internal ke response API produksi.</DoDontBox>
        <DoDontBox type="do">Gunakan <code class="font-mono text-emerald-700">render()</code> untuk respons ramah dan <code class="font-mono text-emerald-700">report()</code> untuk logging terpusat.</DoDontBox>
      </div>
    </div>
  </section>
</template>