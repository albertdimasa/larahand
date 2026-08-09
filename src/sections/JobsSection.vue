<script setup>
import CodeBlock from '@/components/CodeBlock.vue'
import InfoBox from '@/components/InfoBox.vue'
import DoDontBox from '@/components/DoDontBox.vue'
</script>

<template>
  <section class="content-section mb-20 pb-16">
    <div class="flex items-center space-x-3 mb-8">
      <div class="w-10 h-10 rounded-xl bg-violet-600 text-white font-bold flex items-center justify-center text-lg shadow-sm shadow-violet-600/30">11</div>
      <div>
        <h2 class="text-2xl font-bold tracking-tight text-slate-900">Laravel Queue &amp; Background Jobs</h2>
        <p class="text-sm text-slate-500">Pengolahan tugas asynchronous di latar belakang untuk menjaga kecepatan aplikasi</p>
      </div>
    </div>

    <InfoBox tone="violet">
      <template #label>⚡ Kapan Menggunakan Queue Jobs?</template>
      Gunakan <strong>Queue Jobs</strong> untuk memproses tugas independen berdurasi panjang (pembuatan file PDF/Excel, ekstraksi video, pengiriman email massal, sinkronisasi data API) ke dalam antrean (Database, Redis, Amazon SQS) yang dikerjakan oleh proses <code class="font-mono text-violet-600">php artisan queue:work</code>.
    </InfoBox>

    <div class="mb-12">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">1. Anatomi Kelas Queue Job (<code class="font-mono text-xs text-violet-600">app/Jobs/ExportReportJob.php</code>)</h3>
      <div class="max-w-2xl space-y-4">
        <div class="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col justify-between shadow-sm">
          <div>
            <h4 class="font-bold text-slate-900 text-xs uppercase tracking-wider mb-3">🛠️ Perintah Artisan Management Queue</h4>
            <div class="space-y-2.5 text-xs font-mono">
              <div class="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span class="text-slate-400 font-sans block text-[11px] mb-0.5">Membuat Kelas Job Baru:</span>
                <code class="text-violet-700 font-bold">php artisan make:job ExportReportJob</code>
              </div>
              <div class="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span class="text-slate-400 font-sans block text-[11px] mb-0.5">Menjalankan Worker Antrean:</span>
                <code class="text-violet-700 font-bold">php artisan queue:work --tries=3</code>
              </div>
              <div class="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span class="text-slate-400 font-sans block text-[11px] mb-0.5">Coba Ulang Semua Job Gagal:</span>
                <code class="text-violet-700 font-bold">php artisan queue:retry all</code>
              </div>
            </div>
          </div>
          <div class="p-3.5 bg-violet-50/80 rounded-xl border border-violet-100 text-xs text-violet-900 mt-4">
            💡 <strong>Tips Dashboard:</strong> Gunakan <strong>Laravel Horizon</strong> jika menggunakan Redis Queue untuk pemantauan metrics UI secara real-time.
          </div>
        </div>
        <CodeBlock filename="app/Jobs/ExportReportJob.php" badge="Queue Job" badge-class="text-violet-600">&lt;?php

namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;

class ExportReportJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    <span class="text-slate-500">// Percobaan ulang maksimal 3x jika gagal</span>
    public int $tries = 3;
    <span class="text-slate-500">// Timeout maksimal 120 detik per eksekusi</span>
    public int $timeout = 120;

    public function __construct(
        protected int $userId
    ) {}

    public function handle(): void
    {
        <span class="text-slate-500">// Logika bisnis berat (misal: generate PDF/Excel)</span>
    }
}</CodeBlock>
      </div>
    </div>

    <div class="mb-12">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4">2. Teknik Dispatching Job dari Controller</h3>
      <p class="text-slate-600 text-sm mb-4">
        Berikut berbagai teknik memicu (<em>dispatching</em>) Job dari dalam **Controller** sesuai kebutuhan bisnis:
      </p>
      <div class="space-y-6">
        <CodeBlock filename="app/Http/Controllers/ReportController.php" badge="Controller Dispatching" badge-class="text-violet-600">&lt;?php

namespace App\Http\Controllers;

use App\Jobs\ExportReportJob;
use App\Jobs\SendReminderEmailJob;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;

class ReportController extends Controller
{
    public function export(Request $request): RedirectResponse
    {
        $userId = $request->user()-&gt;id;

        <span class="text-slate-500">// 1. Standard Dispatch (Masuk antrean default)</span>
        ExportReportJob::dispatch($userId);

        <span class="text-slate-500">// 2. Channel Queue Khusus (Prioritas tinggi/khusus)</span>
        ExportReportJob::dispatch($userId)-&gt;onQueue('exports');

        <span class="text-slate-500">// 3. Delayed Job (Menunda eksekusi 10 menit ke depan)</span>
        SendReminderEmailJob::dispatch($userId)-&gt;delay(now()-&gt;addMinutes(10));

        <span class="text-slate-500">// 4. Dispatch After Response (Jalankan setelah HTTP response terkirim ke browser)</span>
        ExportReportJob::dispatchAfterResponse($userId);

        return back()-&gt;with('success', 'Laporan Anda sedang diproses di background!');
    }
}</CodeBlock>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div class="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm hover:border-violet-300 transition">
            <strong class="text-violet-600 font-bold block mb-1">1. Standard Dispatch:</strong>
            <p class="text-slate-600 leading-relaxed"><code class="font-mono text-slate-800 bg-slate-100 px-1 py-0.5 rounded">Job::dispatch($data)</code> — Memasukkan job langsung ke antrean default.</p>
          </div>
          <div class="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm hover:border-violet-300 transition">
            <strong class="text-violet-600 font-bold block mb-1">2. Custom Queue:</strong>
            <p class="text-slate-600 leading-relaxed"><code class="font-mono text-slate-800 bg-slate-100 px-1 py-0.5 rounded">-&gt;onQueue('high')</code> — Mengarahkan job ke channel antrean dengan prioritas tinggi.</p>
          </div>
          <div class="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm hover:border-violet-300 transition">
            <strong class="text-violet-600 font-bold block mb-1">3. Delayed Execution:</strong>
            <p class="text-slate-600 leading-relaxed"><code class="font-mono text-slate-800 bg-slate-100 px-1 py-0.5 rounded">-&gt;delay(now()-&gt;addHours(2))</code> — Menunda eksekusi job hingga waktu tertentu.</p>
          </div>
          <div class="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm hover:border-violet-300 transition">
            <strong class="text-violet-600 font-bold block mb-1">4. Dispatch After Response:</strong>
            <p class="text-slate-600 leading-relaxed"><code class="font-mono text-slate-800 bg-slate-100 px-1 py-0.5 rounded">Job::dispatchAfterResponse()</code> — Menjalankan tugas tanpa memblokir koneksi HTTP user.</p>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-12 pt-8 border-t border-slate-200">
      <h3 class="text-lg font-bold tracking-tight text-slate-900 mb-4 flex items-center space-x-2">
        <span>💡 Don'ts &amp; Do's Queue &amp; Background Jobs</span>
      </h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <DoDontBox type="dont">Jangan melewatkan objek Model Eloquent raksasa dengan relasi yang belum ter-serialize dengan benar tanpa trait <code class="font-mono text-red-700">SerializesModels</code>, atau lebih aman lemparkan hanya ID numerik/UUID model tersebut.</DoDontBox>
        <DoDontBox type="do">Selalu atur properti <code class="font-mono text-emerald-700">$tries</code> dan <code class="font-mono text-emerald-700">$timeout</code> pada Job, serta pantau tabel <code class="font-mono text-emerald-700">failed_jobs</code> untuk mengantisipasi kesalahan eksekusi di latar belakang.</DoDontBox>
      </div>
    </div>
  </section>
</template>