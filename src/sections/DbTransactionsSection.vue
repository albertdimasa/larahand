<script setup>
import CodeBlock from '@/components/CodeBlock.vue'
import InfoBox from '@/components/InfoBox.vue'
import DoDontBox from '@/components/DoDontBox.vue'
</script>

<template>
  <section class="content-section mb-20 pb-16">
    <div class="flex items-center space-x-3 mb-8">
      <div class="w-10 h-10 rounded-xl bg-red-600 text-white font-bold flex items-center justify-center text-lg shadow-sm shadow-red-600/30">14</div>
      <div>
        <h2 class="text-2xl font-bold tracking-tight text-slate-900">DB Transactions &amp; Race Condition Handling</h2>
        <p class="text-sm text-slate-500">Integritas data multi-query (ACID) &amp; pencegahan konflik konkurensi (Locking)</p>
      </div>
    </div>

    <InfoBox tone="red">
      <template #label>⚡ Mengapa Membutuhkan DB Transaction &amp; Pessimistic Locking?</template>
      <strong>DB Transaction</strong> menjamin bahwa sekumpulan operasi query database harus sukses **semua** (<em>Commit</em>) atau dibatalkan **semua** (<em>Rollback</em>) jika terjadi error. <strong>Race Condition</strong> terjadi saat beberapa request bersamaan mengakses data yang sama pada milidetik yang serentak (misal: Flash Sale stok tinggal 1 dibeli 50 orang bersamaan). Gunakan <code class="font-mono text-red-600">lockForUpdate()</code> atau <strong>Atomic Lock</strong> untuk memblokir baris data hingga transaksi selesai!
    </InfoBox>

    <div class="space-y-8 mb-12">
      <div>
        <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-3">1. Closure-based vs Manual DB Transactions</h3>
        <p class="text-slate-600 text-sm mb-3">
          Laravel menyediakan dua pendekatan transaksi database: <strong>Closure-based</strong> (otomatis commit/rollback) dan <strong>Manual Transaction</strong> (kontrol eksplisit try-catch):
        </p>
        <CodeBlock>&lt;?php

namespace App\Services;

use Illuminate\Support\Facades\DB;
use App\Models\Account;
use Exception;

class TransferService
{
    <span class="text-slate-500">// Cara A: Closure-based DB Transaction (Rekomendasi Utama)</span>
    <span class="text-slate-500">// Otomatis Commit jika tanpa Exception, dan Otomatis Rollback jika Exception terjadi.</span>
    <span class="text-slate-500">// Parameter ke-2 = jumlah percobaan ulang (deadlock retries)</span>
    public function transferClosure(int $fromId, int $toId, float $amount): void
    {
        DB::transaction(function () use ($fromId, $toId, $amount) {
            Account::findOrFail($fromId)-&gt;decrement('balance', $amount);
            Account::findOrFail($toId)-&gt;increment('balance', $amount);
        }, $attempts = 3);
    }

    <span class="text-slate-500">// Cara B: Manual DB Transaction (Gunakan jika butuh penanganan Catch Khusus)</span>
    public function transferManual(int $fromId, int $toId, float $amount): void
    {
        DB::beginTransaction();

        try {
            Account::findOrFail($fromId)-&gt;decrement('balance', $amount);
            Account::findOrFail($toId)-&gt;increment('balance', $amount);

            DB::commit(); <span class="text-slate-500">// Simpan perubahan permanen</span>
        } catch (Exception $e) {
            DB::rollBack(); <span class="text-slate-500">// Batalkan semua query jika gagal</span>
            throw $e;
        }
    }
}</CodeBlock>
      </div>

      <div>
        <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-3">2. Mencegah Race Condition dengan Pessimistic Locking (<code class="font-mono text-xs text-red-600">lockForUpdate()</code>)</h3>
        <p class="text-slate-600 text-sm mb-3">
          Tanpa locking, dua request yang masuk serentak akan membaca stok lama yang sama dan menyebabkan stok menjadi negatif. Dengan <code class="font-mono text-xs text-red-600">lockForUpdate()</code>, database mengunci baris data tersebut (<code class="font-mono text-xs">FOR UPDATE</code>) sehingga request lain **wajib mengantre** hingga transaksi selesai:
        </p>
        <CodeBlock>&lt;?php

namespace App\Services;

use Illuminate\Support\Facades\DB;
use App\Models\Product;
use App\Models\Order;
use Exception;

class FlashSaleService
{
    public function purchase(int $userId, int $productId, int $quantity): Order
    {
        return DB::transaction(function () use ($userId, $productId, $quantity) {
            <span class="text-slate-500">// 🔒 Kunci baris produk (Pessimistic Lock / Exclusive Lock)</span>
            <span class="text-slate-500">// Request lain yang mencoba membaca produk ini dengan lockForUpdate akan WAJIB MENUNGGU</span>
            $product = Product::where('id', $productId)-&gt;lockForUpdate()-&gt;first();

            if (!$product || $product-&gt;stock &lt; $quantity) {
                throw new Exception("Stok produk habis atau tidak mencukupi!");
            }

            <span class="text-slate-500">// Potong stok &amp; buat pesanan aman dari race condition</span>
            $product-&gt;decrement('stock', $quantity);

            return Order::create([
                'user_id'    =&gt; $userId,
                'product_id' =&gt; $productId,
                'quantity'   =&gt; $quantity,
                'total'      =&gt; $product-&gt;price * $quantity,
            ]);
        });
    }
}</CodeBlock>
      </div>

      <div>
        <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-3">3. Atomic Lock / Distributed Lock (<code class="font-mono text-xs text-red-600">Cache::lock()</code>)</h3>
        <p class="text-slate-600 text-sm mb-3">
          Untuk mencegah klik tombol ganda (*double submit*) oleh user atau membatasi eksekusi proses berat lintas server (*distributed lock*), gunakan Redis Cache Lock:
        </p>
        <CodeBlock>&lt;?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Cache;
use Illuminate\Http\JsonResponse;

class PaymentController extends Controller
{
    public function processPayment(int $userId): JsonResponse
    {
        <span class="text-slate-500">// Kunci request untuk user ini selama 10 detik di Redis Cache</span>
        $lock = Cache::lock("payment-process-{$userId}", 10);

        if ($lock-&gt;get()) {
            try {
                <span class="text-slate-500">// Logika pemrosesan pembayaran sensitif</span>
                return response()-&gt;json(['message' =&gt; 'Pembayaran berhasil diproses']);
            } finally {
                $lock-&gt;release(); <span class="text-slate-500">// Lepas kunci setelah selesai</span>
            }
        }

        <span class="text-slate-500">// Jika lock gagal didapat (request ganda terdeteksi)</span>
        return response()-&gt;json(['message' =&gt; 'Proses pembayaran Anda sedang berjalan, harap tunggu!'], 429);
    }
}</CodeBlock>
      </div>
    </div>

    <div class="mt-12 pt-8 border-t border-slate-200">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4 flex items-center space-x-2">
        <span>💡 Don'ts &amp; Do's DB Transactions &amp; Race Condition</span>
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <DoDontBox type="dont">Jangan memanggil API eksternal (misal: Payment Gateway, Email, HTTP Client) di dalam blok <code class="font-mono text-red-700">DB::transaction()</code> karena akan menahan koneksi &amp; lock database terlalu lama, menyebabkan bottleneck/timeout pada user lain.</DoDontBox>
        <DoDontBox type="do">Gunakan <code class="font-mono text-emerald-700">lockForUpdate()</code> di dalam <code class="font-mono text-emerald-700">DB::transaction()</code> saat mengubah saldo keuangan atau stok inventaris kritis untuk menjamin keakuratan data dari *race condition*.</DoDontBox>
      </div>
    </div>
  </section>
</template>